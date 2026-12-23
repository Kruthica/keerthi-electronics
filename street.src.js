import * as T from 'three'
const canvas=document.querySelector('#street'),r=canvas.getContext('webgl2',{antialias:true})?new T.WebGLRenderer({canvas,antialias:true}):software(canvas),s=new T.Scene,c=new T.PerspectiveCamera(61,1,.08,110)
r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
s.background=new T.Color(0x456387);s.fog=new T.FogExp2(0x496486,.026)
const ambient=new T.HemisphereLight(0xaacfff,0x546a90,1.24);s.add(ambient)
let sun=new T.DirectionalLight(0xa2cfff,1.1);sun.position.set(-13,14,-28);sun.target.position.set(0,0,-10);s.add(sun,sun.target);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24});const resolution=innerWidth<800?1024:2048;sun.shadow.mapSize.set(resolution,resolution);sun.shadow.normalBias=.025
let seed=23,R=()=> (seed=seed*16807%2147483647)/2147483647
const cube=new T.BoxGeometry,ball=new T.DodecahedronGeometry(1),mats={},wood=0x60342a,cream=0xffdfab,teal=0x175652,black=0x30262a
function obj(g,k,x,y,z,w,h,d){let a=new T.Mesh(g,k.isMaterial?k:mats[k]??=new T.MeshStandardMaterial({color:k}));a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;s.add(a);return a}
const B=(...a)=>obj(cube,...a),O=(...a)=>obj(ball,...a)
function sign(t,x,y,z,w,h,rot=0,k='#184947'){
let a=document.createElement('canvas');a.width=1024;a.height=256;let ctx=a.getContext('2d');ctx.fillStyle=k;ctx.fillRect(0,0,1024,256);ctx.strokeStyle=ctx.fillStyle='#ffe8ae';ctx.lineWidth=7;ctx.strokeRect(12,12,1000,232);ctx.textAlign='center';ctx.font='bold 130px sans-serif';ctx.fillText(t,512,170,933);let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;B(new T.MeshBasicMaterial({map}),x,y,z,w,h,.06).rotation.y=rot}
B(0x324661,0,-.1,-12,110,.2,110)
for(let i=0;i<100;i++)B(i%2?0x465b70:0x243b55,R()*12-5,.002,6-R()*34,.02+R()*.15,.005,R()*.08)
function tree(x,z){B(wood,x,2,z,.27,4,.29).rotation.z=.08;for(let j=0;j<11;j++)O([0x576329,0x899135,0x394c28,0xb0a23e][j%4],x+R()*3.8-2,4.4+R()*2,z+R()*3-1.5,.94,.8,.88)}
const warm=new T.MeshBasicMaterial({color:0xffc37b})
for(let side of [-1,1])for(let n=0;n<6;n++){
let z=5-5*n,x=side*6.5+(n>=4?3:0),h=3.9+R()*2.7,f=x-side*2.5,k=[0x536583,0x53858e,0x70859c,0x425774,0x8998aa][(n+(side+1))%5]
B(k,x,h/2,z,5,h,4.95);B(cream,x,h,z,5.3,.2,5);B(k,x,h+.24,z,5,.33,4.9)
B(0x64768a,x,.09,z,6.6,.18,5)
B(teal,f,1.43,z,.15,2.6,3.5)
for(let j=0;j<17;j++)B(0x34645c,f-side*.09,.26+j*.14,z,.04,.05,3.46)
for(let j of [-1,1]){B(cream,f,3.93,z+j*1.1,.16,1.32,1.2);B(warm,f-side*.1,3.93,z+j*1.1,.12,1.15,1);for(let l=-2;l<=2;l++)B(teal,f-side*.18,3.93+l*.18,z+j*1.1,.05,.1,1)}
for(let j=0;j<14;j++)B(j%2?cream:0x295277,f-side*.57,2.79,z-2.08+j*.32,1.36,.1,.32).rotation.z=side*.28
B(warm,f-side*.96,2.54,z,.09,.068,3.8)
if((n===2&&side===1)||(n===4&&side===-1)){
 const light=new T.PointLight(0xffae59,16,7);light.position.set(f-side*1.2,2.32,z);s.add(light)
}
if(n%2)sign(side<0?'தேநீர்':'மலர்',f-side*.98,3.38,z+1.48,1.88,.65,0,side<0?'#9d3820':'#206159')
if(n%2===0&&n<6)tree(f-side*.84,z-1.9)
for(let j=0;j<3;j++){let X=f-side*.48,Z=z+1.6+j*.22;B(0xab492b,X,.4,Z,.35,.43,.35);O(0x58702f,X,.83,Z,.28,.4,.25)}
}
for(let z of [3,-7,-17,-27]){
B(wood,-2.9,3.4,z,.14,6.8,.14);B(black,-2.9,6.4,z,1.7,.09,.09)
for(let x of [-3.5,-2.9,-2.3]){let path=new T.CatmullRomCurve3([new T.Vector3(x,6.4,z),new T.Vector3(x,5.2,z-5),new T.Vector3(x,6.4,z-10)]);obj(new T.TubeGeometry(path,16,.017,5,false),black,0,0,0,1,1,1)}}
for(let z of [1,-8,-19]){
let x=z===1?2.5:-2.48
for(let l of [-.59,.59]){O(black,x,.32,z+l,.15,.32,.32);O(cream,x+.14,.32,z+l,.04,.16,.16)}
O(teal,x,.61,z-.38,.35,.35,.65);B(black,x,.96,z-.32,.55,.13,.82);B(teal,x,.76,z+.47,.42,.76,.2).rotation.x=.23;B(black,x,1.21,z+.58,.85,.08,.08);O(cream,x,1.2,z+.69,.16,.16,.1)}
for(let j=0;j<9;j++)tree(j*3-9,-36-R()*3)
B(0xe09a56,3,4.22,-29,9,2.76,5);B(0xc76b32,3,5.6,-29,9.4,.29,5.4)
B(cream,3,5.41,-26.26,9.4,.09,.16)
B(0xa34b25,3,5.15,-26.33,8.9,.28,.37)
for(let x=-1.44;x<7.5;x+=.18)B(0xcc6429,x,5.16,-26.09,.13,.28,.16)
B(0xb35927,3,5.87,-26.4,4.8,1.34,.22)
B(cream,3,6.54,-26.37,4.96,.09,.28)
for(let i=-1;i<2;i++)obj(new T.TorusGeometry(.33,.035,5,32),cream,3+i*.51,6,-26.19+i*.01,1,1,1)
for(let side of [-1,1]){
 B(cream,3+side*2.91,6.06,-26.38,1.42,.09,.25).rotation.z=-side*.72
 B(0xb75b31,3+side*2.91,5.85,-26.49,1.25,.36,.16).rotation.z=-side*.72
}
for(const x of [.4,5.6]){
 B(0x34201b,x,.36,-25.22,2.3,.72,.63)
 for(let i=0;i<2;i++){
 const X=x-.54+1.08*i
 B(0x141a21,X,1.07,-25.26,1,.58,.12)
 B(0x82d9ff,X,1.07,-25.19,.94,.52,.02)

 }
 B(0xffcf72,x,2.68,-25.95,2,.06,.42)
}

