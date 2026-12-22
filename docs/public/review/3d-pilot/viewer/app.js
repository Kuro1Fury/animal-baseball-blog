import * as T from './vendor/three.js'
const q=new URLSearchParams(location.search), $=s=>document.getElementById(s)
const styles={R:'rc2_baseline',A:'style_A_plush',B:'style_B_diorama_gloss',C:'style_C_felt_clay',D:'style_D_sports_figure'}
const state={ruler:q.get('ruler')==='1',style:styles[q.get('style')]?q.get('style'):'A',subject:q.get('subject')||'all',cam:q.get('cam')||'hero',wire:q.get('wire')==='1',spin:q.get('spin')==='1',pose:q.get("pose")==="1",base:q.get('base')!=='0'}
if(q.has('clean'))document.body.className='clean'
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.NeutralToneMapping
renderer.toneMappingExposure=1.04
const scene=new T.Scene(), camera=new T.PerspectiveCamera(30,1,.025,100)
const controls=new T.OrbitControls(camera,renderer.domElement)
controls.enableDamping=true
controls.minDistance=.55
controls.maxDistance=38
controls.autoRotateSpeed=1.36
const pm=new T.PMREMGenerator(renderer)
scene.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture
scene.environmentIntensity=.47
const key=new T.DirectionalLight(0xfff2de,1.67), rim=new T.DirectionalLight(0xffedc6,2.1)
key.position.set(-4,7,5)
key.castShadow=true
Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22})
key.shadow.mapSize.set(2048,2048)
key.shadow.normalBias=.013
key.shadow.bias=-.00025
rim.position.set(3,5,-4)
scene.add(key,rim,new T.HemisphereLight(0xfff6ec,0xf4c7ab,.49))
const floor=new T.Mesh(new T.PlaneGeometry(100,100),new T.ShadowMaterial({opacity:.18,color:0x143738}))
floor.rotation.x=-Math.PI/2
floor.receiveShadow=true
scene.add(floor)
function fur(mesh){
 const m=new T.MeshStandardMaterial({color:mesh.material.color,roughness:1})
 const shells=new T.InstancedMesh(mesh.geometry,m,12)
 for(let i=0;i<12;i++) shells.setMatrixAt(i,new T.Matrix4())
 m.onBeforeCompile=s=>{
 s.vertexShader='varying float coat; varying vec2 hairs;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 coat=(float(gl_InstanceID)+1.)/12.;
 hairs=(position.xy+position.z*vec2(.54,.87))*370.;
 vec3 transformed=position+normal*coat* ${mesh.material.name.endsWith('fff0cd')?'.005':'.009'};
 transformed.y-=.0015*coat*coat;
 transformed.x+=.001*coat*sin(position.y*32.);
 `)
 s.fragmentShader='varying float coat; varying vec2 hairs;\n'+s.fragmentShader.replace('#include <color_fragment>',`
 vec2 g=floor(hairs);
 vec3 p=fract(g.xyx*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yzx+33.33);
 float rnd=fract((p.x+p.y)*p.z);
 if(rnd<.14+coat*.8 || length(fract(hairs)-.5)>.64-.32*coat)discard;
 diffuseColor.rgb*=.67+.54*coat+.125*rnd;
 `).replace('#include <opaque_fragment>',`
 outgoingLight+=vec3(1.,.61,.22)*.37*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*coat;
 #include <opaque_fragment>`)
 }
 mesh.add(shells)
}
const loader=new T.GLTFLoader(),cache=new Map()
function asset(name){
 if(!cache.has(name))cache.set(name,loader.loadAsync('../models/'+name+'.glb').then(({scene:g})=>{
 const meshes=[]
 g.traverse(o=>{if(o.isMesh)meshes.push(o)})
 for(const o of meshes){
 o.castShadow=o.receiveShadow=true
 const m=o.material
 if(name.startsWith('style_A')){
 if(m.name.startsWith('fur'))fur(o)
 if(m.name.startsWith('jelly'))m.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 outgoingLight+=vec3(.52,.116,.044)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.)+vec3(.068,.011,.004);
 #include <opaque_fragment>`)
 }
 if(name.startsWith('rc2'))m.flatShading=true
 if(name==='stadium_pedestal'&&!m.isMeshPhysicalMaterial){
 const mat=new T.MeshPhysicalMaterial()
 T.MeshStandardMaterial.prototype.copy.call(mat,m)
 o.material=mat
 }
 }
 return g
 }))
 return cache.get(name)
}
const stamp=document.createElement('canvas')
stamp.width=stamp.height=128
const ctx=stamp.getContext('2d'),fade=ctx.createRadialGradient(64,64,0,64,64,64)
fade.addColorStop(0,'rgba(26,14,9,.68)')
fade.addColorStop(.55,'rgba(26,14,9,.25)')
fade.addColorStop(1,'rgba(26,14,9,0)')
ctx.fillStyle=fade
ctx.fillRect(0,0,128,128)
const shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(stamp),transparent:true,depthWrite:false})
const contacts=new T.Group()
scene.add(contacts)
const group=new T.Group()
scene.add(group)
let generation=0,metrics=''
function show(){
 const materials=new Set()
 let vertices=0,triangles=0
 group.traverse(o=>{
 if(!o.isMesh)return
 o.material.wireframe=state.wire
 if(o.isInstancedMesh)o.visible=!state.wire
 if(!o.visible)return
 materials.add(o.material)
 const n=o.isInstancedMesh?o.count:1
 vertices+=n*o.geometry.attributes.position.count
 triangles+=n*o.geometry.index.count/3
 })
 metrics='△ '+triangles.toLocaleString()+' 面　'+vertices.toLocaleString()+' 顶点<br>'+materials.size+' 材质'
 controls.autoRotate=state.spin
 for(const b of document.querySelectorAll('button'))b.classList.toggle('on',String(state[b.dataset.key])===b.dataset.val)
}
function frame(){
 const all=state.subject==='all',game=state.cam==='game',sport=state.style==='D'
 const y=+(q.get('y')??(game?.72:all?1.15:state.subject==='bear'?1.15:.74))
 const a=+(q.get('angle')??(game?-.52:0)),e=+(q.get('el')??(game?.45:all?.106:.085))
 const d=+(q.get('d')??(game?Math.max(11,9/camera.aspect):all?Math.max(6.5,13.24/camera.aspect):Math.max(state.subject==='bear'?5.85:3.98,(state.subject==='bear'?5.4:4.36)/camera.aspect)))
 controls.target.set(+(q.get('x')||0),y,0)
 camera.position.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(d).add(controls.target)
 controls.update()
}
function resize(){
 renderer.setPixelRatio(q.has("clean")?2:Math.min(devicePixelRatio,2))
 renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
 frame()
}
addEventListener('resize',resize)
resize()
async function load(){
 const id=++generation
 window.ready=false
 $('loading').hidden=false
 const all=state.subject==='all',names=all?['bear','octopus','red_panda']:[state.subject]
 const models=await Promise.all(names.map(n=>asset(styles[state.style]+'_'+n)))
 const field=state.base?await asset('stadium_pedestal'):null
 if(id!==generation)return
 group.clear()
 contacts.clear()
 key.intensity=state.style==='D'?2.08:1.67
 key.position.x=state.style==='D'?-6:-4
 floor.position.y=field?-.21:0
 if(field){
 field.traverse(o=>{if(o.isMesh){o.material.clearcoat=state.style==='B'?.55:0;o.material.clearcoatRoughness=.18;o.material.needsUpdate=true}})
 group.add(field)
 }
 models.forEach((o,i)=>{
 o.position.set(all?(i-1)*2.035:0,field?.003:0,all&&i!==0?.42:0)
 o.rotation.y=all?(1-i)*.10:0
 group.add(o)
 const patch=new T.Mesh(new T.PlaneGeometry(names[i]==='octopus'?2.74:2.36,1.75),shade)
 patch.position.copy(o.position)
 patch.position.y=field?.011:.002
 patch.rotation.x=-Math.PI/2
 contacts.add(patch)
 o.userData.shadow=patch;o.userData.species=names[i]
 })
 show()
 frame()
 $('loading').hidden=true
 renderer.render(scene,camera)
 window.ready=true
}
function buttons(id,opts){
 for(const [value,label] of Object.entries(opts)){
 const b=document.createElement('button'),toggle=typeof state[value]==='boolean',k=toggle?value:id
 b.textContent=label
 b.dataset.key=k
 b.dataset.val=toggle?'true':value
 b.onclick=()=>{
 state[k]=toggle?!state[k]:value
 for(const [key,v] of Object.entries(state))q.set(key,typeof v==='boolean'?+v:v)
 history.replaceState(null,'','?'+q)
 if(['style','subject','base'].includes(k))load()
 else{show();if(k==='cam')frame()}
 }
 $(id).append(b)
 }
}
buttons('style',{R:'RC2 真实比例',A:'A 微绒',B:'B 烤漆手办',C:'C 毡陶',D:'D 竞技'})
buttons('subject',{all:'三只同台',bear:'棕熊',octopus:'章鱼',red_panda:'红熊猫',base:'球场',pose:'摆拍'})
buttons('cam',{hero:'英雄近景',game:'比赛远景',spin:'360° 转台',wire:'线框',ruler:'显示比例标尺线'})
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),pointer=new T.Vector2(),delta=new T.Vector3()
let drag=null
function pick(e){
 pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)
 ray.setFromCamera(pointer,camera)
 return ray.ray.intersectPlane(plane,new T.Vector3())
}
const canvas=renderer.domElement
canvas.addEventListener('pointerdown',e=>{
 if(!state.pose||drag)return
 const pos=pick(e)
 const hit=ray.intersectObjects(group.children.filter(o=>o.userData.shadow),true)[0]
 if(!hit||!pos)return
 drag=hit.object
 while(drag.parent!==group)drag=drag.parent
 delta.copy(drag.position).sub(pos)
 controls.enabled=false
 canvas.setPointerCapture(e.pointerId)
},true)
canvas.addEventListener('pointermove',e=>{
 if(!drag)return
 const pos=pick(e)
 if(!pos)return
 pos.add(delta)
 const r=Math.max(1,Math.hypot(pos.x/3.29,pos.z/1.48))
 for(const o of [drag,drag.userData.shadow]){o.position.x=pos.x/r;o.position.z=pos.z/r}
})
for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>{drag=null;controls.enabled=true})
let start=performance.now(),frames=0
function tick(now){
 controls.update()
 drawScale()
 renderer.render(scene,camera)
 frames++
 if(now-start>=500){
 $('hud').innerHTML=metrics+'　'+renderer.info.render.calls+' Calls　'+Math.round(frames*1000/(now-start))+' FPS'
 start=now;frames=0
 }
 requestAnimationFrame(tick)
}
load()
requestAnimationFrame(tick)

