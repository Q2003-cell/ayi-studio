import {isPrague,stops} from './valley.js';
import {buildPrague} from './prague.js';
import * as THREE from './three.js';
import {beacon} from './light.js';
import { makeGlobals,blendStyle,STYLES,STYLE_ORDER } from './styles.js';
import { makeToonMaterial,paintedMesh } from './toon.js';
import { makeSky } from './sky.js';
import { makeTerrain,makeHeightTexture,heightAt,LANDMARKS } from './terrain.js';
import { makeWater } from './water.js';
import { makeClouds } from './clouds.js';
import { buildTown,harbourPierFoam } from './town.js';
import { buildLandmarks } from './landmarks.js';
import { Field } from './collide.js';
import { Painter } from './painter.js';
import { makeWitch } from './witch.js';
import { Flight,departures,duration } from './flight.js';
import { CameraRig,shotNames } from './camera.js';
import { sunAtlas,finishLayer } from './daylight.js';
import { summerBreeze } from './breeze.js';
import { AudioEngine } from './audio.js';

const $=id=>document.getElementById(id), canvas=$('view'),params=new URLSearchParams(location.search);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
let style=STYLE_ORDER.includes(params.get('style'))?params.get('style'):'ghibli',transition=0;
const scene=new THREE.Scene(),G=makeGlobals();blendStyle(G,style,1);
const mat=makeToonMaterial(G),field=new Field(),sky=makeSky(G);
const city=isPrague?'prague':'harbour',cityName=isPrague?'布拉格':'海港';
const terrain=makeTerrain(mat),clouds=makeClouds(G),breeze=isPrague?{root:new THREE.Group(),update(){}}:summerBreeze(G,mat);
const landmarks=isPrague?buildPrague(G,mat,field):buildLandmarks(G,mat,field,LANDMARKS);
const water=makeWater(G,makeHeightTexture(),isPrague?landmarks.foam:harbourPierFoam());
scene.add(sky,terrain,water,clouds.group,breeze.root);
function town(){
  const walls=new Painter(),details=new Painter(),count=buildTown(walls,details,field);
  scene.add(paintedMesh(walls,G,mat,.46),paintedMesh(details,G,mat,0));return count;
}
const homes=isPrague?landmarks.homes:town(),rider=makeWitch(G,mat);
scene.add(landmarks.group,rider.group);
const beam=isPrague?{root:new THREE.Group(),update(){}}:beacon(G,landmarks.lamp);scene.add(beam.root);
const glaze=finishLayer(G),moving=[sky,water,clouds.group,rider.group,breeze.root,beam.root,...landmarks.group.children.slice(2)];
let atlas=sunAtlas(renderer,scene,G,moving);
canvas.setAttribute('aria-label',cityName+'自由飞行');
const palettes=document.querySelectorAll('[data-style]');
for(const button of document.querySelectorAll('[data-city]')){
 button.setAttribute('aria-pressed',button.dataset.city===city);
 button.onclick=()=>{
  if(button.dataset.city===city)return;
  const u=new URL(location.href);u.searchParams.set('city',button.dataset.city);u.searchParams.set('style',style);
  u.searchParams.set('cam',['follow','wide','close'][rig.mode]);u.searchParams.delete('from');u.searchParams.delete('at');
  u.searchParams.delete('clean');location.assign(u);
 };
}
function title(){
  for(const el of palettes)el.setAttribute('aria-pressed',el.dataset.style===style);
  document.title=`Delivery Day · ${STYLES[style].label} · ${cityName}`;
}
function setStyle(name){
  if(!STYLE_ORDER.includes(name)||style===name)return;
  style=name;transition=.85;title();const url=new URL(location.href);url.searchParams.set('style',style);history.replaceState(null,'',url);
}
for(const el of palettes)el.onclick=()=>{setStyle(el.dataset.style);el.blur()};
title();
function advanceStyle(dt){
 if(transition<=0)return;
 const prev=transition;transition=Math.max(0,transition-dt);
 blendStyle(G,style,transition===0?1:1-Math.exp(-dt*5.8));
 if(prev>.57&&transition<=.57){
  const dir=G.uSunDir.value.clone();G.uSunDir.value.fromArray(STYLES[style].sunDir).normalize();
  atlas.dispose();atlas=sunAtlas(renderer,scene,G,moving);G.uSunDir.value.copy(dir);
 }
}
let fog=0;
const flight=new Flight(canvas),sound=new AudioEngine(),camera=new THREE.PerspectiveCamera(52,1,.24,5500),rig=new CameraRig(camera,field);
function resize(){
  const w=innerWidth,h=Math.max(1,innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.45));renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix();G.uRes.value.set(w,h);
}
resize();window.addEventListener('resize',resize);
const help=$('help'),start=$('start'),route=$('route'),shot=$('shot');
if(isPrague){start.options.length=1;for(const [key,[,name]] of Object.entries(stops))start.add(new Option(name,key));}
function unlock(){try{sound.start();}catch{}}
document.addEventListener('pointerdown',unlock,{once:true});document.addEventListener('keydown',unlock,{once:true});
let notice;
function changeShot(i,notify=true){
 rig.mode=i%3;const label=shotNames[rig.mode];
 $('cam').setAttribute('aria-label',`切换机位，当前为${label}`);
 $('cam').title=`${label} · 切换机位 (C)`;
 if(!notify)return;
 shot.textContent=label;shot.classList.add('show');clearTimeout(notice);
 notice=setTimeout(()=>shot.classList.remove('show'),1050);
}
function depart(name){flight.startAt(name);rig.reset=true;start.selectedIndex=0;start.blur();}
function clean(value){document.body.classList.toggle('clean',value);help.open=false;}
function togglePilot(){if(flight.auto)flight.manual();else flight.resumeRoute();route.blur();}
route.onclick=togglePilot;
$('cam').onclick=()=>{changeShot(rig.mode+1);$('cam').blur();};
start.onchange=()=>depart(start.value);
$('hide').onclick=()=>{clean(true);canvas.focus({preventScroll:true});};
let tap=null;
canvas.addEventListener('pointerdown',e=>{tap=[e.clientX,e.clientY];help.open=false;start.blur();});
canvas.addEventListener('pointerup',e=>{
  if(tap&&Math.hypot(tap[0]-e.clientX,tap[1]-e.clientY)<6&&document.body.classList.contains('clean'))clean(false);
  tap=null;
});
document.addEventListener('keydown',e=>{
  if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='SELECT')return;
  if(/^[123]$/.test(e.key))setStyle(STYLE_ORDER[Number(e.key)-1]);
  if(e.code==='KeyC')changeShot(rig.mode+1);
  if(e.code==='KeyH')clean(!document.body.classList.contains('clean'));
  if(e.code==='KeyR')depart(isPrague?'river':'light');
  if(e.code==='Escape')clean(false);
});
const from=params.get('from');if(Object.prototype.hasOwnProperty.call(departures,from))depart(from);
changeShot(Math.max(0,['follow','wide','close'].indexOf(params.get('cam'))),false);
clean(params.has('clean'));
let previous=null,elapsed=0,frames=0,lastAuto=null;
document.addEventListener('visibilitychange',()=>{previous=null;});
function frame(ms){
  const dt=previous==null?0:Math.min((ms-previous)/1000,.065);previous=ms;elapsed+=dt;frames++;
  advanceStyle(dt);beam.update(elapsed);flight.update(dt,field);
  const p=flight.pos;
  rider.group.position.copy(p);rider.group.position.y+=.13*Math.sin(elapsed*1.7);
  rider.group.rotation.set(-flight.pitch,flight.yaw+Math.PI/2,-flight.bankAmt,'YXZ');
  rider.update(elapsed,flight,dt);landmarks.anim.forEach(move=>move(elapsed));
  const reset=rig.reset;
  G.uTime.value=elapsed;rig.update(flight,dt);sky.position.copy(camera.position);
  fog=clouds.update(elapsed,camera.position,dt,reset,p);breeze.update(elapsed);
  G.uTanHalfFov.value=Math.tan(camera.fov*Math.PI/360);
  sound.update(flight.speed,heightAt(p.x,p.z)<1?p.y:230);
  if(lastAuto!==flight.auto){
    lastAuto=flight.auto;route.setAttribute('aria-pressed',lastAuto);
    route.textContent=lastAuto?'自动巡航':'恢复巡航';
    route.title=lastAuto?'切换到自由飞行':'恢复自动巡航';
    route.setAttribute('aria-label',lastAuto?'自动巡航中，切换到自由飞行':'恢复巡航');
  }
  renderer.render(scene,camera);glaze(renderer,fog);$('loading').hidden=true;requestAnimationFrame(frame);
}
window.deliveryPreview={city,duration,landmarks,get style(){return style},G,scene,flight,rig,sound,renderer,homes,rider,get fog(){return fog},get elapsed(){return elapsed},get frames(){return frames}};
requestAnimationFrame(frame);
