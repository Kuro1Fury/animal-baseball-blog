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
const loader=new T.GLTFLoader(),cache=new Map()
const species=['bear','octopus','red_panda','fox'],heights=[2.329,1.486,1.512,1.512]
const names=['棕熊 · 强打者','章鱼 · 投手','红熊猫 · 游击手','狐狸 · 对照模型']
const ball=$('#ball'),pointer=new T.Vector2(.62,.46)
let a=0,style=0,version=0,team=false,portrait=true,tracking=false,emotion=0,serial=0
let actors=[],last=0
function load(kind){
 const url='./models/s'+(style?1:3)+'_v'+(version===2?5:6)+'_'+species[kind]+'.glb'
 if(!cache.has(url))cache.set(url,loader.loadAsync(url))
 return cache.get(url)
}
function bind(mesh,kind,home){
 const archive=version===2
 const uniforms={look:{value:new T.Vector4()},lid:{value:0},octo:{value:kind===1},feelings:{value:new T.Vector3()},variant:{value:version},home:{value:home}}
 const m=mesh.material=mesh.material.clone()
 m.customProgramCacheKey=()=>archive?'v5':'v6'
 m.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms)
  shader.vertexShader='attribute vec2 uv1; varying vec2 surface;\n'+shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nsurface=uv1;')
  const paint=archive?'portrait(diffuseColor.rgb,surface,octo,look,lid)':`
    vec3 dye=diffuseColor.rgb;
    float key=smoothstep(.02,.14,dye.b-max(dye.r,dye.g));
    if(home) dye=mix(dye,vec3(.86,.039,.061)*min(1.,dye.b/.87),key);
    diffuseColor.rgb=portrait(dye,surface,octo,look,lid,feelings,variant);`
  shader.fragmentShader=`varying vec2 surface; uniform vec4 look; uniform float lid;
    uniform bool octo,home; uniform vec3 feelings; uniform float variant;
    ${archive?oldFace:face}
  `+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    ${archive?'diffuseColor.rgb='+paint+';':paint}`)
  if(!archive)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 sky=mix(vec3(.335,.315,.465),vec3(.575,.561,.665),smoothstep(-.82,.77,n.y));
    float wrap=smoothstep(-.25,1.,dot(n,normalize(vec3(-.58,.83,.51))));
    float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight=diffuseColor.rgb*(sky+vec3(.81,.75,.68)*wrap)+vec3(.021,.018,.032)*sqrt(diffuseColor.rgb)
      +vec3(.095,.068,.049)*grazing*grazing*grazing+.35*reflectedLight.directSpecular;
    #include <opaque_fragment>`)

 }
 return uniforms
}
function fit(angle=0){
 const h=heights[a],w=cam.aspect
 const d=team?Math.max(22,34/w):portrait?Math.max(1.07,1.13/w)*h*(a===1?1.36:1):Math.max(w<.8?2.9:2.38,(a===1?2.72:2.01)/w)*h
 controls.target.set(0,team?.83:h*(portrait?(a===1?.67:.77):.48),0)
 const tilt=team?.54:portrait?.02:.09
 cam.position.set(d*Math.sin(angle)*Math.cos(tilt),d*Math.sin(tilt),d*Math.cos(angle)*Math.cos(tilt)).add(controls.target)
 controls.minDistance=team?5:h*.65;controls.maxDistance=team?100:h*8;controls.update()
}
function resize(){
 const {clientWidth:w,clientHeight:h}=canvas
 r.setPixelRatio(Math.min(2,devicePixelRatio));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
 fit(team?0:undefined)
}
function buttons(){
 for(const [id,val] of [['styles',style],['animals',team?4:a],['versions',version],['emotions',emotion]]){
  Array.from($('#'+id).children).forEach((o,i)=>{o.classList.toggle('on',i===val);o.setAttribute('aria-pressed',String(i===val))})
 }
 $('#track').classList.toggle('on',tracking)
 $('#portrait').classList.toggle('on',portrait)
 $('#portrait').textContent=portrait?'全身视图':'面部特写'
 $('#portrait').disabled=team
 $('#finish').textContent=['A　极简豆眼','B　温润眼','05　旧版'][version]
 $('#stats').textContent=team?'双队训练 · 18 人':names[a]
 $('#hint').textContent=tracking?'拖动棒球 · 观察视线和转头':a===3&&!team?'仅作造型对照 · 拖动旋转':'拖动旋转 · 双指或滚轮缩放'
 ball.hidden=!tracking
 ball.style.left=(50+pointer.x*50)+'%';ball.style.top=(50-pointer.y*50)+'%'
}
async function show(keepCamera=false){
 const ticket=++serial
 $('#versions').setAttribute('aria-busy','true')
 const kinds=team?Array.from({length:18},(_,j)=>(j+Math.floor(j/3))%4):[a]
 const models=await Promise.all(kinds.map(load))
 if(ticket!==serial)return
 for(const actor of actors){
  actor.mixer.stopAllAction()
  actor.g.traverse(m=>{m.skeleton?.dispose();if(m.isMesh&&actor.uniforms)m.material.dispose()})
 }
 roster.clear();park.visible=team;pad.visible=!team
 actors=models.map((asset,j)=>{
  const kind=kinds[j],g=T.clone(asset.scene),mixer=new T.AnimationMixer(g)
  const actor={g,kind,mixer,head:g.getObjectByName('Head'),yaw:0,pitch:0,next:Math.random()*4+.5,double:false}
  if(team){g.position.set((j<9?-5:5)+(j%3-1)*2.42,.02,(Math.floor(j/3)%3-1)*3.06);g.rotation.y=j<9?.19:-.19}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;actor.uniforms=bind(o,kind,team?j<9:kind!==0)}})
  mixer.clipAction(asset.animations[0]).play();mixer.setTime(j*.317);roster.add(g)
  return actor
 })
 const l=team?13:2;Object.assign(sun.shadow.camera,{left:-l,right:l,top:l,bottom:-l});sun.shadow.camera.updateProjectionMatrix()
 $('#versions').setAttribute('aria-busy','false')
 buttons();if(!keepCamera)resize()
}
function choices(id,cb){$('#'+id).onclick=e=>{if(e.target.tagName==='BUTTON')cb([...e.currentTarget.children].indexOf(e.target))}}
choices('animals',i=>{team=i===4;if(!team)a=i;if(team)portrait=false;show()})
choices('styles',i=>{style=i;show(true)})
choices('versions',i=>{
 const reload=version===2||i===2||$('#versions').getAttribute('aria-busy')==='true'
 version=i
 if(reload){show(true);return}
 for(const o of actors)o.uniforms.variant.value=i
 buttons()
})
choices('emotions',i=>{emotion=i;buttons()})
$('#portrait').onclick=()=>{portrait=!portrait;buttons();fit(0)}
$('#track').onclick=()=>{tracking=!tracking;if(tracking){emotion=0;fit(0)}buttons()}
$('#reset').onclick=()=>{tracking=false;portrait=false;emotion=0;buttons();fit(team?0:undefined)}
function move(x,y){pointer.set(T.MathUtils.clamp(x,-.84,.84),T.MathUtils.clamp(y,-.65,.65));buttons()}
ball.onpointerdown=e=>ball.setPointerCapture(e.pointerId)
ball.onpointermove=e=>{
 if(!ball.hasPointerCapture(e.pointerId))return
 const box=canvas.getBoundingClientRect()
 move(2*(e.clientX-box.left)/box.width-1,1-2*(e.clientY-box.top)/box.height)
}
ball.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 move(pointer.x+.12*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),pointer.y+.12*((e.key==='ArrowUp')-(e.key==='ArrowDown')))
}
function render(t){
 const dt=Math.min(.08,(t-last)/1000),blend=1-Math.exp(-12*dt)
 last=t;controls.update()
 const ray=new T.Vector3(pointer.x,pointer.y,.2).unproject(cam).sub(cam.position).normalize()
 const target=cam.position.clone().addScaledVector(ray,cam.position.distanceTo(controls.target)*.72)
 for(const [j,o] of actors.entries()){
  o.mixer.update(dt*(team?1.78:1))
  if(team)o.g.rotation.y=(j<9?.19:-.19)+.12*Math.sin(t*.002+j)
  if(!o.uniforms)continue
  const local=o.g.worldToLocal(target.clone())
  local.y-=heights[o.kind]*(o.kind===1?.673:.773)
  const yaw=tracking?T.MathUtils.clamp(Math.atan2(local.x,local.z),-.65,.65):0
  const pitch=tracking?T.MathUtils.clamp(Math.atan2(local.y,Math.hypot(local.x,local.z)),-.38,.38):0
  o.yaw+=(yaw-o.yaw)*blend;o.pitch+=(pitch-o.pitch)*blend
  o.head.rotation.set(-o.pitch,o.yaw+(tracking?0:.08*Math.sin(t*.002+j)),0)
  o.next-=dt
  if(o.next<-.12){o.next=o.double?.075:2.5+Math.random()*2.3;o.double=!o.double&&Math.random()<.29}
  o.uniforms.lid.value=emotion===0?T.MathUtils.smoothstep(-o.next,0,.045)*(1-T.MathUtils.smoothstep(-o.next,.063,.12)):0
  const f=o.uniforms.feelings.value, mix=1-Math.exp(-29*dt)
  f.x+=(Number(emotion===2)-f.x)*mix;f.y+=(Number(emotion===3)-f.y)*mix;f.z+=(Number(emotion===4)-f.z)*mix
  const v=o.uniforms.look.value
  v.x+=(yaw*1.47-v.x)*blend;v.y+=(pitch*2.42-v.y)*blend;v.z+=(Number(emotion===1)-v.z)*blend;v.w=emotion
 }
 r.info.reset();r.render(scene,cam);requestAnimationFrame(render)
}
window.addEventListener('resize',resize)
const [face,oldFace]=await Promise.all(['face','v5'].map(name=>fetch('./'+name+'.glsl').then(r=>r.text())))
await show();requestAnimationFrame(render)