const levels={bear:[2.1982,1.356,.648,0],octopus:[1.36181,.528,.479,0],red_panda:[1.4281,.8888,.485,0]}
const marks=Array.from({length:12},()=>document.body.appendChild(document.createElement('div')))
function drawScale(){
 let j=0
 if(state.ruler){
 camera.updateMatrixWorld()
 for(const o of group.children){
 const a=o.userData.species
 if(!a)continue
 const w=state.subject==='all'?Math.min(innerWidth*.295,innerHeight*.493):Math.min(innerWidth*.89,innerHeight*1.04)
 levels[a].forEach((y,i)=>{
 const p=new T.Vector3(0,y,0).add(o.position).project(camera)
 const m=marks[j++]
 m.style.cssText='position:fixed;pointer-events:none;font:600 clamp(8px,1.13vw,18px) system-ui;color:#13383d;border-top:1px dashed #13383da3;text-shadow:0 0 3px white,0 0 4px white;left:'+((p.x+1)*innerWidth/2-w/2)+'px;top:'+((1-p.y)*innerHeight/2)+'px;width:'+w+'px'
 if(i===1){m.style.lineHeight="0";m.style.textAlign="right"}  m.textContent=['颅顶','下巴','腰线','脚底'][i]+(w>240?' '+y.toFixed(3):'')
 })
 }
 }
 for(;j<12;j++)marks[j].style.display='none'
}
