import * as T from './vendor/three.js'
const $=s=>document.querySelector(s), canvas=$('canvas'),q=new URLSearchParams(location.search)
const styles=['rc2','s1','s2','s3','s4'],animals=['bear','octopus','red_panda'],labels=['棕熊','章鱼','红熊猫']
const titles=['球场原版','丝绒布偶','手捏软陶','手绘柔面','盲盒搪胶'],notes=['原始分面与球场轮廓','柔绒缘光 · 起伏织纹 · 暗缝线','微粒表面 · 暖色轮廓 · 厚翻边','暖阳冷影 · 手绘笔触 · 分段轮廓','磨砂表面 · 抛光鼻尖 · 弹性曲线']
let style=Math.max(0,styles.indexOf(q.get('style')||'s1')),animal=Math.max(0,animals.indexOf(q.get('animal'))),current,ticket=0
const clean=q.has('clean')
if(clean)document.body.className='clean'
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:clean})
const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.025,60)
const orbit=new T.OrbitControls(camera,canvas)
orbit.enablePan=false
orbit.autoRotateSpeed=1.35
renderer.toneMapping=T.NeutralToneMapping
renderer.toneMappingExposure=1.08
const sun=new T.DirectionalLight(0xfff0df,2.08),edge=new T.DirectionalLight(0xffedd2,2.7),sky=new T.HemisphereLight(0xfffaff,0xffdec9,1.56)
sun.position.set(-4,6,5);edge.position.set(4,4,-5)
scene.add(sun,edge,sky)
const loader=new T.GLTFLoader(),cache=new Map()
function load(s,a){
 const key=styles[s]+'_'+animals[a]
 if(!cache.has(key))cache.set(key,loader.loadAsync('../models/'+key+'.glb').then(({scene:g})=>{
 let tris=0,mats=new Set()
 g.traverse(o=>{
 if(!o.isMesh)return
 const m=o.material
 tris+=o.geometry.index.count/3;mats.add(m)
 if(m.transparent||m.alphaTest||m.side!==0)throw Error('Opaque check failed')
 if(s===1||s===2){
 m.customProgramCacheKey=()=>styles[s]
 m.onBeforeCompile=shader=>shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight+=vec3(1.,.73,.48)*grazing*grazing*${s===1?'.43':'.125'};
 #include <opaque_fragment>`)
 }
 })
 g.userData={tris,mats:mats.size}
 return g
 }))
 return cache.get(key)
}
const draw=()=>renderer.render(scene,camera)
orbit.addEventListener('change',draw)
function frame(angle=[-.24,.33,-.43][animal],el=.13,zoom=1){
 const H=[2.328979,1.485874,1.511834][animal],r=camera.aspect
 const d=H*Math.max(2.52,[2.22,2.86,2.62][animal]/r)/zoom
 $("main").style.setProperty("--foot",(46-100*H/d)+"%")
 orbit.minDistance=.67*H;orbit.maxDistance=8*H
 orbit.target.set(0,H*(r<1?.48:.487),0)
 camera.position.copy(orbit.target).add(new T.Vector3(Math.sin(angle)*Math.cos(el),Math.sin(el),Math.cos(angle)*Math.cos(el)).multiplyScalar(d))
 orbit.update();draw()
}
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 renderer.setPixelRatio(clean?1:Math.min(devicePixelRatio,2))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();frame()
}
async function show(s,a){
 let id=++ticket;style=s;animal=a;window.ready=false
 document.querySelectorAll('#styles button').forEach((b,i)=>b.setAttribute('aria-pressed',s===i))
 document.querySelectorAll('#animals button').forEach((b,i)=>b.setAttribute('aria-pressed',a===i))
 const g=await load(s,a)
 if(id!==ticket)return
 if(current)scene.remove(current)
 current=g;scene.add(g);frame()
 $('#num').textContent=styles[s].toUpperCase()+'   /   '+labels[a]
 $('h1').textContent=titles[s];$('#desc').textContent=notes[s]
 $('#stats').textContent=g.userData.tris.toLocaleString('en-US')+' 三角面　'+g.userData.mats+' 材质　'+renderer.info.render.calls+' 次绘制'
 $('#badge').textContent=s?'0 毛壳 · 4K 稳 60 帧目标':'0 毛壳 · RC2 基准'
 window.ready=styles[s]+'_'+animals[a]
 return {...g.userData,...renderer.info.render}
}
function select(s,a){show(s,a).catch(e=>{$('h1').textContent='加载失败，请刷新';console.error(e)})}
function tabs(id,names,handler){names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>handler(i);$(id).append(b)})}
tabs('#animals',labels,i=>select(style,i));tabs('#styles',['RC2','S1 丝绒','S2 软陶','S3 手绘','S4 搪胶'],i=>select(i,animal))
$('#reset').onclick=()=>frame()
$('#spin').onclick=()=>{orbit.autoRotate=!orbit.autoRotate;$('#spin').textContent=orbit.autoRotate?'暂停旋转':'自动旋转';renderer.setAnimationLoop(orbit.autoRotate?()=>orbit.update():null)}
window.addEventListener('resize',resize)
resize()
if(clean)Object.assign(window,{show,frame,draw,scene,camera,renderer,load})
select(style,animal)
