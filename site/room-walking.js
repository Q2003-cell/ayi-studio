/* Navigation runs in the floor's x/z plane. Expand furniture by the avatar's
   clearance before finding paths, so a clear segment is safe for the whole body. */
function createFloorNavigation(floor, furniture, clearance) {
  const inset = .018;
  const room = {left:floor.left+clearance, right:floor.right-clearance,
    back:floor.back+clearance, front:floor.front-clearance};
  const obstacles = furniture.map(box => ({left:box.min.x-clearance, right:box.max.x+clearance,
    back:box.min.z-clearance, front:box.max.z+clearance}));
  const distance = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  function contains(b,p) {
    return p.x>=b.left && p.x<=b.right && p.z>=b.back && p.z<=b.front;
  }
  const free = p => contains(room,p) && !obstacles.some(b=>contains(b,p));
  function intersects(a,b,r) {
    // Slab intersection catches thin obstacles even for long diagonal segments.
    let first=0,last=1;
    for(const [start,delta,lo,hi] of [[a.x,b.x-a.x,r.left,r.right],[a.z,b.z-a.z,r.back,r.front]]) {
      if(Math.abs(delta)<1e-9) { if(start<lo || start>hi)return false; continue; }
      const u=(lo-start)/delta,v=(hi-start)/delta;
      first=Math.max(first,Math.min(u,v));last=Math.min(last,Math.max(u,v));
      if(first>last)return false;
    }
    return true;
  }
  const clear = (a,b) => !obstacles.some(r=>intersects(a,b,r));
  const corners=[];
  for(const b of obstacles) for(const x of [b.left-inset,b.right+inset]) for(const z of [b.back-inset,b.front+inset]){
    if(free({x,z}))corners.push({x,z});
  }
  const links=corners.map(()=>[]);
  for(let i=0;i<corners.length;i++)for(let j=0;j<i;j++)if(clear(corners[i],corners[j])) {
    const d=distance(corners[i],corners[j]);links[i].push([j,d]);links[j].push([i,d]);
  }

  function route(from,request) {
    const start={x:from.x,z:from.z};
    const target={x:clamp(request.x,room.left,room.right),z:clamp(request.z,room.back,room.front)};
    if(free(target)&&clear(start,target))return [target];
    // Search once from the current interpolated position, including on a mid-walk retarget.
    const costs=corners.map(p=>clear(start,p)?distance(start,p):Infinity);
    const prev=corners.map(()=>-1),done=corners.map(()=>false);
    for(let pass=0;pass<corners.length;pass++){
      let best=-1;
      for(let i=0;i<costs.length;i++)if(!done[i] && Number.isFinite(costs[i]) && (best<0||costs[i]<costs[best]))best=i;
      if(best<0)break;
      done[best]=true;
      for(const [j,length] of links[best]){
        const next=costs[best]+length;
        if(next<costs[j]){costs[j]=next;prev[j]=best;}
      }
    }
    // The nearest accessible point is on the boundary of the floor or an expanded
    // footprint. Include clipped side ends where two obstacles overlap.
    const proposals=[target,...corners,start];
    for(const r of obstacles) {
      for(const x of [r.left-inset,r.right+inset])proposals.push({x,z:clamp(target.z,r.back-inset,r.front+inset)});
      for(const z of [r.back-inset,r.front+inset])proposals.push({x:clamp(target.x,r.left-inset,r.right+inset),z});
    }
    for(const r of obstacles)for(const x of [r.left-inset,r.right+inset])for(const s of [room,...obstacles]){
      for(const z of [s.back+(s===room?inset:-inset),s.front+(s===room?-inset:inset)])
        if(z>=r.back-inset && z<=r.front+inset && x>=s.left-inset && x<=s.right+inset)proposals.push({x,z});
    }
    let result=[],miss=Infinity,length=Infinity;
    for(const p of proposals){
      if(!free(p))continue;
      const error=distance(p,target);if(error>miss+.001)continue;
      let last=-1,cost=clear(start,p)?distance(start,p):Infinity;
      for(let i=0;i<corners.length;i++){
        const via=costs[i]+distance(corners[i],p);
        if(via<cost && clear(corners[i],p)){cost=via;last=i;}
      }
      if(!Number.isFinite(cost) || (Math.abs(error-miss)<=.001 && cost>=length))continue;
      result=[p];while(last>=0){result.unshift(corners[last]);last=prev[last];}
      miss=error;length=cost;
    }
    return result.filter((p,i)=>distance(i?result[i-1]:start,p)>.002);
  }
  return {route};
}

