// Hand-drawn surface details shared by the winter furniture.
function winterPrints(K, random) {
  const tau=2*Math.PI;
  function oval(c,x,y,w,h,color,a=0){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill();
  }
  function path(c,coords,color,width=0){
    c.beginPath();coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(width){c.lineWidth=width;c.strokeStyle=color;c.lineCap=c.lineJoin='round';c.stroke();}
    else {c.closePath();c.fillStyle=color;c.fill();}
  }
  function paper(c,w,h,color){
    c.fillStyle=color;c.fillRect(0,0,w,h);
  }
  function speckle(c,w,h){
    for(let i=0;i<w*h/15;i++){
      const x=random()*w,y=random()*h;
      if(i%5>1) continue;
      c.fillStyle=i%2?'#76493217':'#fffef32e';c.fillRect(x,y,2,1.4);
    }
  }
  function pine(c,x,y,h,col) {
    path(c,[[x,y],[x,y-h]],'#835e42',h*.035);
    for(let i=0;i<4;i++){
      const r=h*(.23-.04*i),t=y-h*(.14+.17*i);
      path(c,[[x-r,t],[x,t-.33*h],[x+r,t],[x+.14*r,t+.034*h]],col);
      path(c,[[x-.65*r,t-.1*h],[x,t-.33*h],[x+.53*r,t-.15*h],[x,t-.19*h]],'#fff2dc');
    }
  }
  function forest(c,w,h) {
    const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#8786a0');sky.addColorStop(1,'#ffdfb6');paper(c,w,h,sky);
    oval(c,w*.68,h*.23,h*.08,h*.08,'#fff5d8');
    for(let i=0;i<36;i++)oval(c,w*random(),h*random(),2,2,'#fff6eb');
    for(const [x,y] of [[.33,.28],[.52,.43],[.74,.36]]){
      path(c,[[w*(x-.48),h*.87],[w*x,h*y],[w*(x+.42),h*.88]],'#f7ebda');
      path(c,[[w*x,h*y],[w*(x+.42),h*.88],[w*(x+.06),h*.88]],'#c3bdc5');
    }
    oval(c,w*.5,h,w*.9,h*.28,'#fff4dc');
    for(const [x,y,s] of [[.08,.86,.53],[.32,.79,.3],[.88,.86,.45],[.72,.91,.38],[.2,.98,.64]])pine(c,x*w,h*y,h*s,'#52604f');
    speckle(c,w,h);
  }
  function flower(c,x,y,r,col) {
    for(let i=0;i<5;i++){
      const a=tau*i/5;oval(c,x+Math.cos(a)*r*.56,y+Math.sin(a)*r*.56,r*.52,r*.36,col,a);
    }
    oval(c,x,y,r*.20,r*.20,'#b77639');oval(c,x-1,y-1,r*.15,r*.15,'#f6cb61');
  }
  function twig(c,x,y,len,a,col='#8e9457') {
    c.save();c.translate(x,y);c.rotate(a);c.scale(len/100,len/100);
    path(c,[[0,0],[5,-33],[3,-69],[0,-87]],'#9c884e',3);
    for(const s of [-1,1])for(let j=0;j<3;j++) {
      oval(c,4+s*(14-j*2.5),-20-j*23-s*4,19-j*3,8-j*.9,col,-s*.67);
    }
    oval(c,0,-86,8,15,col,-.32);c.restore();
  }
  function botanical(c,w,h) {
    paper(c,w,h,'#f6e1bf');twig(c,w*.5,h*.9,h*.78,-.15,'#758354');speckle(c,w,h);
  }
  function travel(c,w,h){
    paper(c,w,h,'#f7e9c9');
    c.save();c.scale(w/100,h/80);
    const lands=[
      [[3,16],[18,9],[30,12],[26,20],[33,19],[25,28],[19,29],[19,36],[25,39],[17,36],[10,25]],
      [[23,39],[31,38],[38,45],[34,53],[28,61],[24,72],[22,60],[22,50],[19,44]],
      [[34,7],[43,8],[37,18]],[[45,29],[50,20],[54,19],[55,10],[66,15],[84,10],[97,16],[88,25],[80,33],[81,41],[74,35],[70,39],[66,33],[57,29],[55,26]],
      [[43,32],[54,30],[58,35],[64,37],[56,56],[52,58],[48,45],[41,41]],[[82,53],[91,50],[95,61],[88,64],[78,61]]];
    for(const pts of lands){path(c,pts,'#99a27b');path(c,[...pts,pts[0]],'#99a27b',2);}
    const stops=[[17,25],[30,45],[51,23],[77,29],[87,58]];
    c.setLineDash([1.8,1.8]);c.beginPath();c.moveTo(...stops[0]);
    for(let i=1;i<stops.length;i++)c.quadraticCurveTo(stops[i][0],stops[i-1][1]-7,...stops[i]);
    c.strokeStyle='#b65346';c.lineWidth=.86;c.stroke();c.setLineDash([]);
    for(const [x,y] of stops){oval(c,x,y,2,2,'#af493d');oval(c,x,y,.66,.66,'#ffdda4');}
    path(c,[[9,56],[11,62],[16,64],[11,65],[9,72],[8,66],[3,64],[8,62]],'#bc9767');
    c.restore();speckle(c,w,h);
  }
  function cork(c,w,h) {
    paper(c,w,h,'#c68953');speckle(c,w,h);
    c.save();c.scale(w/480,h/310);
    path(c,[[14,20],[65,33],[202,46],[350,40],[459,19]],'#f5d895',4);
    for(const [x,y,r,kind] of [[74,56,-.11,0],[220,66,.07,1],[368,51,-.08,2],[303,223,-.05,3],[411,203,.12,4]]){
      c.save();c.translate(x,y);c.rotate(r);
      const sw=[88,136,92,75,68][kind],sh=[133,104,118,65,69][kind];
      c.fillStyle='#80522b88';c.fillRect(-sw/2+3,3,sw,sh);
      c.fillStyle=['#ffecd1','#fff4dd','#d65f46','#fff0dc','#ffe390'][kind];c.fillRect(-sw/2,0,sw,sh);
      if(kind===0)pine(c,0,114,89,'#688265');
      if(kind===1){c.save();c.translate(-60,8);c.beginPath();c.rect(0,0,120,76);c.clip();forest(c,120,76);c.restore();}
      if(kind===2){
        oval(c,0,77,30,27,'#fff5db');oval(c,0,47,22,22,'#fff7e5');
        for(const i of [-1,1])oval(c,i*8,45,2,2,'#573d38');
        path(c,[[-23,62],[19,65],[16,83]],'#7b9059',7);path(c,[[0,48],[10,52],[0,52]],'#f6a241');
      }
      if(kind>2){c.fillStyle='#826140';c.font='italic 13px Georgia';c.fillText(kind===3?'Dear ayi':'Be merry',-sw*.39,27);for(let i=0;i<3;i++)path(c,[[-25,36+i*6],[14-i*4,34+i*6]],'#ac9163',1.6);}
      if(kind<3){c.fillStyle='#e8bc79';c.fillRect(-6,-24,12,39);}
      c.restore();
    }
    flower(c,191,223,16,'#f2d188');c.restore();
  }
  function score(c,w,h) {
    paper(c,w,h,'#fff0cd');
    for(let line=0;line<5;line++){
      const y=26+line*34;
      for(let i=0;i<5;i++)path(c,[[10,y+i*4],[w-10,y+i*4]],'#9c8064',1.25);
      for(let i=0;i<7;i++){
        const x=18+i*17,ny=y+Math.floor(random()*8)*2;
        oval(c,x,ny,3.2,2.4,'#493732',-.3);path(c,[[x+2,ny],[x+2,ny-11]],'#493732',1.5);
      }
    }
  }
  function knit(c,w,h,unit=10) {
    // Five rows span an integer number of pixels even with a fractional stitch pitch.
    // Repeat a tile instead of tracing thousands of identical stitches per cushion.
    const tile=document.createElement('canvas');
    tile.width=unit*2; tile.height=unit*4;
    const ink=tile.getContext('2d');
    for(let y=-unit;y<tile.height+unit;y+=unit*.8)for(let x=unit*.5;x<tile.width;x+=unit)
      for(const s of [-1,1]){
        oval(ink,x+s*.21*unit,y,unit*.215,unit*.52,'#85583524',s*.39);
        oval(ink,x+s*.21*unit,y-.13*unit,unit*.17,unit*.47,'#fffff84f',s*.39);
      }
    c.save(); c.fillStyle=c.createPattern(tile,'repeat'); c.fillRect(0,0,w,h); c.restore();
    speckle(c,w,h);
  }
  function cable(c,w,h){
    paper(c,w,h,'#E8CFAC');
    const step=w/6, period=h/3;
    c.lineCap='round';c.lineJoin='round';
    for(let col=-1;col<7;col++){
      const cx=(col+.5)*step;
      for(let row=-1;row<4;row++){
        const y=row*period;
        for(const dir of [-1,1]){
          const draw=(dx,dy,width,color)=>{
            c.beginPath();c.moveTo(cx-dir*step*.30+dx,y+dy);
            c.bezierCurveTo(cx-dir*step*.43+dx,y+period*.42+dy,cx+dir*step*.43+dx,y+period*.57+dy,cx+dir*step*.30+dx,y+period+dy);
            c.lineWidth=width;c.strokeStyle=color;c.stroke();
          };
          draw(1,2,step*.29,'#BDA580');draw(0,0,step*.26,'#EFDBBD');draw(-2,-1,step*.095,'#FAE9D1');
        }
      }
    }
    c.save();c.globalAlpha=.35;knit(c,w,h,5);c.restore();
  }
  function floral(c,w,h){
    paper(c,w,h,'#F2E2CB');c.save();c.scale(w/1080,h/520);
    function stitchedLeaf(x,y,length,width,a,color){
      c.save();c.translate(x,y);c.rotate(a);
      c.fillStyle=color;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-width,-length*.49,0,-length);
      c.quadraticCurveTo(width,-length*.46,0,0);c.fill();
      c.strokeStyle='#F3E9C244';c.lineWidth=1.2;
      for(let j=2;j<12;j++){const t=j/13,r=width*2*t*(1-t);for(const side of [-1,1]){
        c.beginPath();c.moveTo(0,-t*length);c.lineTo(side*r,-(t+.05)*length);c.stroke();
      }}c.restore();
    }
    for(let side=0;side<2;side++){
      c.save();if(side){c.translate(1080,520);c.rotate(Math.PI);}
      for(let j=0;j<8;j++){
        const x=27+j*131,y=68+19*Math.sin(j*1.1);
        c.strokeStyle='#9A9A6E';c.lineWidth=2.4;c.beginPath();c.moveTo(x,y+29);c.quadraticCurveTo(x+24,y-4,x+61,y-21);c.stroke();
        for(let k=0;k<4;k++)stitchedLeaf(x+k*14,y+23-k*10,23+k*2,10+k*.7,k%2?-.52:1.13,['#869460','#A4A470'][k%2]);
        flower(c,x+84,y+13,j%3?16:23,j%3?'#C37961':'#D9A44E');
        flower(c,x+109,y-14,9,'#CE915A');
      }
      c.restore();
    }
    for(let j=0;j<3;j++)for(let i=0;i<6;i++){
      const x=112+i*164+(j%2)*50,y=164+j*84+12*Math.sin(i*1.7+j);
      if((i+2*j)%4===0)flower(c,x,y,19,'#D7A758');
      else if((i+j)%3===0)flower(c,x,y,9,'#C27C69');
      else {stitchedLeaf(x,y+12,24,10,.80,'#B0AE82');stitchedLeaf(x,y+12,17,8,-.5,'#A1A379');}
    }
    c.strokeStyle='#CFB993';c.lineWidth=6;c.strokeRect(6,6,1068,508);c.restore();
    c.save();c.globalAlpha=.32;knit(c,w,h,6);c.restore();
  }
  function round(c,w,h){
    paper(c,w,h,'#C6AE8C');c.translate(w/2,h/2);
    for(let r=5;r<w*.515;r+=11){
      const count=Math.max(5,Math.round(tau*r/12));
      for(let i=0;i<count;i++)for(const side of [-1,1]){
        const a=tau*i/count, rr=r+side*2.8,x=rr*Math.cos(a),y=rr*Math.sin(a);
        oval(c,x,y,3.8,7.3,'#CFB897',a+side*.46);
        oval(c,x-.8,y-.9,3.0,6.5,'#F5E0C3',a+side*.46);
      }
    }
  }
  function lace(c,w,h) {
    c.strokeStyle='#fff3dc';c.lineWidth=4.5;
    for(let y=22;y<h;y+=44)for(let x=22;x<w;x+=44){
      c.beginPath();c.arc(x,y,22,0,tau);c.stroke();
      for(let i=0;i<8;i++){
        const a=i*tau/8;c.beginPath();c.ellipse(x+10*Math.cos(a),y+10*Math.sin(a),10,4,a,0,tau);c.stroke();
      }
    }
  }
  function plaid(c,w,h){
    paper(c,w,h,'#efd6b7');
    for(let i=-20;i<Math.max(w,h);i+=93)for(const [dx,tone,b] of [[0,'#B773627A',11],[16,'#B5766388',3],[51,'#96917D70',8],[64,'#AC98715C',3]]){
      c.fillStyle=tone;c.fillRect(i+dx,0,b,h);c.fillRect(0,i+dx,w,b);
    }
    c.save();c.globalAlpha=.32;knit(c,w,h,6);c.restore();
  }
  function embroidered(c,w,h){
    paper(c,w,h,'#EFDBBF');c.save();c.scale(w/300,h/230);
    for(const [x,y,size,angle] of [[38,180,86,-.25],[78,142,59,.62],[168,162,84,.90],[235,100,52,.56],[142,65,43,-.60]]){
      twig(c,x,y,size,angle,'#84915D');
      flower(c,x+17,y-size*.60,size*.19,x<100?'#C47E64':'#DFAD5D');
    }
    flower(c,191,173,13,'#BF7663');c.restore();c.save();c.globalAlpha=.25;knit(c,w,h,6);c.restore();
  }
  return { forest,botanical,travel,cork,score,knit,cable,floral,round,lace,plaid,embroidered };
}

