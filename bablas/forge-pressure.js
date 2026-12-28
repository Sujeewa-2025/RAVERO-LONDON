(()=>{
const host=document.querySelector('#forgePressure')
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<style>
*{box-sizing:border-box}:host{margin:0;background:#050607;color:#fcfbf8;font:16px Arial,sans-serif}label,#caption{font:600 11px Arial;letter-spacing:.21em;color:#ccc;text-transform:uppercase}header div{color:#aaa}.experience{margin:auto;width:min(90%,1390px);display:grid;grid-template-columns:46% 54%;align-items:center;min-height:calc(100svh - 78px)}section{padding-left:6%}h2{font:normal clamp(54px,6.7vw,110px)/.98 Georgia;letter-spacing:-.055em;margin:25px 0}p{font:italic clamp(19px,1.8vw,29px) Georgia;color:#ccc;margin:0 0 36px}button{color:inherit;background:none;border:0;cursor:pointer;padding:0}button:focus-visible,figure:focus-visible{outline:2px solid #fff;outline-offset:4px}.actions{display:flex;align-items:center;gap:22px}#hold{width:92px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;transition:transform .2s}#hold:active{transform:scale(.94)}#hold svg{display:block;pointer-events:none}#hold:hover{filter:brightness(1.35)}#caption{display:block;color:white;margin-bottom:10px}#skip{font-size:14px;color:#bbb;padding:7px 0;border-bottom:1px solid #555}#skip:hover{color:white}
figure{margin:0;position:relative;justify-self:center;height:min(84svh,60vw,940px);aspect-ratio:.84;isolation:isolate;background:radial-gradient(ellipse,#23262b,transparent 68%);user-select:none;-webkit-user-select:none}figure svg{mix-blend-mode:screen;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mask-image:linear-gradient(transparent,black 5% 94%,transparent)}figure:after{left:0;content:'';position:absolute;bottom:0;height:10%;width:100%;background:radial-gradient(ellipse closest-side,#0008,#888e981c,transparent)}.ray{position:absolute;top:4%;height:91%;width:1px;background:white;box-shadow:0 0 6px 1px #d9ebff,0 0 24px 6px #b9d3f66b;mask-image:linear-gradient(transparent,black 35% 68%,transparent);opacity:0}.ray:before{content:'';position:absolute;right:0;width:10vw;height:100%;background:linear-gradient(90deg,transparent,#bfdbff24)}#left{scale:-1 1}.lit{cursor:crosshair;touch-action:none}#spot{position:absolute;width:36px;height:36px;border:1px solid #fff9;border-radius:50%;translate:-50% -50%;display:none;place-items:center;pointer-events:none}.lit:hover #spot{display:grid}#shine{filter:brightness(2.1);mix-blend-mode:screen}#edge{filter:brightness(1.6)}#dot{filter:drop-shadow(0 0 4px #ff141462)}
@media(max-width:760px){header{height:58px}strong{font-size:18px}strong small{font-size:8px}header div{font-size:9px}.experience,section{display:flex;flex-direction:column;justify-content:center;padding:0;text-align:center}.experience{min-height:calc(100svh - 58px);padding:15px 0}section{display:contents}figure{height:min(54svh,94vw);order:2}label{font-size:10px}h2{font-size:clamp(30px,8vw,54px);margin:12px 0;order:1}h2 br{display:none}p{font-size:17px;margin:0 0 14px;order:3}.actions{order:4;text-align:left}#hold{width:76px}.lit{touch-action:none}.lit:hover #spot{display:none}}

.stock{position:absolute;inset:0;margin:auto;height:100%;aspect-ratio:1/2;background-image:var(--stock,none);background-size:300% 100%;mix-blend-mode:screen;opacity:0}
#rough{background-position:0 center;opacity:1}
#pressed{background-position:50% center}
#blank{background-position:100% center}
.ray{top:0;height:100%;mask-image:linear-gradient(transparent,#000 23% 77%,transparent);pointer-events:none}
.horizontal{left:0;top:auto;width:100%;height:1px;mask-image:linear-gradient(90deg,transparent,#000 23% 77%,transparent)}
.horizontal:before{width:100%;height:8%;top:0;box-shadow:0 0 26px 5px #b9d3f633}
#flare{position:absolute;inset:0;background:radial-gradient(ellipse closest-side,#fff9,transparent);opacity:0;pointer-events:none}
#hold{-webkit-tap-highlight-color:transparent;touch-action:none}figure svg{opacity:0}
.stock{mask-image:linear-gradient(90deg,transparent,black 6% 94%,transparent),linear-gradient(transparent,black 5% 94%,transparent);mask-composite:intersect}figure{background:radial-gradient(ellipse,#111316,transparent 70%)} figure svg,#rough{will-change:transform,opacity}figure svg{transform-origin:50% 50%}#base,#shine{transition:opacity .35s ease} @media(prefers-reduced-motion:reduce){#base,#shine{transition:none}}
#meter{height:3px;width:100%;background:#343438;margin:12px 0 4px;overflow:hidden;border-radius:3px}
#meter span{display:block;height:100%;background:#ff233e;transform-origin:left;transform:scaleX(0)}
#hold+div{width:min(185px,52vw)}
#caption{letter-spacing:.16em}

.experience{width:100%;max-width:1390px;margin:auto;min-height:94svh}
@media(max-width:760px){.experience{min-height:90svh}figure{height:min(54svh,94vw)}}
</style><div class="experience"><section><label>Forge Obsidian</label><h2>Shaped by <br>Pressure.</h2><p>Everything begins unshaped.</p>
<div class="actions"><button id="hold" aria-label="Press and hold for 3.6 seconds"><svg viewBox="0 0 100 100"><defs><path id="caseShape" pathLength="100" d="M50 5 Q73 5 81 10 L94 28 Q96 31 94 37 Q91 50 94 63 Q96 69 94 72 L81 90 Q75 95 50 95 Q25 95 19 90 L6 72 Q4 69 6 63 Q9 50 6 37 Q4 31 6 28 L19 10 Q27 5 50 5Z"/></defs><use href="#caseShape" fill="#101114" stroke="#aaa"/><use id="progress" href="#caseShape" fill="none" stroke="#ff233e" stroke-width="2.5" stroke-dasharray="0 100"/><g fill="#ff233e"><circle cx="29" cy="50" r="4"/><rect x="39" y="46" width="22" height="8" rx="3"/><circle cx="71" cy="50" r="4"/></g></svg></button><div><span id="caption">Press and hold</span><div id="meter" role="progressbar" aria-label="Shaping progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><button id="skip">Reveal instantly</button></div></div></section>
<figure aria-label="Forge Obsidian. After reveal, move the pointer or use arrow keys to direct the light.">
<div class="stock" id="rough"></div><div class="stock" id="pressed"></div><div class="stock" id="blank"></div><svg viewBox="0 0 532 887"><defs><clipPath id="tile"><rect width="532" height="887"/></clipPath><g id="art" clip-path="url(#tile)"><image data-art="forge-assets/frontal.webp" x="-1169" width="1774" height="887"/><text x="262" y="485" fill="#fafafa" font-family="Arial" text-anchor="middle" font-size="10.5" font-weight="600" letter-spacing="2.205">FORGE</text></g>
<linearGradient id="rim"><stop stop-color="black"/><stop offset=".09" stop-color="white"/><stop offset=".22" stop-color="black"/><stop offset=".78" stop-color="black"/><stop offset=".91" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id="edges"><rect width="532" height="887" fill="url(#rim)"/></mask>
<radialGradient id="pool"><stop stop-color="white"/><stop offset=".55" stop-color="#555"/><stop offset="1" stop-color="black"/></radialGradient><mask id="light" maskUnits="userSpaceOnUse" x="0" y="0" width="532" height="887"><ellipse id="lens" rx="118" ry="260" fill="url(#pool)"/></mask><clipPath id="signal"><rect x="228" y="255" width="66" height="18" rx="9"/></clipPath></defs>
<use href="#art" id="base"/><use href="#art" id="edge" mask="url(#edges)"/><use href="#art" id="shine" mask="url(#light)"/><use href="#art" id="dot" clip-path="url(#signal)"/></svg><div class="ray" id="left"></div><div class="ray" id="right"></div><div class="ray horizontal" id="top"></div><div class="ray horizontal" id="bottom"></div><div id="flare"></div><div id="spot">✧</div></figure></div>
`
// All four lighting layers reference the same artwork as the front gallery.
const finishes={
 obsidian:{left:1169,centre:262},
 steel:{left:625,centre:259},
 ember:{left:84,centre:260}
}
function syncFinish(){
 const key=host.dataset.finish
 const finish=finishes[key]
 if(!finish)return
 const name=data.find(model=>model.img===key).name
 root.querySelector('label').textContent=name
 root.querySelector('figure').setAttribute('aria-label',name+'. After reveal, move the pointer or use arrow keys to direct the light.')
 root.querySelector('#art image').setAttribute('x',-finish.left)
 const mark=root.querySelector('#art text')
 mark.setAttribute('x',finish.centre)
 mark.setAttribute('fill',key==='steel'?'#151515':'#fafafa')
}
new MutationObserver(syncFinish).observe(host,{attributes:true,attributeFilter:['data-finish']})
syncFinish()
function prepare(){
 host.style.setProperty('--stock','url(forge-assets/steel-stages.webp)')
 const image=root.querySelector('image')
 image.setAttribute('href',image.dataset.art)
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)&&host.getClientRects().length){
   prepare()
   observer.disconnect()
  }
 },{rootMargin:'1400px 0px'})
 observer.observe(host)
}else prepare()

// The pressure controls and SVG layers remain mounted across all finishes.
const nodes=new Map()
function $(s){
 if(!nodes.has(s))nodes.set(s,root.querySelector(s))
 return nodes.get(s)
}
const btn=$('#hold'),fig=$('figure'),skip=$('#skip'),cap=$('#caption'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let t=0,down=false,done=false,last=0,frame,x=.64,y=.42,tx=x,ty=y,explore=false

function ease(a,b){
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return u*u*(3-2*u)
}

const billet=$('#rough'),watch=$('figure svg')

const ingot=$('#pressed'),shell=$('#blank')
let held=false
function progress(value){
 $('#meter span').style.transform='scaleX('+value+')'
 const percent=Math.floor(value*100)
 if(percent!==progress.percent){
  progress.percent=percent
  $('#meter').setAttribute('aria-valuenow',percent)
 }
 $('#progress').setAttribute('stroke-dasharray',value*100+' 100')
}
function draw(){
 const reduced=motion.matches
 const press=ease(.04,.31),shape=ease(.24,.49),finish=ease(.69,.985)
 const u=.38*ease(0,.45)+.28*t+.34*ease(.65,1)
 const scale=reduced?1:.91+.075*ease(.1,.77)
 billet.style.transform='scale('+(.84-.035*press)+','+(.84+.055*press)+')'
 billet.style.opacity=1-press
 ingot.style.opacity=press*(1-shape)
 ingot.style.transform='scale('+(scale+.06*shape)+','+scale+')'
 shell.style.transform='scale('+scale+')'
 shell.style.opacity=shape*(1-finish)
 shell.style.filter='brightness('+(1+.21*Math.sin(Math.PI*ease(.4,.84)))+')'
 watch.style.opacity=finish
 watch.style.transform='scale('+(reduced?1:.985+.015*finish)+')'
 $('#base').style.opacity=explore?.83:1
 $('#edge').style.opacity=reduced?0:.34*Math.sin(Math.PI*u)
 $('#shine').style.opacity=explore?.65:0
 $('#dot').style.opacity=ease(.94,1)
 progress(held?t:0)
 const intensity=reduced?0:Math.sin(Math.PI*u)
 for(const side of ['left','right','top','bottom']){
   const line=$('#'+side)
   line.style[side]=(3+47*u)+'%'
   line.style.opacity=intensity*.86
 }
 $('#flare').style.opacity=.05*intensity
 const message=done?(held?'Complete':'Hold to replay'):'Press and hold'
 if(cap.textContent!==message)cap.textContent=message
}
function tick(now){
 const dt=Math.max(0,now-last);last=now
 t=Math.min(1,Math.max(0,t+dt/(down?3600:-620)))
 if(t===1&&down)return reveal()
 draw();if(t>0||down)frame=requestAnimationFrame(tick)
}
function begin(){
 if(held)return
 reset()
 held=true
 run(true)
}
function release(){
 if(!held)return
 held=false
 run(false)
 progress(0)
 if(done)cap.textContent='Hold to replay'
}
function run(v){if(done||down===v)return;if(!v&&t+(performance.now()-last)/3600>=1)return reveal();down=v;last=performance.now();cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}
function reveal(){
 if(done)return;
 cancelAnimationFrame(frame);down=false;done=true;t=1;fig.classList.add('lit');fig.tabIndex=0
 $('h2').innerHTML='Pressure <br>Shapes You.';$('p').textContent='Move the light. Discover the details.'
 skip.textContent='Reset to steel';btn.setAttribute('aria-label','Press and hold to replay');draw();light()
}
function reset(){
 x=tx=.64;y=ty=.42;
 cancelAnimationFrame(frame);done=explore=down=false;t=0;fig.classList.remove('lit');fig.removeAttribute('tabindex')
 $('h2').innerHTML='Shaped by <br>Pressure.';$('p').textContent='Everything begins unshaped.'
 skip.textContent='Reveal instantly';btn.setAttribute('aria-label','Press and hold for 3.6 seconds');draw()
}
skip.onclick=()=>done?reset():reveal()
btn.onpointerdown=e=>{if(e.button||!e.isPrimary)return;btn.setPointerCapture(e.pointerId);begin()}
btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=release
btn.oncontextmenu=e=>e.preventDefault()
btn.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)begin()}}
btn.onkeyup=e=>{if([' ','Enter'].includes(e.key))release()}
window.addEventListener('blur',release)
btn.onblur=release
function light(){
 const speed=motion.matches?1:.19
 x+=(tx-x)*speed;y+=(ty-y)*speed
 const w=fig.clientWidth/fig.clientHeight*887
 $('#lens').setAttribute('transform','translate('+(266+(x-.5)*w)+' '+y*887+') rotate(26)')
 $('#spot').style.left=x*100+'%';$('#spot').style.top=y*100+'%'
 if(Math.abs(tx-x)+Math.abs(ty-y)>.0004)frame=requestAnimationFrame(light)
}
function aim(a,b){if(!done)return;tx=Math.max(0,Math.min(1,a));ty=Math.max(0,Math.min(1,b));if(!explore){explore=true;draw()}cancelAnimationFrame(frame);light()}
fig.onpointermove=fig.onpointerdown=e=>{if(!done)return;const r=fig.getBoundingClientRect();aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}
fig.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();aim(tx+(e.key==='ArrowRight'?.06:e.key==='ArrowLeft'?-.06:0),ty+(e.key==='ArrowDown'?.06:e.key==='ArrowUp'?-.06:0))}}
draw()

})()