function createRoomWalker(T,actor,layout,seatOffset=new T.Vector3(0,.57*actor.scale.y,0),seatMotion=null) {
  const surfaceHeight=layout.surfaceHeight;
  const footprint=layout.blockers.map(object=>new T.Box3().setFromObject(object));
  const navigation=createFloorNavigation(layout.floor,footprint,.48);
  const marker=new T.Mesh(new T.RingGeometry(.135,.167,40),new T.MeshBasicMaterial({
    color:0xd6ad73,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide
  }));
  marker.rotation.x=-Math.PI/2;marker.visible=false;actor.parent.add(marker);
  let path=[],speed=0,markerAge=2,walked=false,arrivalAim=null;
  const maxSpeed=1.90,acceleration=4.9,braking=5.8;
  const angleDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  function turnTo(yaw,dt) {
    const diff=angleDiff(yaw,actor.rotation.y);
    actor.rotation.y+=Math.sign(diff)*Math.min(Math.abs(diff),dt*6.0);
    return angleDiff(yaw,actor.rotation.y);
  }
  // The cushion point, a clear approach on the floor, and the facing direction
  // are all defined in furniture-local coordinates.
  const seatGeometry={
    sofa:{contact:[-1.33,1.30,.73],approach:[-1.78,0,1.74],angle:-.44},
    // Both stools are reached from the side. Sit on the edge before turning in.
    chair:{contact:[0,1.052,-.24],approach:[1.42,0,-.10],angle:Math.PI+.2,
      edge:[.42,1.052,-.12],entryAngle:1.84},
    bench:{contact:[0,.972,-.05],approach:[1.54,0,.47],angle:Math.PI,
      edge:[.53,.972,.10],entryAngle:2.03}
  };
  const up=new T.Vector3(0,1,0);
  const seats=new Map();
  for(const [key,node] of Object.entries(layout.seats || {})){
    const spec=seatGeometry[key];
    if(!spec)continue;
    const inRoom=coords=>actor.parent.worldToLocal(node.localToWorld(new T.Vector3(...coords)));
    const animated=!!seatMotion;
    const offset=animated?seatMotion.contact:seatOffset;
    function pose(point,angle){
      const front=inRoom([Math.sin(angle),0,Math.cos(angle)]).sub(inRoom([0,0,0]));
      const yaw=Math.atan2(front.x,front.z);
      return {position:inRoom(point).sub(offset.clone().applyAxisAngle(up,yaw)),yaw};
    }
    const final=pose(spec.contact,spec.angle);
    const edge=animated && spec.edge ? pose(spec.edge,spec.entryAngle) : final;
    seats.set(key,{key,...final,edge,approach:inRoom(spec.approach),animated});
  }
  let approaching=null,occupied=null,progress=0,seatWeight=0,leaving=false,afterStanding=null;
  const entry=new T.Vector3();
  let seatElapsed=0,animatedPhase="none";
  const seatAnimation={phase:"none",floorY:0,seatY:0,yaw:0,target:null};
  let onClearFloor=null;
  function walkTo(target,aimAtTarget=false) {
    const next=navigation.route(actor.position,target);
    arrivalAim=aimAtTarget?{x:target.x,z:target.z}:null;
    path=next;walked=true;
    const end=next[next.length-1] || actor.position;
    marker.position.set(end.x,surfaceHeight(end.x,end.z)+.024,end.z);
    markerAge=0;marker.visible=true;
  }
  function afterLeaving(command) {
    if(onClearFloor){onClearFloor=command;return;}
    approaching=null;
    if(!occupied){command();return;}
    // Keep only the latest destination while an uninterruptible clip is playing.
    afterStanding=command;
    if(occupied.animated && animatedPhase!=="seated")return;
    leaving=true;
    if(occupied.animated){
      animatedPhase="standing";
      seatElapsed=0;
      seatAnimation.phase="standing";
      seatAnimation.floorY=surfaceHeight(occupied.approach.x,occupied.approach.z);
    }
  }
  function moveTo(target,aimAtTarget=false) {
    const point={x:target.x,z:target.z};
    afterLeaving(()=>walkTo(point,aimAtTarget));
  }
  function sit(key,{toggle=true}={}) {
    const seat=seats.get(key);
    if(!seat || seat===approaching)return;
    if(seat===occupied && !leaving){
      afterStanding=null;
      if(toggle && animatedPhase==="seated")afterLeaving(()=>{});
      return;
    }
    afterLeaving(()=>{
      walkTo(seat.approach);
      approaching=seat;
    });
  }
  function faceVisitor(){
    if(occupied && !leaving)return;
    afterLeaving(()=>{path=[];walked=false;arrivalAim=null;marker.visible=false;});
  }
  function updateSeat(h) {
    if(!occupied && !path.length && approaching){
      const {x,z}=approaching.approach;
      if(Math.hypot(actor.position.x-x,actor.position.z-z)<.08){
        if(approaching.animated){
          const angle=turnTo(approaching.edge.yaw,h);
          if(Math.abs(angle)<.035){
            actor.rotation.y=approaching.edge.yaw;
            occupied=approaching;
            approaching=null;
            entry.copy(actor.position);
            entry.y=surfaceHeight(entry.x,entry.z);
            marker.visible=false;
            speed=0;
            animatedPhase="sitting";
            seatElapsed=0;
            seatAnimation.phase="sitting";
            seatAnimation.floorY=entry.y;
            seatAnimation.seatY=occupied.position.y;
            seatAnimation.target=occupied.edge.position;
            seatAnimation.yaw=occupied.edge.yaw;
            seatAnimation.turn=angleDiff(occupied.yaw,occupied.edge.yaw);
            seatAnimation.shift=occupied.position.clone().sub(occupied.edge.position);
          }
          return true;
        }
        occupied=approaching;
        entry.copy(actor.position);
        entry.y=surfaceHeight(entry.x,entry.z);
        marker.visible=false;
        speed=0;
        approaching=null;
      }
      if(approaching?.animated && !path.length){
        turnTo(approaching.yaw,h);
        return true;
      }
    }
    if(!occupied)return false;
    if(occupied.animated){
      if(animatedPhase==="seated"){
        if(afterStanding)afterLeaving(afterStanding);
        return true;
      }
      seatElapsed+=h;
      const duration=animatedPhase==="standing"?seatMotion.standDuration:seatMotion.sitDuration;
      if(seatElapsed>=duration){
        if(animatedPhase==="sitting"){
          actor.position.copy(occupied.position);
          actor.rotation.y=occupied.yaw;
          animatedPhase="seated";
          seatAnimation.phase="seated";
        }else{
          actor.position.y=seatAnimation.floorY;
          // The standing clip ends beside the cushion, inside its inflated
          // navigation footprint. Take normal steps out through the same opening.
          const exit=occupied.approach;
          occupied=null;
          animatedPhase="none";
          seatAnimation.phase="none";
          leaving=false;
          const command=afterStanding;
          afterStanding=null;
          onClearFloor=command;
          path=[exit];
        }
        seatElapsed=0;
      }
      return true;
    }
    progress=T.MathUtils.clamp(progress+(leaving?-h:h)/.85,0,1);
    seatWeight=progress*progress*(3-2*progress);
    actor.position.lerpVectors(entry,occupied.position,seatWeight);
    actor.position.y+=.16*Math.sin(Math.PI*progress);
    turnTo(occupied.yaw,h);
    actor.userData.legs?.forEach(leg=>{leg.rotation.x=-seatWeight*1.33;});
    if(leaving && progress===0){
      occupied=null;
      leaving=false;
      const command=afterStanding;
      afterStanding=null;
      command();
    }
    return true;
  }
  function update(dt,visitor) {
    markerAge+=dt;
    if(marker.visible){
      marker.material.opacity=.71*Math.max(0,1-markerAge/1.0);
      marker.scale.setScalar(1+.38*Math.min(markerAge,1));
      marker.visible=markerAge<1;
    }
    let travelled=0;
    // Limit the simulation step on low-refresh displays and while a panel is open.
    const steps=Math.max(1,Math.ceil(dt/.025)),h=dt/steps;
    for(let step=0;step<steps;step++){
      const p=actor.position;
      while(path.length && Math.hypot(path[0].x-p.x,path[0].z-p.z)<.001)path.shift();
      if(!path.length && onClearFloor){
        const command=onClearFloor;
        onClearFloor=null;
        command();
      }
      if(updateSeat(h))continue;
      if(!path.length) {
        speed=0;
        if(approaching?.animated){turnTo(approaching.yaw,h);continue;}
        const aim=arrivalAim || (!walked?visitor:null);
        if(aim && Math.hypot(aim.x-p.x,aim.z-p.z)>.05)turnTo(Math.atan2(aim.x-p.x,aim.z-p.z),h);
        continue;
      }
      const goal=path[0],dx=goal.x-p.x,dz=goal.z-p.z,remaining=Math.hypot(dx,dz);
      const direction=Math.atan2(dx,dz),error=turnTo(direction,h);
      let exitSpeed=0;
      if(path.length>1){
        const following=path[1],out=Math.atan2(following.x-goal.x,following.z-goal.z);
        exitSpeed=maxSpeed*Math.max(0,Math.cos(angleDiff(out,direction)/2))**3*.78;
      }
      const stoppingSpeed=Math.sqrt(exitSpeed**2+2*braking*remaining);
      const aligned=Math.max(0,Math.cos(error))**4;
      const desired=Math.min(maxSpeed,stoppingSpeed)*aligned;
      speed+=Math.sign(desired-speed)*Math.min(Math.abs(desired-speed),(desired>speed?acceleration:braking)*h);
      const d=Math.min(remaining,speed*h*aligned);
      if(d>0){p.x+=dx*d/remaining;p.z+=dz*d/remaining;travelled+=d;}
      if(d>=remaining-.00001)path.shift();
    }
    if(!occupied)actor.position.y=surfaceHeight(actor.position.x,actor.position.z);
    return dt>0?travelled/dt:0;
  }
  return {
    moveTo,sit,faceVisitor,update,
    get seatWeight(){return seatWeight;},
    get seatAnimation(){return seatAnimation;},
  };
}