for(const x of [0.1,5.9])B(wood,x,1.45,-26.44,3.25,2.9,.15)
sign('கீர்த்தி எலக்ட்ரானிக்ஸ்',3,4.26,-25.98,7.8,1.5,0,'#143854')
sign('KEERTHI ELECTRONICS',3,3.18,-25.94,4.8,.59,0,'#19476b')
for(let x of [.4,5.6])for(let y of [.75,2]){B(black,x,y,-26,1.88,1.16,.5);B(0x658788,x,y,-25.71,1.71,.99,.09)}
for(let x of [1.65,4.35])B(cream,x,1.4,-26,.16,2.8,.2)
// Open doorway and tiled repair room
B(0xc07e48,3,1.52,-31.4,9,3.05,.16)
B(0x35605a,3,.52,-31.26,8.9,1.04,.1)
for(let i=0;i<11;i++){
 const z=-26.04-i*.49
 for(let x of [-1.35,7.35])B(0xf2c58f,x,1.49,z,.16,3,.49)
 for(let j=-8;j<=8;j++)B((i+j)%2?0x9f5333:0xf4ca8e,3+j*.49,.018,z,.49,.035,.49)
}
const glow=new T.MeshBasicMaterial({color:0xfff2bb})
for(const x of [1,5]){
 B(wood,x,2.67,-30.1,.08,.36,.08)
 B(teal,x,2.51,-30.1,.64,.12,.38)
 B(glow,x,2.43,-30.1,.46,.07,.31)
}
for(const x of [.68,5.32]){
 B(0x422b21,x,1.27,-30.98,1.78,2.47,.2)
 for(let row=0;row<5;row++){
 const y=.12+row*.47
 B(0xb6764a,x,y,-30.73,1.85,.065,.54)
 for(let j=0;j<5;j++){
 const px=x-.67+j*.34,h=.22+R()*.17
 B([0x47837c,0xcc5a2d,0xefe1b3,0x425260][Math.floor(R()*4)],px,y+.04+h/2,-30.65,.308,h,.32)
 B(cream,px,y+.12,-30.48,.17,.052,.012)
 }
 }
}
B(0x814222,3,.84,-30.13,3.72,.14,1.02)
B(0xc07841,3,.93,-30.13,3.8,.06,1.05)
for(const x of [1.36,4.64])B(wood,x,.43,-29.79,.14,.86,.15)
B(0x284841,3,.74,-29.78,3.21,.11,.1)
for(const x of [2.48,3.52])B(black,x,1,-29.98,.21,.08,.3)
B(0xe1a044,1.54,1.18,-30,.38,.42,.32)
B(black,1.54,1.21,-29.827,.29,.22,.03)
O(cream,1.54,1.21,-29.8,.08,.08,.03)
B(teal,4.38,1.12,-30,.59,.31,.31)
for(let j=0;j<6;j++)B(cream,4.19+j*.072,1.12,-29.83,.028,.21,.02)
B(glow,4.59,1.12,-29.82,.05,.05,.03)
const entrance=new T.PointLight(0xffb456,36,9);entrance.position.set(3,3.4,-23.8);s.add(entrance)
const lamp=new T.PointLight(0xffd99b,12,6)
lamp.position.set(3,2.47,-29)
s.add(lamp)

