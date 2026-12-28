(()=>{
const host=document.getElementById('primeShift')
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<style>
*{box-sizing:border-box}:host{display:block;text-align:left;margin:0;background:radial-gradient(ellipse at 65% 45%,#211c18,transparent 56%),#090909;color:#faf5ed;font:14px Arial;--gold:#dfc39b;user-select:none;-webkit-user-select:none}
.wrap{max-width:1250px;margin:auto;padding:0 5vw}header,footer{display:flex;justify-content:space-between;align-items:center;height:11svh;min-height:56px}header{border-bottom:1px solid #ffffff20}small,footer,button{font:10px Arial;letter-spacing:.21em;text-transform:uppercase;color:var(--gold)}b{font:22px Georgia;letter-spacing:.21em;text-align:center}b span{display:block;font:9px Arial;letter-spacing:.6em;margin:4px 0 0 6px}
section{display:grid;grid-template-columns:1fr 1fr;align-items:center;min-height:78svh}article{padding-left:4%;position:relative;z-index:1}h1{font:normal clamp(48px,6.5vw,92px)/.99 Georgia;letter-spacing:-.06em;margin:24px 0 36px}em{color:var(--gold)}h2{font:italic clamp(21px,2.1vw,32px) Georgia;margin:0;height:2.6em;max-width:95%}
figure{margin:0;justify-self:center;position:relative;width:min(100%,57svh,555px);aspect-ratio:428/554;overflow:hidden;touch-action:pan-y;cursor:crosshair;isolation:isolate;background:#100f0e;mask-image:linear-gradient(transparent,#000 6% 94%,transparent)}
.frame{position:absolute;inset:0;background-repeat:no-repeat;background-size:507.47664% auto;transform-origin:50% 47%;opacity:0}
#light{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;background:radial-gradient(ellipse 21% 16% at var(--x,35%) var(--y,39%),#ffdfb94a,transparent),linear-gradient(112deg,transparent calc(var(--beam,40%) - 12%),#ffebce1c var(--beam,40%),transparent calc(var(--beam,40%) + 12%))}
button{background:none;border:none;padding:0;cursor:pointer;touch-action:none;display:flex;align-items:center;gap:19px;min-height:44px;-webkit-touch-callout:none}button:focus-visible,figure:focus-visible{outline:2px solid var(--gold);outline-offset:4px}
svg{width:76px;transform:rotate(-90deg)}#progress{stroke:#ffe2b5;stroke-width:3;stroke-dasharray:100;stroke-dashoffset:100}
button:hover svg,button:active svg{filter:drop-shadow(0 0 9px #fed79e77)}
footer{border-top:1px solid #ffffff20;color:#b9b5af;font-size:9px;letter-spacing:.16em}#reset{font-size:10px;letter-spacing:.12em}
@media(max-width:740px),(orientation:portrait){
header,footer{height:8svh;min-height:45px}b{font-size:16px}b span{font-size:7px}section{display:flex;flex-direction:column-reverse;justify-content:center;gap:1svh;min-height:84svh}figure{width:min(89vw,38svh)}article{text-align:center;padding:0;width:100%}h1{font-size:clamp(26px,7.7vw,48px);margin:1.5svh auto}h1 br{display:none}h2{font-size:clamp(17px,4.6vw,24px);height:auto;max-width:100%;margin-bottom:1.5svh}button{margin:auto;gap:11px;font-size:9px}svg{width:58px}footer{font-size:8px;letter-spacing:.08em}#reset{margin:0}small{font-size:9px}}
@media(max-width:760px){
 section{min-height:calc(84svh - 65px - env(safe-area-inset-bottom,0px))}
 footer,#reset{font-size:clamp(10px,2.8vw,13px);letter-spacing:.05em;white-space:nowrap}
 footer span{display:none}footer:before{content:"Drag to move light"}
 #reset{min-height:44px}#hold{font-size:clamp(10px,2.9vw,13px);letter-spacing:.12em}
}
@media(max-width:760px) and (max-height:640px) and (orientation:portrait){figure{width:min(89vw,32svh)}#hold svg{width:48px}}
</style>
<div class="wrap"><header><b>RAVERO<span>LONDON</span></b><small>Prime &nbsp; / &nbsp; Ink</small></header>
<section><article><small id=step></small><h1>The<br> Confidence<br> <em>Shift.</em></h1><h2 aria-live=polite></h2>
<button id=hold><svg viewBox="0 0 80 80" aria-hidden=true><circle cx="40" cy="40" r="36" fill="#14110f" stroke="#a28a68"/><circle id=progress cx="40" cy="40" r="36" fill="none" pathLength="100"/><g fill="#f52332"><circle cx="40" cy="25" r="3"/><rect x="37" y="33" width="6" height="14" rx="3"/><circle cx="40" cy="55" r="3"/></g></svg><span>Hold to take your seat</span></button></article>
<figure tabindex=0 role=img aria-label="Prime Ink in the empty boardroom. Drag or use arrow keys to move the light."><div id=light></div></figure></section>
<footer><span>Move the light &nbsp; / &nbsp; Drag or hover</span><button id=reset>↺ Explore again</button></footer></div>
`

const $=s=>root.querySelector(s),stage=$('figure'),hold=$('#hold'),light=$('#light'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let model='Prime Ink',loaded=false
const frames=[3,438,872,1306,1741].map(x=>{let a=document.createElement('div');a.className='frame';a.style.backgroundPosition=x/1744*100+'% top';stage.insertBefore(a,light);return a})
const lines=['The seat is waiting.','Every milestone begins somewhere.','The Confidence Shift.','You take your place.','You belong here.']
const progress=$('#progress'),label=$('#hold span')
const opacity=[],scale=[]
let p=0,index=-1,active=false,raf,x=35,y=39
let pendingLight=0
function shine(a,b){
 if(pendingLight){cancelAnimationFrame(pendingLight);pendingLight=0}
 x=a;y=b;light.style.cssText='--x:'+a+'%;--y:'+b+'%;--beam:'+(a*.68+b*.32)+'%'}
function draw(t){
 p=t
 let f=Math.max(0,Math.min(4,t*4.8-.35)),j=Math.floor(f),v=f-j
 v=Math.max(0,Math.min(1,(v-.14)/.72));v=reduce.matches?Math.round(v):v*v*(3-2*v)
 const still=reduce.matches
 for(let i=0;i<frames.length;i++){
  const alpha=i===j?1:i===j+1?v:0
  const zoom=still?null:1+.065*Math.max(0,Math.min(1,f-i+.5))
  if(opacity[i]!==alpha){
   frames[i].style.opacity=alpha
   opacity[i]=alpha
  }
  if(scale[i]!==zoom){
   frames[i].style.transform=still?'none':'scale('+zoom+')'
   scale[i]=zoom
  }
 }
 let n=j+(v>=.5?1:0)
 if(n!==index){index=n;$('h2').textContent=lines[n];$('#step').textContent='0'+(n+1)+'   /   05     ·     '+model;stage.setAttribute('aria-label',lines[n]+' '+model+'. Drag or use arrow keys to move the light.')}
 progress.style.strokeDashoffset=100-100*p
 if(!reduce.matches)shine(35+32*Math.sin(t*2*Math.PI),39+24*t)
}
function start(){
 if(active)return
 cancelAnimationFrame(raf);active=true;draw(0)
 label.textContent='Keep holding'
 let begin=performance.now()
 function tick(now){draw(Math.min(1,(now-begin)/7200));if(p<1)raf=requestAnimationFrame(tick);else label.textContent='Release to explore'}
 raf=requestAnimationFrame(tick)
}
function release(){
 if(!active)return
 active=false;cancelAnimationFrame(raf)
 if(p===1){label.textContent='Hold to replay';return}
 label.textContent='Hold to take your seat'
 let from=p,begin=performance.now()
 function back(now){let t=Math.min(1,(now-begin)/650);draw(from*(1-t)*(1-t));if(t<1)raf=requestAnimationFrame(back)}
 if(reduce.matches)draw(0);else raf=requestAnimationFrame(back)
}
hold.onpointerdown=e=>{if(e.button||!e.isPrimary)return;hold.setPointerCapture(e.pointerId);start()}
hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=release
window.addEventListener('blur',release)
hold.oncontextmenu=e=>e.preventDefault()
hold.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)start()}}
hold.onkeyup=e=>{if([' ','Enter'].includes(e.key))release()}
hold.onblur=release
document.addEventListener('visibilitychange',()=>{if(document.hidden)release()})
$('#reset').onclick=()=>{active=false;cancelAnimationFrame(raf);draw(0);shine(35,39);label.textContent='Hold to take your seat'}
let pointerX,pointerY
function moveLight(){
 pendingLight=0
 if(active)return
 const r=stage.getBoundingClientRect()
 if(!r.width||!r.height)return
 shine(100*(pointerX-r.left)/r.width,100*(pointerY-r.top)/r.height)
}
stage.onpointermove=stage.onpointerdown=e=>{if(active||e.pointerType==="touch"&&!e.isPrimary)return;pointerX=e.clientX;pointerY=e.clientY
 if(!pendingLight)pendingLight=requestAnimationFrame(moveLight)
}
stage.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();let clamp=v=>Math.max(0,Math.min(100,v));shine(clamp(x+(e.key==='ArrowLeft'?-5:e.key==='ArrowRight'?5:0)),clamp(y+(e.key==='ArrowUp'?-5:e.key==='ArrowDown'?5:0)))}
function syncFinish(){
 const finish=host.dataset.finish
 const colour=finish==='prime-thames'?'Thames':finish==='prime-portland'?'Portland':'Ink'
 model='Prime '+colour
 host.setAttribute('aria-label','The Confidence Shift — '+model)
 $('header small').textContent='Prime   /   '+colour
 index=-1
 $('#reset').onclick()
 if(loaded)loadFrames()
}
function loadFrames(){
 const sheet=model==='Prime Ink'?'prime-shift.webp':'shift-'+model.slice(6).toLowerCase()+'.webp'
 frames.forEach(frame=>frame.style.backgroundImage='url('+sheet+')')
}
new MutationObserver(syncFinish).observe(host,{attributes:true,attributeFilter:['data-finish']})
syncFinish()
const preload=new IntersectionObserver(entries=>{
 if(!entries.some(entry=>entry.isIntersecting))return
 loaded=true
 loadFrames()
 preload.disconnect()
},{rootMargin:'1000px'})
preload.observe(host)
new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting&&active)release()
}).observe(host)
})()
