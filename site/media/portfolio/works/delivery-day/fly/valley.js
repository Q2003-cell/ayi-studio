// The river, walls, roads, parcels and pilot all use the same bank coordinates.
export const isPrague=new URLSearchParams(location.search).get('city')==='prague';
export const centre=z=>30*Math.sin((z-24)*.005)+12*Math.sin((z-24)*.0105);
export const halfWidth=z=>92+7*Math.sin((z-24)*.0082)+14*Math.exp(-((z+302)**2)/20721);
export const bank=(side,z,off=0)=>centre(z)+side*(halfWidth(z)+off);
export function valley(x,z){
  const d=Math.abs(x-centre(z))-halfWidth(z);
  if(d<0)return Math.max(-19,d*.61);
  const hill=Math.max(0,d-17),w=x<centre(z),rise=Math.min(1,hill/192);
  const hilltop=Math.exp(-(((x+252)/181)**2+((z+125)/210)**2));
  const ripple=Math.sin(z*.032+x*.021)*Math.cos(x*.036-z*.009);
  let h=Math.min(4.6,d*1.5)+(w?rise*hilltop*114+hill*.047:hill*.053)+rise*(3+4.5*ripple);
  const blend=(c,v,t)=>c+(v-c)*Math.min(1,Math.max(0,t));
  const dist=Math.max(Math.abs(x+265)-73,Math.abs(z+144)-49,0);
  const terrace=Math.max(0,1-dist/103);
  h=blend(h,85,terrace*terrace*(3-2*terrace));
  h=blend(h,10,(72-Math.max(Math.abs(x-203),Math.abs(z+92)))/21);
  h+=Math.min(1,Math.max(0,(Math.hypot(x,z*.72)-350)/320))*(52+22*Math.sin(.016*x+.006*z)+15*Math.cos(.022*z)+12*ripple);
  return h*(1-.91*Math.min(1,Math.max(0,(Math.abs(z)-436)/188))*Math.exp(-d/154));
}
export const riverRoute=[
 [0,26,33,236],[6,15,31,162],[12,9,31,87],[17,1,32,24],[20,-2,31,-14],
 [24,23,33,-54],[28,75,38,-66],[32,126,39,-72],[36,174,35,-79],[39,205,37,-92],
 [42,215,41,-123],[46,193,52,-171],[51,132,64,-209],[57,50,63,-215],
 [63,-29,73,-202],[69,-110,104,-148],[74,-158,122,-97],[78,-206,131,-72],
 [82,-264,139,-65],[87,-337,148,-95],[92,-355,143,-177],[97,-322,134,-238],
 [102,-255,122,-267],[108,-164,91,-253],[114,-81,56,-221],[119,-36,32,-172],
 [124,-25,18,-103],[129,-12,9,-34],[133,0,7.3,24],[137,13,9,82],[143,25,18,158],
 [149,44,32,234],[155,90,51,294],[160,99,57,352],[166,48,56,399],[172,-28,47,384],
 [177,-49,40,323],[181,-16,36,283],[184,23,34,264],[186,26,33,236]
];
export const stops={river:[0,'伏尔塔瓦河'],charles:[9,'查理大桥'],orloj:[30,'老城天文钟'],tyn:[34,'泰恩教堂'],castle:[67,'圣维特大教堂'],vault:[125,'桥下穿行'],tram:[143,'河畔电车']};
