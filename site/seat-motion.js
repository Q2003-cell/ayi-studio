// Meshy clips retain the source rig and cloth weights. The navigation group owns
// horizontal movement, so the pelvis contributes that displacement exactly once.
function createSeatMotion(T,model,mixer,scale,restHips,seatMotions) {
  const sitMotion=seatMotions.Walk_to_Sit;
  const standMotion=seatMotions.Sit_to_Stand;

  const sitRootEnd=new T.Vector3(...sitMotion.rootMotion.values[sitMotion.rootMotion.values.length-1]);

  const standRootStart=new T.Vector3(...standMotion.rootMotion.values[0]);
  const standHeightOffset=sitRootEnd.y-standRootStart.y;
  function createSeatClip(definition,name,heightOffset=0) {
    const tracks=definition.tracks.map(track=>{
      const values=track.values.slice();
      if(track.name==="mixamorig:Hips.position"){
        for(let i=0;i<values.length;i+=3){
          values[i+1]+=heightOffset;
          values[i]=restHips[0];
          values[i+2]=restHips[2];
        }
      }
      const Track=track.type==="quaternion"?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
      const [boneName,property]=track.name.split(".");
      return new Track(T.PropertyBinding.sanitizeNodeName(boneName)+"."+property,track.times,values);
    });
    return new T.AnimationClip(name,definition.duration,tracks);
  }
  const sitClip=createSeatClip(sitMotion,"Meshy Walk to Sit");
  const standClip=createSeatClip(standMotion,"Meshy Sit to Stand",standHeightOffset);
  const sitAction=mixer.clipAction(sitClip);
  const standAction=mixer.clipAction(standClip);
  const rigRoot=model.getObjectByName("Armature");
  const rootMotionScale=scale*(rigRoot?.scale.x || .01);
  const sourceRootAtTime=(motion,time)=>{
    const times=motion.rootMotion.times,values=motion.rootMotion.values;
    let next=1;
    while(next<times.length-1 && times[next]<time)next++;
    const previous=next-1;
    const amount=T.MathUtils.clamp((time-times[previous])/(times[next]-times[previous]),0,1);
    return new T.Vector3().fromArray(values[previous]).lerp(new T.Vector3().fromArray(values[next]),amount);
  };
  // Pathfinding handles the long lead-in around furniture. Start where the
  // performer turns and takes the final backward steps toward the cushion.
  const entryTime=4.45;
  const entryRoot=sourceRootAtTime(sitMotion,entryTime);
  const up=new T.Vector3(0,1,0);
  const delta=new T.Vector3();
  function sampleTravel(motion,time,origin,yaw){
    delta.copy(sourceRootAtTime(motion,time)).sub(origin).multiplyScalar(rootMotionScale);
    delta.y=0;
    return delta.applyAxisAngle(up,yaw);
  }
  const standEnd=sourceRootAtTime(standMotion,standMotion.duration);
  const landingTime=5.20;
  function cushionBlend(time){
    if(time<landingTime)return 0;
    return T.MathUtils.smoothstep(time,landingTime,6.08);
  }
  return {sitClip,standClip,sitAction,standAction,entryTime,entryRoot,standRootStart,
    standEnd,standMotion,sitMotion,sourceRootAtTime,sampleTravel,cushionBlend,
    sitDuration:sitMotion.duration-entryTime,standDuration:standMotion.duration};
}
