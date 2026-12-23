import * as T from './vendor/three.js'
const $=s=>document.querySelector(s),clean=location.search.includes('clean'),canvas=$('canvas')
if(clean)document.body.className='clean'
const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:clean})
r.info.autoReset=false;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.05
const scene=new T.Scene(),cam=new T.PerspectiveCamera(29,1,.03,130),controls=new T.OrbitControls(cam,canvas)
controls.enablePan=false;controls.maxPolarAngle=1.66
const sun=new T.DirectionalLight(0xfff2dc,2.14),rim=new T.DirectionalLight(0xffe8d7,2.2)
sun.position.set(-6,10,6);rim.position.set(4,5,-5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.007
scene.add(sun,rim,new T.HemisphereLight(0xfffaff,0xffdfc9,1.58))
let roster=new T.Group(),park=new T.Group(),pad=new T.Group()
scene.add(roster,park,pad)
function obj(parent,g,c,x,y,z){let o=new T.Mesh(g,new T.MeshStandardMaterial({color:c}));o.position.set(x,y,z);o.receiveShadow=true;parent.add(o);return o}
obj(pad,new T.CylinderGeometry(1.34,1.28,.115,72),0xf7e7bd,0,-.058,0)
obj(pad,new T.CylinderGeometry(1.28,1.24,.072,72),0x17685f,0,-.146,0)
obj(park,new T.CylinderGeometry(28,28,.2,80),0x488f69,0,-.102,0)
for(let i=0;i<6;i++)obj(park,new T.RingGeometry(2+i*3,3.5+i*3,90),0x509870,0,.001,0).rotation.x=-Math.PI/2
for(let i=0;i<5;i++)obj(park,new T.CylinderGeometry(15.8+i*1.1,15.8+i*1.1,.68,80,1,true),[0x1b4751,0xe6b361,0x296277,0xd06b45,0x1b4751][i],0,.34+i*.67,0).material.side=T.BackSide
for(let x of [-5,5]){obj(park,new T.CylinderGeometry(4.73,4.73,.032,64),0xc88357,x,0,0);obj(park,new T.CylinderGeometry(4.57,4.57,.035,64),0x4f9467,x,0,0)}
const seats=new T.InstancedMesh(new T.BoxGeometry(.46,.37,.46),new T.MeshStandardMaterial(),4*164)
const matrix=new T.Matrix4()
for(let row=0;row<4;row++)for(let j=0;j<164;j++){
 let a=j*Math.PI/82,l=15.97+row*1.1,index=row*164+j
 seats.setMatrixAt(index,matrix.makeRotationY(a).setPosition(l*Math.sin(a),.8+.67*row,l*Math.cos(a)))
 seats.setColorAt(index,new T.Color([0x244258,0xf1c272,0x216a75,0xe56449,0xffe3ad][(j*j+row*17+j*7)%5]))
}
park.add(seats)
for(let x of [-5,5]){let chalk=obj(park,new T.RingGeometry(4.46,4.52,80),0xffe7c1,x,.021,0);chalk.rotation.x=-Math.PI/2}
const loader=new T.GLTFLoader(),cache={},species=['bear','octopus','red_panda'],heights=[2.329,1.486,1.512]
let a=0,s=1,team=false,wire=false,play=true,mixers=[],serial=0
function load(st,i){
 const path=('../'+(st>=3?'.work/':'models/')+['rc2','s1_v4','s3_v4','s1','s3'][st]+'_'+species[i]+'.glb'+(st>0&&st<3?'?v=41':''))
 return cache[path]??=loader.loadAsync(path)
}
function view(angle=-.32,tilt=.11,zoom=1){
 const h=heights[a],d=(team?Math.max(23.7,39/cam.aspect):Math.max(h*2.43,(a===1?2.86:2.43)*h/cam.aspect))/zoom
 controls.target.set(0,team?.83:h*.47,0)
 cam.position.set(d*Math.sin(angle)*Math.cos(tilt),d*Math.sin(tilt),d*Math.cos(angle)*Math.cos(tilt)).add(controls.target);controls.update()
}
function resize(){
 const {clientWidth:w,clientHeight:h}=canvas;r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();view(team?0:undefined,team?.565:undefined)
}
function toggle(){
 for(let [id,val] of [['styles',s],['animals',a]])Array.from($('#'+id).children).forEach((o,i)=>o.classList.toggle('on',i===val))
 for(let [id,val] of [['team',team],['play',play],['wire',wire]])$('#'+id).classList.toggle('on',val)
 $('#team').textContent=team?'单人特写':'18 人同场'
 roster.traverse(o=>{if(o.isMesh)o.material.wireframe=wire})
}
async function show(st=s,id=a,many=team){
 const ticket=++serial,assets=await Promise.all((many?[0,1,2]:[id]).map(i=>load(st,i)))
 if(ticket!==serial)return
 s=st;a=id;team=many;mixers=[];roster.traverse(m=>m.skeleton?.dispose());roster.clear();park.visible=team;pad.visible=!team&&!clean
 let tris=0,calls=0
 for(let j=0;j<(team?18:1);j++){
  let gl=assets[team?(j+Math.floor(j/3))%3:0],g=T.clone(gl.scene)
  if(team){g.position.set((j<9?-5:5)+(j%3-1)*2.42,.02,(Math.floor(j/3)%3-1)*3.06);g.rotation.y=j<9?.19:-.19}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;tris+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;calls++}})
  if(gl.animations.length){let m=new T.AnimationMixer(g);m.clipAction(gl.animations[0]).play();m.setTime(j*.317);mixers.push(m)}
  roster.add(g)
 }
 let l=team?13:2;Object.assign(sun.shadow.camera,{left:-l,right:l,top:l,bottom:-l});sun.shadow.camera.updateProjectionMatrix()
 $('#stats').textContent=(team?'9 × 2':['棕熊 · 强打者','章鱼 · 投手','红熊猫 · 游击手'][a])+'　/　'+tris.toLocaleString()+' tris'
 toggle();resize();window.state={s,a,team,tris,calls,players:roster.children.length,animated:mixers.length};return state
}
$('#styles').onclick=e=>{if(e.target.tagName==='BUTTON')show([...e.currentTarget.children].indexOf(e.target))}
$('#animals').onclick=e=>{if(e.target.tagName==='BUTTON')show(s,[...e.currentTarget.children].indexOf(e.target),false)}
$('#team').onclick=()=>show(s,a,!team)
$('#wire').onclick=()=>{wire=!wire;toggle()}
$('#play').onclick=()=>{play=!play;toggle()}
window.addEventListener('resize',resize)
let last=0
function render(t){if(play&&s>=3)roster.children.forEach((g,j)=>g.rotation.y=(j<9?.19:-.19)+.12*Math.sin(t*.002+j));if(play)for(let m of mixers)m.update(Math.min(.08,(t-last)/1000));last=t;controls.update();r.info.reset();r.render(scene,cam);requestAnimationFrame(render)}
Object.assign(window,{show,view,r,scene,cam,roster,controls,pose:t=>mixers.forEach(m=>m.setTime(t))})
await show();requestAnimationFrame(render);window.ready=true
