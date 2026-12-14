import * as T from './three.js';
// Opposed Fresnel fans. The soft outer edge is independent of camera distance.
export function beacon(G,position){
 const root=new T.Group();root.position.fromArray(position);
 const mat=new T.ShaderMaterial({uniforms:G,transparent:true,depthWrite:false,side:T.FrontSide,blending:T.AdditiveBlending,
 vertexShader:`varying vec3 vNormalW,vEye; varying float along;
 void main(){vec4 w=modelMatrix*vec4(position,1.);vNormalW=mat3(modelMatrix)*normal;vEye=cameraPosition-w.xyz;along=position.y/142.+.5;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float uBeam;varying vec3 vNormalW,vEye; varying float along;
 void main(){float a=(1.-smoothstep(.02,1.,along))*smoothstep(0.,.04,along);
 float edge=smoothstep(0.,.82,abs(dot(normalize(vNormalW),normalize(vEye))));
 gl_FragColor=vec4(1.,.78,.39,.36*uBeam*a*edge);}`});
 const tube=new T.CylinderGeometry(12,1.4,142,40,1,true);
 for(const sign of [-1,1]){const m=new T.Mesh(tube,mat);m.rotation.z=-sign*Math.PI/2;m.position.x=sign*71;root.add(m)}
 return {root,update(t){root.visible=G.uBeam.value>.008;root.rotation.y=t*.41+.27}};
}
