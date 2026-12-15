'use strict';
(() => {
  const V=Valley;
  const names=['树屋商店','木箱阶梯','水晶高台','断桥吊板','石柱矿车','晶矿入口','水晶洞穴','瀑布浮岛','终点旗台'];
  const task=[
    '向右走，跳上木箱', '从第二只木箱跳上草台', '助跑跳到吊板上',
    '搭吊板升高，向右跳上石柱', '跳上红车，在洞口前落地', '向右走进灯笼旁的洞口',
    '从木箱左侧把它推到压板上', '跳上蘑菇，或搭木车过水', '沿石阶登顶，触碰红旗'
  ];
  const rooms={
    forest:{w:2048,h:636,fall:575},
    cave:{w:1344,h:756,fall:733},
    summit:{w:1344,h:756,fall:709}
  };
  // A's 165-pixel reference figure and the two 110-pixel figures share the existing world-space height.
  const approachMap={x:914,y:-3,scale:.68};
  const ax=x=>approachMap.x+approachMap.scale*x;
  const ay=y=>approachMap.y+approachMap.scale*y;
  const crystals=[];
  function crystal(room,x,y,art){crystals.push({id:crystals.length,room,x,y,art});}
  [619,669,719].forEach(x=>crystal('forest',x,289,'gem'));
  [746,818,891].forEach((x,i)=>crystal('forest',ax(x),ay(608),'a-crystal-'+i));
  [622,672,721].forEach((x,i)=>crystal('cave',x,405,'b-crystal-'+i));
  crystal('cave',791,596,'b-blue');
  [574,611,647,710,753,795].forEach((x,i)=>crystal('summit',x,i<3?461:591,'c-crystal-'+i));
  const zone=(id,x1,x2,y,y2=y,walk=false)=>({id,x1,x2,y,y2,walk});
  const path=(id,x1,x2,y,y2=y)=>zone(id,x1,x2,y,y2,true);
  const ground={
    forest:[path('field',0,286,482),path('slope',286,421,482,523),path('grass',421,688,523,529),
      path('crates-base',688,968,529),zone('crate1',696,770,470),zone('crate2',730,808,416),
      zone('spare',776,829,470),zone('high',540,798,325),zone('pillar',ax(372),ax(645),ay(509)),
      path('bank',ax(359),2048,ay(782),ay(784))],
    cave:[zone('entry',0,382,305),zone('wood',307,479,457),zone('altar',479,830,457),
      zone('exit',845,1344,311),zone('road',34,1292,648),zone('mushroom',391,433,422)],
    summit:[zone('shore',0,589,645),zone('spring',398,479,568),zone('island',538,682,501),
      path('island2',739,850,414),path('ladder',850,912,414,346),path('terrace',912,1030,346),
      path('bank',834,931,635),path('stairs1',931,1016,635,555),path('landing',1016,1098,555),
      path('stairs2',1098,1190,555,470),path('turn',1190,1344,470),
      path('returnSteps',1061,1190,346,470),path('returnTop',1030,1061,346),
      path('lastSteps',1030,1148,346,218),path('flag',1148,1344,218)]
  };
  // World-space door interiors. The lift lands at x=663, before the portal's right edge.
  const passages=[
    {room:'forest',floor:'bank',left:1998,right:2030,top:424,bottom:531},
    {room:'cave',floor:'altar',left:769,right:797,top:354,bottom:457},
    {room:'cave',floor:'exit',left:1138,right:1172,top:194,bottom:311}
  ];
  function platforms(){
    return {
      lift:{x:ax(160),y:ay(582),min:ay(468),max:ay(582),axis:'y',speed:46,half:70,dir:-1,wait:1.4},
      cart:{x:ax(790),y:ay(419),min:ax(782),max:ax(1223),axis:'x',speed:97,half:69,dir:1,wait:1.7},
      raft:{x:753,y:625,min:654,max:796,axis:'x',speed:66,half:102,dir:-1,wait:.85}
    };
  }
  Object.assign(V,{rooms,ground,passages,platforms,ax,ay,approachMap,zone,crystals,names,task});
})();