const path=new T.CatmullRomCurve3([[0,1.65,6],[0,1.6,-4],[0,1.7,-10],[2.7,1.65,-15],[3,1.7,-20]].map(p=>new T.Vector3(...p)))
// Batch repeated geometry by material for GPU rendering.
if(r.isWebGLRenderer){
 const groups=new Map()
 for(const m of s.children.slice()){
 if(!m.isMesh||m.material.map)continue
 const key=m.geometry.uuid+m.material.uuid
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(m)
 }
 for(const group of groups.values()){
 if(group.length<2)continue
 const mesh=new T.InstancedMesh(group[0].geometry,group[0].material,group.length)
 group.forEach((m,i)=>{m.updateMatrix();mesh.setMatrixAt(i,m.matrix);s.remove(m)})
 mesh.castShadow=mesh.receiveShadow=true;s.add(mesh)
 }
}
const stage=canvas.parentElement
let lastFrame='',pose
export function renderStreet(t,entry=0){
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 const daylight=document.documentElement.dataset.theme==='light'
 const frame=[w,h,t,entry,daylight].join('/')
 if(frame===lastFrame)return pose
 lastFrame=frame
 s.background.set(daylight?0x9ddaff:0x456387)
 s.fog.color.set(daylight?0xc6e6fa:0x496486)
 ambient.intensity=daylight?2.25:1.24
 sun.color.set(daylight?0xfff4dc:0xa2cfff)
 sun.intensity=daylight?3:1.1
 if(c.aspect!==w/h||canvas.style.width!==w+"px"){c.aspect=w/h;c.fov=Math.min(102,Math.max(57,2*Math.atan(.77/c.aspect)*180/Math.PI));c.updateProjectionMatrix();r.setPixelRatio(Math.min(w<800?1:1.5,devicePixelRatio));r.setSize(w,h)}
 c.position.copy(path.getPoint(t));c.position.y=1.86
 if(c.aspect<.65)c.position.z+=Math.min(4,4/c.aspect-6)*t**3
 const v=path.getPoint(Math.min(1,t+.16));const turn=T.MathUtils.smoothstep(entry,0,.52)
 c.position.z=T.MathUtils.lerp(c.position.z,-27.68,entry)
 c.position.y=T.MathUtils.lerp(1.86,1.54,turn)
 c.lookAt(v.x,T.MathUtils.lerp(1.85+1.02*t**5,1.54,turn),c.position.z-5)
 r.render(s,c)
 const point=new T.Vector3(3,1.54,-29.9).project(c)
 return pose={width:1.72*h/(2*Math.tan(c.fov*Math.PI/360)*(c.position.z+29.9)),y:-point.y*h/2}
}
function software(el){
const ctx=el.getContext('2d')
let objects
return {shadowMap:{},setPixelRatio(){},setSize(w,h){el.width=w;el.height=h},render(scene,cam){
let w=el.width,h=el.height
if(!objects){
scene.updateMatrixWorld()
objects=scene.children.filter(m=>m.isMesh).map(m=>{
const g=m.geometry,points=[],faces=[]
for(let i=0;i<g.attributes.position.count;i++)points.push(new T.Vector3().fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrixWorld))
for(let i=0;i<(g.index?.count||points.length);i+=3){
let [a,b,d]=[0,1,2].map(j=>g.index?g.index.getX(i+j):i+j)
let n=points[b].clone().sub(points[a]).cross(points[d].clone().sub(points[a])).normalize()
let color=m.material.color.clone().multiplyScalar(m.material===warm?1:.36+.58*Math.max(0,n.dot(new T.Vector3(-.6,.7,-.4))))
faces.push([a,b,d,color.getStyle(),color.clone().multiplyScalar(1.9).getStyle()])}
return {m,points,faces}})}
cam.updateMatrixWorld()
const day=document.documentElement.dataset.theme==='light'
let sky=ctx.createLinearGradient(0,0,0,h*.6);sky.addColorStop(0,day?'#88cef8':'#172d50');sky.addColorStop(1,day?'#e2f5ff':'#829bb5');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);ctx.fillStyle=day?'#7f96ad':'#243b55';ctx.fillRect(0,h*.55,w,h)
if(cam.position.z< -26.3){ctx.fillStyle="#243b55";ctx.fillRect(0,0,w,h*.52)}
let list=[]
for(let {m,points,faces} of objects){
if(cam.position.z< -26.3&&m.position.z< -31.6)continue
if(m.scale.x>70||m.position.z>cam.position.z+3)continue
if(m.position.z>cam.position.z+1&&m.scale.z<=1)continue
let p=points.map(v=>{let a=v.clone().applyMatrix4(cam.matrixWorldInverse),depth=-a.z;a.applyMatrix4(cam.projectionMatrix);return [(a.x+1)*w/2,(1-a.y)*h/2,depth]})
if(p.every(v=>v[0]<0)||p.every(v=>v[0]>w)||p.every(v=>v[1]<0)||p.every(v=>v[1]>h))continue;if(m.material.map){let a=p[16],b=p[19];if(a[2]>.1)list.push([a[2]-.65,()=>ctx.drawImage(m.material.map.image,a[0],a[1],b[0]-a[0],b[1]-a[1])]);continue}
for(let [i,j,k,color,lit] of faces){if(day)color=lit;let a=p[i],b=p[j],d=p[k];if(Math.min(a[2],b[2],d[2])<.3||(b[0]-a[0])*(d[1]-a[1])>(b[1]-a[1])*(d[0]-a[0]))continue
list.push([(a[2]+b[2]+d[2])/3,()=>{ctx.fillStyle=ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(...a.slice(0,2));ctx.lineTo(...b.slice(0,2));ctx.lineTo(...d.slice(0,2));ctx.closePath();ctx.fill()}])}}
list.sort((a,b)=>b[0]-a[0]);for(let [,paint] of list)paint()
}}
}
