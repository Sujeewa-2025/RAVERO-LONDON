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

;
(()=>{
 const host=document.querySelector('#auraTimer')
 const shadow=host.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>
*{box-sizing:border-box}:host{background:#080808;color:#faf8f4;font:16px Arial,sans-serif;text-align:center}.wrap{max-width:1500px;margin:auto;padding:42px 3%}small,b{font:600 11px Arial;letter-spacing:.22em;text-transform:uppercase}small{color:#bbb}i{color:#ec293a;font: bold 18px Arial;letter-spacing:2px;margin-right:12px}h2{font:normal clamp(38px,5vw,78px)/1 Georgia;letter-spacing:-.055em;margin:17px 0}p{color:#bbb;line-height:1.5;margin:0 0 30px}section{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}article{background:#000;border:1px solid #222;padding:20px 0 26px;overflow:hidden}header{display:flex;justify-content:space-between;padding:0 6%;align-items:center}b{color:#ffa056}.clock{font:18px monospace;letter-spacing:.08em}article > svg{width:100%;display:block;mask-image:linear-gradient(transparent,black 13%,black 86%,transparent);margin:6px 0 14px}button{cursor:pointer;color:white;background:#111;border:1px solid #575757;padding:12px 26px;font:14px Arial;border-radius:2px}button:enabled:hover,button:focus-visible{border-color:#ff862a}h3{font:normal 42px Georgia;letter-spacing:-.04em;margin:0 0 6px}article p{margin:0 0 18px;font-size:15px}g[role]{cursor:pointer}g[role]:focus circle,g[role]:hover circle{stroke:white}footer{margin:23px 0 0;color:#aaa;font-size:14px} @media(max-width:800px){section{grid-template-columns:1fr}article{max-width:470px;width:100%;margin:auto}}

.wrap{max-width:1190px;padding:2vh 3%}section{display:block}article{display:grid;grid-template-columns:58% 42%;align-items:center;padding:0}aside{padding:30px 8% 30px 0}header{padding:22px 0;border-block:1px solid #272727;margin:30px 0}.clock{font-size:24px}h2{font-size:clamp(48px,5.5vw,80px)}article > svg{margin:0;max-height:calc(100svh - 130px)}button{padding:14px 20px;margin:3px}button:disabled{opacity:.5;cursor:default}button:enabled{border-color:#ffa056}aside p{min-height:40px}
@media(max-width:800px){article{display:flex;flex-direction:column}aside{width:100%;padding:0 12px 20px}article > svg{height:46svh}h2{font-size:36px;margin:9px 0}h3{display:none}header{margin:12px 0;padding:10px 0}aside p{min-height:0;margin:10px 0}button{padding:12px 16px}}

 button{scroll-margin-bottom:110px;min-height:44px}
 @media(max-width:380px){button{padding:10px}.clock{font-size:19px}}
 </style><div class="wrap"><article></article><footer>Try the highlighted pusher or use the controls.</footer></div>`
 const card=shadow.querySelector('article')
 // Align each original front tile with the common hand pivot at (303,396).
 const variants=[
   {width:600,x:0},
   {width:580,x:29,hand:'#ff1717',accent:'#ff6262'},
   {width:594,x:33,hand:'#196aff',accent:'#68aaff'}
 ]
 let current=-1,painter
 function paintHands(){
   const d=new Date(),t=d.getHours()*3600+d.getMinutes()*60+d.getSeconds()
   painter?.([t/120,t/10,t*6],d,elapsed/1000)
 }
 function sync(){
   const index=Number(host.dataset.variant||0)
   if(!visible||index===current)return
   const {width,x,hand,accent}=variants[index]
   cancelAnimationFrame(raf); painter=null; mount(index)
   const svg=q('svg')
   svg.setAttribute('aria-label',data[12+index].name+' Chrono 01')
   svg.style.setProperty('--hand',hand||'')
   svg.style.setProperty('--accent',accent||'')
   svg.style.setProperty('--dial',index?'#0b0b0c':'#190c04')
   q('.timerWatch').innerHTML=auraArtwork(index)+orangeFinishMarkup()
   q('.timerWatch').style.filter='contrast(1.045) brightness(1.045)'
   painter=auraPainter(svg)
   current=index
   paintHands()
 }
 new MutationObserver(sync).observe(host,{attributes:true,attributeFilter:['data-variant']})
 let visible=false
 setInterval(()=>{if(visible&&state!==1)paintHands()},1000)
 new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   sync()
   cancelAnimationFrame(raf)
   if(visible)paint()
 },{rootMargin:'100px'}).observe(host)
 let state=0,elapsed=0,base,raf
 const q=s=>card.querySelector(s)
 function paint(){
   if(state===1)elapsed=performance.now()-base
   const ticks=Math.floor(elapsed/10)
   q('.clock').textContent=[Math.floor(ticks/6000),Math.floor(ticks/100)%60,ticks%100].map(x=>String(x).padStart(2,'0')).join(':')
   paintHands()
   if(visible && state===1)raf=requestAnimationFrame(paint)
 }
 const interacted=new Set()
 let delay
 mount(-1)
 function mount(index){
 const guided=index===0 || index===1 || index===2
 let used=interacted.has(index) || state!==0
 clearTimeout(delay)
 card.classList.remove('guiding')
 shadow.querySelector('.experience')?.remove()
 card.classList.toggle('used',used)
 if(guided){
   const style=document.createElement('style')
   style.className='experience'
   style.textContent=`
aside{padding:24px 9% 24px 2%}h2{font-size:clamp(38px,4.45vw,64px);line-height:1.01;margin:22px 0 30px}h3{display:none}header{margin:26px 0;padding:20px 0}.clock{font-size:32px;letter-spacing:.025em}aside p{font-size:16px;min-height:0;margin-bottom:22px}button{width:30%;padding:0;margin:2px;min-height:48px;font-size:15px}button:enabled{background:#ff913b;color:black;font-weight:bold}button:disabled{opacity:.68}
@media(max-width:800px){article > svg{height:auto;max-height:42svh}aside{padding:10px 12px 20px}h2{font-size:clamp(21px,7vw,34px);margin:12px 0}h2 br{display:none}header{padding:14px 0;margin:15px 0}.clock{font-size:clamp(17px,5.6vw,24px)}b{font-size:10px;letter-spacing:.12em}button{min-height:44px;font-size:14px}aside p{font-size:14px;margin:0 0 14px}}
article > svg{max-height:none}h2{font-size:62px}@media(max-width:800px){article > svg{height:300px}h2{font-size:27px}}footer{display:none}aside p{color:#f4eadd} .used .cue{display:none}@media(prefers-reduced-motion:no-preference){.used.guiding .cue{display:inline}}g[role]:focus:not(:focus-visible){outline:none}
.cue{pointer-events:none}.cue>*{transform-box:view-box;transform-origin:0 0;animation-duration:3.6s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.finger{filter:drop-shadow(0 2px 3px black)}

article{position:relative}
.invite{position:absolute;top:7%;right:0;width:42%;padding-right:3%;font:italic 25px Georgia;color:#ffa056;animation:reveal .65s ease-out both;pointer-events:none}
.used .invite{visibility:hidden}
@keyframes reveal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:800px){article{padding-top:44px}.invite{top:14px;width:100%;padding:0;font-size:21px}}
@media(min-width:801px) and (max-width:1060px){h2{font-size:4.5vw;margin:12px 0}header{margin:12px 0;padding:10px 0}.invite{top:3%;font-size:20px}aside{padding-top:52px}}

.finger{animation-name:pressAbove}
@keyframes pressAbove{
0%,100%{opacity:0;transform:translate(29px,-48px) scale(1,-1)}
12%,70%{opacity:1;transform:translate(7px,-14px) scale(1,-1)}
30%,42%{opacity:1;transform:translate(0px,-10px) scale(.91,-.91)}
81%{opacity:0;transform:translate(29px,-48px) scale(1,-1)}}
.wave{animation-name:ripple}
@keyframes ripple{0%,27%{opacity:0;transform:scale(.7)}31%{opacity:1}55%,100%{opacity:0;transform:scale(1.8)}}
@media(prefers-reduced-motion:reduce){.invite{animation:none}}
@media(prefers-reduced-motion:reduce){.cue{display:none}}`
   if(index===1)style.textContent+='b,.invite{color:#ff7279}button:enabled{background:#bc1026;border-color:#e52c40;color:white}button:enabled:hover,button:focus-visible{border-color:#ff9595}.wave{stroke:#ff6262}'
   if(index===2)style.textContent+='b,.invite{color:#79b5ff}button:enabled{background:#1659c8;border-color:#337cea;color:white}button:enabled:hover,button:focus-visible{border-color:#9dcaff}.wave{stroke:#68aaff}'
   style.textContent+='@media(max-width:800px){.wrap{padding:6px 0}article{border:0;background:transparent;padding-top:42px}.invite{top:8px}article>svg{height:min(91vw,calc(100svh - 318px));width:100%}aside{padding:0 4vw 8px}h2{margin:6px 0}header{margin:7px 0;padding:9px 0}aside p{margin:8px 0}button{min-height:44px}.finger{display:none}}'
   shadow.append(style)
 }

 card.innerHTML=`<svg viewBox="0 145 1110 1080"><g class="timerWatch"></g>
${[463,899].map((y,k)=>`<g role="button" tabindex="0" transform="translate(856 ${y}) scale(1.5)"><circle pointer-events="all" r="39" fill="transparent" stroke="var(--accent,#ffa047)" stroke-width="2"/><path d="M40 0H85" stroke="var(--accent,#ffa047)" stroke-width="2"/><circle cx="85" r="5" fill="var(--accent,#ffa047)"/></g>`).join('')}</svg><aside><small><i>• ▬ •</i> Aura Chrono 01</small><h2>Every Second Counts.</h2><header><b aria-live="polite"></b><span class="clock" aria-label="Elapsed time"></span></header><h3></h3><p></p><button>Start</button><button>Stop</button><button>Reset</button></aside>`

 if(guided){
   card.insertAdjacentHTML('beforeend','<div class="invite">Try it yourself.</div>')
   q('svg').setAttribute('viewBox','10 155 1060 1060')
   q('h2').innerHTML='Every Second <br>Counts.'
   q('p').setAttribute('aria-live','polite')
   card.querySelectorAll('g[role]').forEach(g=>g.insertAdjacentHTML('afterbegin','<circle r="55" fill="transparent" style="stroke:none" pointer-events="all"/>'))
   q('g[role]').insertAdjacentHTML('beforeend','<g class="cue" fill="none" aria-hidden="true"><circle class="wave" r="39" stroke="#ff993e" stroke-width="3"/><path class="finger" fill="#130e09" stroke="#fff2dc" stroke-width="3.5" stroke-linejoin="round" d="M32 73 4 15 Q-1 3 9 1 Q16 -1 21 9 L38 39 Q38 28 51 32 Q56 23 68 30 Q78 25 85 37 L94 57 Q99 70 94 84 L96 91 55 108 48 99 11 85 Q0 78 9 70 Q14 65 32 73Z"/></g>')
 }
 const pads=card.querySelectorAll('[role]')
 const cue=q('.cue')
function show(){
 if(cue){
   clearTimeout(delay)
   card.classList.remove('guiding')
   if(state){
     const reset=state===2
     pads[reset?1:0].append(cue)
     cue.setAttribute('transform',reset?'translate(0 1) scale(1 -1)':'translate(0 0)')
     delay=setTimeout(()=>card.classList.add('guiding'),reset?1000:18000)
   }
 }
let action=['Start','Stop','Reset'][state]
q('b').textContent=['01   /   Ready','02   /   Running','03   /   Stopped'][state]
q('h3').textContent=action+'.'
q('p').textContent=guided?[used?'Every second begins again.':'Press the pusher. Bring Aura to life.','Time is moving. Make it count.','A moment, captured.'][state]:['Press the upper pusher to begin.','Press the upper pusher again to stop.','Press the lower pusher to return to zero.'][state]
card.querySelectorAll('button').forEach((b,i)=>b.disabled=i!==state)
pads.forEach((pad,k)=>{pad.style.display=(state===2)===(k===1)?'':'none';pad.setAttribute('aria-label',action)})
paint()
}

 let audio
 function pusherClick(action){
   try {
     const Engine=window.AudioContext||window.webkitAudioContext
     if(!Engine)return
     if(!audio||audio.state==='closed')audio=new Engine({latencyHint:'interactive'})
     if(audio.state!=='running')audio.resume().catch(()=>{})
     const rate=audio.sampleRate, buffer=audio.createBuffer(1,Math.ceil(rate*.095),rate)
     const samples=buffer.getChannelData(0)
     const pitch=[1,.93,.79][action]
     let seed=8535
     for(const [delay,level] of [[0,.82],[.0032,.26],[action===2?.038:.024,action===2?.58:.31]]){
       let low=0
       for(let i=Math.round(rate*delay);i<samples.length;i++){
         const t=i/rate-delay, a=2*Math.PI*t*pitch
         seed=(Math.imul(seed,1664525)+1013904223)>>>0
         low+=.57*(seed/2147483648-1-low)
         samples[i]+=level*(1-Math.exp(-t*14000))*(.58*low*Math.exp(-t*410)+.30*Math.sin(2140*a)*Math.exp(-t*270)+.29*Math.sin(840*a)*Math.exp(-t*174)+.23*Math.sin(3580*a)*Math.exp(-t*380)+.22*Math.sin(355*a)*Math.exp(-t*135))
       }
     }
     const src=audio.createBufferSource()
     src.buffer=buffer;src.connect(audio.destination)
     src.onended=()=>src.disconnect()
     src.start()
   }catch{/* Keep the chronograph usable without audio support. */}
 }

 function advance(event){
   pusherClick(state)
   if(guided){interacted.add(index);used=true;card.classList.add('used')}
   const keyboard=event.detail===0 || event.type==='keydown'
   cancelAnimationFrame(raf)
   if(state===0)base=performance.now()
   if(state===1)elapsed=performance.now()-base
   if(state===2)elapsed=0
   state=(state+1)%3
   show()
   if(keyboard)q('button:enabled').focus({preventScroll:true})
 }
 card.querySelectorAll('button').forEach(b=>b.onclick=advance)
 pads.forEach(p=>{
  p.onclick=advance
  p.onkeydown=e=>{
   if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)advance(e)}
  }
 })
 show()
 }
})()

;
// Measure all pinned sections before committing any frame styles.
const auraScroll=(()=>{
 const scenes=[]
 const measurements=[]
 // Keep a lead-in for fast swipes. Recheck all scenes on large jumps and layout changes.
 const distant=new WeakSet()
 const proximity=window.IntersectionObserver&&new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting)distant.delete(target)
   else distant.add(target)
  }
  schedule()
 },{rootMargin:'600px 0px'})
 let lastY,refresh=true
 function invalidate(){refresh=true;schedule()}
 let queued=false
 function flush(){
  queued=false
  if(detail.hidden||!detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime'))return
  const writes=[]
  const mineral=detail.classList.contains('mineral')
  const prime=detail.classList.contains('prime')
  const cached=prime||mineral||detail.classList.contains('meridian')
  const kin=detail.classList.contains('kin')
  const forge=detail.classList.contains('forgePage')
  const y=scrollY
  const nearbyOnly=(kin||cached)&&!refresh&&Math.abs(y-lastY)<500
  lastY=(kin||cached)?y:undefined
  refresh=false
  for(const measure of measurements)writes.push(measure())
  for(const s of scenes){
   if(s.prime!==prime||s.mineral!==mineral||s.cached!==cached||s.kin!==kin||s.forge!==forge)continue
   const staticMode=s.still.matches
   if(staticMode&&s.mode===true)continue
   if(nearbyOnly&&s.mode===staticMode&&distant.has(s.root))continue
   const box=s.root.getBoundingClientRect()
   if(!box.height)continue
   const outside=box.bottom<0||box.top>innerHeight
   if(s.mode===staticMode&&outside)continue
   if(cached&&(!s.pinHeight||!nearbyOnly||s.mode!==staticMode))s.pinHeight=s.pin.offsetHeight
   const distance=Math.max(1,box.height-(cached?s.pinHeight:s.pin.offsetHeight))
   const progress=Math.max(0,Math.min(1,-box.top/distance))
   if(s.mode===staticMode&&s.progress===progress)continue
   s.mode=staticMode
   s.progress=progress
   writes.push(()=>s.draw(box,distance))
  }
  for(const write of writes)write()
 }
 function schedule(){
  if(!queued&&!detail.hidden&&detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime')){
   queued=true
   requestAnimationFrame(flush)
  }
 }
 addEventListener('scroll',schedule,{passive:true})
 for(const ev of ['resize','pageshow','hashchange'])addEventListener(ev,invalidate)
 const sizes=new ResizeObserver(invalidate)
 if(window.IntersectionObserver){
  const effects=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)
    target.style.setProperty('--kin-play',isIntersecting?'running':'paused')
  },{rootMargin:'120px 0px'})
  effects.observe(document.getElementById('zoomWatch'))
  effects.observe(document.getElementById('kinConnected'))
 }
 const hero=document.querySelector('.wordHero')
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  hero.style.setProperty('--light-state',entry.isIntersecting?'running':'paused')
 },{rootMargin:'100px'}).observe(hero)
 function register(root,still,draw){
  const prime=root.id.startsWith('prime')
  const cached=prime||root.id.startsWith('meridian')||root.id.startsWith('true')
  scenes.push({prime,root,still,draw,pin:root.firstElementChild,cached,mineral:root.id.startsWith('true'),kin:root.id.startsWith('kin'),forge:root.id.startsWith('forge')})
  if(root.id.startsWith('kin')||cached)proximity?.observe(root)
  sizes.observe(root)
  if(cached)sizes.observe(root.firstElementChild)
  still.addEventListener('change',schedule)
  schedule()
 }
 register.onMeasure=measure=>{measurements.push(measure);schedule()}
 return register
})()

;
(()=>{
 for(const section of document.querySelectorAll('#unboxing,#forgeBox,#kinBox,#meridianBox,#trueBox,#primeBox')){
 const frames=[...section.querySelectorAll('.unboxFrame')]
 const captions=frames.map(frame=>frame.querySelector('div'))
 const images=frames.map(frame=>frame.firstElementChild)
 const last=[]
 const isTrue=section.id==='trueBox'
 const cacheOpacity=section.id==='primeBox'||isTrue||section.id==='meridianBox'
 const alphas=[],fades=[]
 const still=matchMedia('(prefers-reduced-motion:reduce),(max-height:520px)')
 auraScroll(section,still,(rect,distance)=>{
  const progress=-rect.top/distance*3
  frames.forEach((frame,i)=>{
   const phase=still.matches?null:Math.max(-.32,Math.min(1.32,progress-i))
   if(last[i]===phase)return
   last[i]=phase
   const t=Math.min(1,Math.max(0,(progress-i+.25)/.50))
   // Keep the outer captions visible during entry and exit.
   const caption=captions[i]
   const offset=Math.max(.5,Math.min(2.5,progress))-i-.5
   const fade=Math.min(1,Math.max(0,(Math.abs(offset)-.27)/.23))
   const alpha=still.matches||!i?1:isTrue?Number(progress>=i):t*t*(3-2*t)
   const textAlpha=still.matches||isTrue?1:1-fade*fade*(3-2*fade)
   if(!cacheOpacity||fades[i]!==textAlpha)caption.style.opacity=String(fades[i]=textAlpha)
   if(!cacheOpacity||alphas[i]!==alpha)frame.style.opacity=String(alphas[i]=alpha)
   images[i].style.transform=still.matches?'none':'scale('+(1+.025*Math.max(0,Math.min(1,(progress-i+.32)/1.64)))+')'
  })
 })
 }
})()

const meridianBoxObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.querySelectorAll('[data-box-src]').forEach(image => image.setAttribute('href', image.dataset.boxSrc))
    meridianBoxObserver.unobserve(entry.target)
  }
}, {rootMargin:'1200px'})
meridianBoxObserver.observe(document.getElementById('meridianBox'))
const trueBoxRoot=document.getElementById('trueBox')
meridianBoxObserver.observe(trueBoxRoot)
meridianBoxObserver.observe(document.getElementById('primeBox'))
new IntersectionObserver(([entry],observer)=>{
 if(!entry.isIntersecting)return
 const dial=trueBoxRoot.querySelector('.boxDial')
 function loadDial(){
  if(trueBoxRoot.dataset.finish==='true-sand')return
  dial.setAttribute('href','true-assets/wrist.webp')
  changes.disconnect()
 }
 const changes=new MutationObserver(loadDial)
 changes.observe(trueBoxRoot,{attributes:true,attributeFilter:['data-finish']})
 loadDial()
 observer.disconnect()
},{rootMargin:'1200px'}).observe(trueBoxRoot)

;
(()=>{
 for(const art of document.querySelectorAll('.dimDrawing')){
 if(!('IntersectionObserver' in window))return
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){
   art.classList.add('draw')
   observer.disconnect()
  }
 },{threshold:.2})
 observer.observe(art)
 }
})()

;(()=>{
 const root=document.getElementById('kinDetail')
 const tones={
  'kin-navy':['0 .038 .1 .36 1','0 .115 .27 .5 1','0 .22 .43 .65 1'],
  'kin-olive':['0 .185 .39 .65 1','0 .205 .43 .68 1','0 .095 .23 .52 1']
 }
 function update(){
  const key=root.dataset.finish||'kin-stone'
  const model=data.find(item=>item.img===key)
  const colour=key==='kin-stone'?'Stone grey':model.name.split(' ')[1]
  root.querySelector('#kinLabel span').textContent=model.name
  root.querySelector('svg').setAttribute('aria-label',model.name+' front and side views')
  root.querySelector('[data-dial]').textContent=colour
  root.querySelector('[data-strap]').textContent=colour+' woven nylon'
  if(tones[key])root.querySelectorAll('#kinBlueprint feComponentTransfer > *').forEach((el,i)=>el.setAttribute('tableValues',tones[key][i]))
 }
 new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['data-finish']})
 update()
})()

;
(()=>{
 for(const root of document.querySelectorAll('#auraRace,#forgeReturn,#kinReunion,#meridianFilm,#trueReflection,#primeSide')){
 const frames=[...root.querySelectorAll('.raceFrame')]
 const captions=frames.map(frame=>frame.querySelector('.raceCopy'))
 const images=frames.map(frame=>frame.querySelector('img'))
 const badge=root.querySelector('.raceBadge')
 const portraits=root.id==='kinReunion'?frames[0].querySelector('.raceArt'):null
 const last=[]
 const isTrue=root.id==='trueReflection'
 const prime=root.id==='primeSide'
 const cacheOpacity=prime||isTrue||root.id==='meridianFilm'
 const alphas=[],fades=[]
 const still=matchMedia('(prefers-reduced-motion:reduce),(max-height:520px)')
 const clamp=x=>Math.max(0,Math.min(1,x))
 auraScroll(root,still,(box,distance)=>{
  const t=clamp(-box.top/distance)*3
  frames.forEach((frame,i)=>{
   const phase=still.matches?null:Math.max(-.32,Math.min(1.32,t-i))
   if(last[i]===phase)return
   last[i]=phase
   const k=clamp((t-i+.26)/.52)
   const inactive=!still.matches&&i!==Math.min(2,Math.floor(t))
   if(frame.inert!==inactive)frame.inert=inactive
   // Keep the outer captions visible during entry and exit.
   const caption=captions[i]
   const offset=Math.max(.5,Math.min(2.5,t))-i-.5
   const fade=Math.min(1,Math.max(0,(Math.abs(offset)-.27)/.23))
   const alpha=still.matches||!i?1:isTrue?Number(t>=i):k*k*(3-2*k)
   const textAlpha=still.matches||isTrue?1:1-fade*fade*(3-2*fade)
   if(!cacheOpacity||fades[i]!==textAlpha)caption.style.opacity=String(fades[i]=textAlpha)
   if(!cacheOpacity||alphas[i]!==alpha)frame.style.opacity=String(alphas[i]=alpha)
   if(portraits&&i===0){
    const x=still.matches?0:clamp((t-.42)/.58)
    const merge=x*x*(3-2*x)
    portraits.style.setProperty('--spacing',2.4*(1-merge)+'%')
    portraits.style.setProperty('--merge',1+.032*merge)
    return
   }
   images[i].style.transform=still.matches?'none':'scale('+(1+.035*clamp((t-i+.31)/1.62))+')'
   if(prime&&badge&&i===1)badge.style.transform=images[i].style.transform
  })
  if(badge&&!prime)badge.style.transform=images[1].style.transform
 })
 }
 document.querySelector('#auraRace [data-race-model]').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return
  e.preventDefault()
  showAura(0)
  zoomWatch.focus({preventScroll:true})
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce), (max-height: 520px)').matches?'instant':'smooth'})
 }
})()

;
(()=>{
 const steps=[
 ['The Signature.','Dot. Dash. Dot. The letter R, written in Morse code. R for RAVERO.','Red dot, dash and dot at twelve'],
 ['The Identity.','A detail reserved exclusively for Aura.','Octagonal RAVERO London Aura Chrono 01 window'],
 ['The Surface.','A dial that changes with the light.','Silver marker over the faceted orange dial'],
 ['The Final Touch.','Even the smallest detail carries our name.','Black shield and R on the orange crown between two pushers']
 ]
 const aura=document.querySelector('#auraCloser')
 setup(aura,steps)
 const refinedSteps=[
  steps[0],
  ['The Edge.','A fine line of light traces the brushed case.','Brushed case, bevel and recessed screw'],
  ['The Strap.','Deep ribs follow the curve of the wrist.','Ribbed orange strap meeting the case'],
  [steps[3][0],steps[3][1],'Engraved R shield on the satin orange crown']
 ]
 function updateAuraMacros(){
  const finish=['orange','black','blue'][aura.dataset.variant]
  const buttons=aura.querySelectorAll('.macroNav button')
  aura.querySelectorAll('.macroScene').forEach((scene,j)=>{
   const photo=scene.querySelector('.macroPhoto')
   const [title,copy,alt]=(finish?refinedSteps:steps)[j]
   scene.querySelector('h3').textContent=title
   scene.querySelector('p').textContent=copy
   buttons[j].setAttribute('aria-label',title)
   if(!finish){photo.replaceChildren();return}
   photo.setAttribute('aria-label',finish==='black'?alt.replace('orange strap','black strap').replace('orange crown','red crown'):alt.replace('orange',finish))
   const src='aura-assets/'+finish+'-macro-'+['signature','case','strap','crown'][j]+'.webp'
   if(photo.firstElementChild?.getAttribute('src')===src)return
   const img=new Image()
   img.alt=''
   img.style.cssText='display:block;width:100%;height:100%;object-fit:cover'
   img.src=src
   photo.replaceChildren(img)
  })
 }
 new MutationObserver(updateAuraMacros).observe(aura,{attributes:true,attributeFilter:['data-variant']})
 updateAuraMacros()
 setup(document.querySelector('#forgeCloser'),[
  steps[0],
  ['The Form.','Pressure leaves its mark.','The inward curve and polished edge of the Obsidian case'],
  ['The Surface.','Character reveals itself in the light.','Orange seconds hand above the sculpted charcoal dial'],
  ['The Connection.','Strength in every connection.','Brushed black steel bracelet meeting the case']
 ])
 setup(document.querySelector('#kinCloser'),[
  ['The Signal.','A single letter R, written in Morse code.','Red dot, dash and dot above RAVERO London at twelve'],
  ['The Connection.','Different lives. One connection.','Fine lines link circular nodes across the grey Kin Link dial'],
  ['The Weave.','Individual threads. Strength together.','Stone grey woven nylon meeting the brushed steel case'],
  ['The Signature.','A detail that brings us back to London.','Engraved R on the crown against the lights of London']
 ])
 const meridian=document.getElementById('meridianCloser')
 const sand=document.getElementById('trueCloser')
 const sandSteps=[
  steps[0],
  ['The Texture.','A limestone-inspired grain beneath the hands.','The round champagne bezel and raised markers on the textured Sand dial'],
  ['The Balance.','Raised numerals at twelve and six. A quiet signature in between.','Faceted hands above the True Sand inscription and raised six'],
  ['The Finishing Touch.','A fluted crown in a warm champagne finish.','The engraved R on the crown beside the date at three']
 ]
 setup(sand,sandSteps)
 const prime=document.getElementById('primeCloser')
 setup(prime,[
  ['The Strap.','Fine stitching follows the grain of the leather.','Stitched leather strap'],
  ['The Case.','A polished edge traces the curve of the lugs.','Side profile of the case and tapered lugs'],
  ['The Signature.','Dot. Dash. Dot. The letter R in Morse code.','Faceted hands beneath the red signal and RAVERO London lettering'],
  ['The Crown.','Our shield and initial, engraved on the crown.','Fluted crown with the engraved R shield']
 ])
 function updateTrue(){
  const finish=sand.dataset.finish
  const product=data.find(d=>d.img===finish)
  if(!product)return
  const name=product.name
  const captions=sand.querySelectorAll('.macroCopy p')
  const photos=sand.querySelectorAll('.macroPhoto')
  const stone=finish==='true-stone'
  const original=finish==='true-sand'
  sand.setAttribute('aria-label','Look Closer at '+name)
  sand.querySelector('small').textContent=name+' · Three-hand'
  captions[1].textContent=original?sandSteps[1][1]:stone?'A fine grain across the slate-grey dial.':'Fine veins run through the black dial.'
  captions[3].textContent=original?sandSteps[3][1]:stone?'A fluted crown in brushed steel.':'A fluted crown in a gunmetal finish.'
  photos[1].setAttribute('aria-label',original?sandSteps[1][2]:'Round bezel and raised silver markers on the '+name+' dial')
  photos[2].setAttribute('aria-label','Faceted hands above the '+name+' inscription and raised six')
 }
 new MutationObserver(updateTrue).observe(sand,{attributes:true,attributeFilter:['data-finish']})
 updateTrue()
 setup(meridian,[
  ['The Signal.','Dot. Dash. Dot. The letter R in Morse code.','Red Morse signature beneath the 24 marker'],
  ['The Second Time.','The red arrow reads a second time zone.','GMT arrow on the 24-hour scale'],
  ['The Coordinates.','Fine lines trace the midnight-blue dial.','Meridian lettering above the date at six'],
  ['The Finishing Touch.','The Ravero R, signed on the crown.','Signed crown beside the polished case']
 ])
 let nearMacros=false
 const preloadMacros=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return
  nearMacros=true
  preloadMacros.disconnect()
  updateMeridian()
 },{rootMargin:'0px 0px -15% 0px'})
 preloadMacros.observe(meridian)
 function updateMeridian(){
  const i=data.findIndex(d=>d.img===meridian.dataset.finish)
  if(i<21||i>23)return
  const k=i-21
  const finish=['midnight','polar','eclipse'][k]
  const [width,height]=k===0?[1042,1302]:[796,994]
  meridian.setAttribute('aria-label','Look Closer at '+data[i].name)
  meridian.querySelector('small').textContent=data[i].name+' · GMT'
  meridian.querySelectorAll('.macroScene p')[2].textContent='Fine lines trace the '+['midnight-blue','ivory','charcoal'][k]+' dial.'
  meridian.querySelectorAll('.macroPhoto').forEach((photo,n)=>{
   if(n&&!nearMacros)return
   if(photo.dataset.art===finish)return
   photo.dataset.art=finish
   // Each finish keeps both original rows, including the shared centre pixel.
   if(n===1||n===2){
    photo.innerHTML='<span style="display:block;width:100%;height:100%;background:url(meridian-assets/gmt-macros'+k+'.webp) 0% '+((n-1)*100)+'% / 100% 200% no-repeat"></span>'
    return
   }
   photo.innerHTML=`<img alt="" width="${width}" height="${height}" fetchpriority="low" decoding="async" src="meridian-${finish}-${n}.webp">`
  })
 }
 new MutationObserver(updateMeridian).observe(meridian,{attributes:true,attributeFilter:['data-finish']})
 updateMeridian()
 const selectedForge=data.findIndex((m,i)=>i>=15&&i<18&&modelHash(i)===location.hash)
 if(selectedForge>=15)syncForgeMacros(selectedForge)
 function setup(root,steps){
 const pin=root.querySelector('.macroPin')
 const nav=pin.querySelector('.macroNav')
 const still=matchMedia('(prefers-reduced-motion: reduce), (max-height:520px)')
 const scenes=steps.map(([title,copy,alt],i)=>{
  const scene=document.createElement('div')
  scene.className='macroScene'
  scene.innerHTML='<div class="macroPhoto" role="img" aria-label="'+alt+'" style="background-position:'+i*100/3+'% center"></div><div class="macroCopy"><h3>'+title+'</h3><p>'+copy+'</p></div>'
  pin.append(scene)
  const button=document.createElement('button')
  button.textContent='0'+(i+1)
  button.setAttribute('aria-label',title)
  nav.append(button)
  button.onclick=()=>scrollTo({top:scrollY+root.getBoundingClientRect().top+(root.offsetHeight-pin.offsetHeight)*i/3,behavior:'smooth'})
  return {scene,button,photo:scene.firstChild,caption:scene.lastChild}
 })
 auraScroll(root,still,(box,distance)=>{
  const pos=Math.max(0,Math.min(3,-box.top*3/distance))
  scenes.forEach((item,i)=>{
   const {scene,button,photo,caption}=item
   if(still.matches){item.delta=null;item.alpha=item.textAlpha=undefined;scene.removeAttribute("aria-hidden");button.removeAttribute("aria-pressed");caption.style.cssText="";return}
   const delta=Math.max(-1,Math.min(1,pos-i))
   if(item.delta===delta)return
   item.delta=delta
   const t=Math.min(1,Math.max(0,(Math.abs(delta)-.28)/.44))
   const opacity=root===sand?Number(Math.round(pos)===i):1-t*t*(3-2*t)
   const active=Math.round(pos)===i
   if((root!==meridian&&root!==sand&&root!==prime)||item.alpha!==opacity)scene.style.opacity=item.alpha=opacity
   if(button.getAttribute('aria-pressed')!==String(active)){
    scene.setAttribute('aria-hidden',!active)
    button.setAttribute('aria-pressed',active)
   }
   photo.style.transform='scale('+(1.045+.042*delta)+')'
   const textAlpha=root===sand?1:Math.max(0,2*opacity-1)
   if((root!==meridian&&root!==sand&&root!==prime)||item.textAlpha!==textAlpha)caption.style.opacity=item.textAlpha=textAlpha
   caption.style.transform='translateY('+(-delta*14)+'px)'
  })
 })
 }
})()

// Tint only the woven fabric and dial fields of the approved four-panel artwork.
;(()=>{
 const root=document.getElementById('kinCloser')
 const photos=[...root.querySelectorAll('.macroPhoto')]
 const labels=photos.map(p=>p.getAttribute('aria-label'))
 const masks=[
 'M34 0H462L471 131Q252 80 27 131Z M0 257Q250 158 505 257V778H0Z M120 281a20 20 0 1 0 40 0a20 20 0 1 0 -40 0 M348 281a20 20 0 1 0 40 0a20 20 0 1 0 -40 0 M179 281Q179 260 196 260H310Q329 260 329 281Q329 302 310 302H196Q179 302 179 281Z',
 'M505 0H1010V622Q758 702 505 618Z',
 'M1010 0H1428Q1310 119 1010 170Z M1010 368Q1125 319 1248 293Q1314 290 1468 778H1010Z',
 'M1516 0H1576Q1740 150 1663 480Q1621 658 1516 748Z M1580 340H1673V427H1574Z'
 ]
 function update(){
  const k=['kin-stone','kin-navy','kin-olive'].indexOf(root.dataset.finish)
  if(k<0)return
  const name=['Stone','Navy','Olive'][k]
  root.setAttribute('aria-label','Look Closer at Kin '+name)
  root.querySelector('small').textContent='Kin '+name+' · Three-hand'
  photos.forEach((photo,i)=>{
   photo.setAttribute('aria-label',labels[i].replace('Stone grey',k?name:'Stone grey').replace('the grey','the '+(k?name:'grey')))
   if(!k){photo.replaceChildren();return}
   const channels=kinTones(k).map(t=>t.split(' ').slice(0,2).join(' ')+' .46 .75 1').map((values,c)=>'<feFunc'+'RGB'[c]+' type="table" tableValues="'+values+'"/>').join('')
   photo.innerHTML=`<svg aria-hidden="true" viewBox="${i*505.25} 0 505.25 778" preserveAspectRatio="none">
    <defs><clipPath id="macroCut${i}"><path clip-rule="evenodd" d="${masks[i]}"/></clipPath>
    <filter id="macroTone${i}" color-interpolation-filters="sRGB"><feComponentTransfer>${channels}</feComponentTransfer></filter></defs>
    <g clip-path="url(#macroCut${i})"><image width="2021" height="778" href="kin-assets/macros.webp" filter="url(#macroTone${i})"/></g></svg>`
  })
 }
 new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['data-finish']})
 update()
})()

;
document.querySelectorAll('.campaign').forEach(story=>{
 const frames=[...story.querySelectorAll('.stills span')], bars=story.querySelectorAll('.beats i')
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let scheduled=false
 function draw(){
   scheduled=false
   if(still.matches)return
   const rect=story.getBoundingClientRect(), distance=rect.height-story.firstElementChild.offsetHeight
   if(distance<=0)return
   const clamp=x=>Math.max(0,Math.min(1,x))
   const time=frames.length*clamp(-rect.top/distance)
   frames.forEach((frame,i)=>{
     const t=clamp((time-i+.32)/.64)
     frame.style.opacity=i?t*t*(3-2*t):1
     frame.style.transform='scale('+(1.006+.042*clamp((time-i+.32)/1.64))+')'
     bars[i].style.setProperty('--fill',clamp(time-i))
   })
 }
 function schedule(){if(story.closest("main[hidden]"))return;if(!scheduled){scheduled=true;requestAnimationFrame(draw)}}
 for(const event of ['scroll','resize','load','hashchange','pageshow'])addEventListener(event,schedule,{passive:true})
 still.addEventListener('change',schedule)
 draw()
})

{
 const stories=Array.from(document.querySelectorAll('#moments .campaign'))
 const grid=document.getElementById('moment-cards')
 const symbol=document.querySelector('#moment-menu .moment-symbol')
 const titles=stories.map(el=>el.querySelector('h2').textContent.replace(/\.$/,''))
 const covers=[[1,25],[3,29],[1,32],[2,12],[3,50],[0,27]]
 const number=i=>String(i+1).padStart(2,'0')
 stories.forEach((story,i)=>{
   const [index,y]=covers[i]
   const frame=story.querySelectorAll('.stills span')[index]
   const style=getComputedStyle(frame)
   const card=document.createElement('a')
   card.className='m-card'
   card.href='#'+story.id
   const model=story.querySelector('.btn').textContent.replace(/^Discover /,'')
   card.innerHTML='<span class="m-pic"></span><span class="m-no" aria-hidden="true">'+number(i)+'</span><span class="m-text">'+titles[i]+'<small>'+model+'</small></span><span class="m-arrow" aria-hidden="true">↗</span>'
   Object.assign(card.firstChild.style,{backgroundImage:style.backgroundImage,backgroundSize:style.backgroundSize,backgroundPosition:style.backgroundPositionX+' '+y+'%'})
   grid.append(card)
   const prev=(i+stories.length-1)%stories.length,next=(i+1)%stories.length
   const film=story.querySelector('.film')
   film.insertAdjacentHTML('afterbegin','<div class="m-nav m-top"><a href="#moments">← All Moments</a>'+symbol.outerHTML+'<span>'+number(i)+' / 06</span></div>')
   film.insertAdjacentHTML('beforeend','<div class="m-nav m-bottom"><a href="#'+stories[prev].id+'" aria-label="Previous story, '+titles[prev]+'"><span>←</span> '+titles[prev]+'</a><a href="#'+stories[next].id+'" aria-label="Next story, '+titles[next]+'">'+titles[next]+' <span>→</span></a></div>')
 })
 const current=()=>stories.findIndex(s=>s.matches(':target'))
 let last=-1
 function present(){
   const i=current()
   if(i>=0){
     last=i
     document.title=titles[i]+' | RAVERO London'
     const s=stories[i]
     s.querySelector('.stills').scrollLeft=0
     window.scrollTo(0,0)
     s.querySelector('.m-top a').focus({preventScroll:true})
   }else if(last>=0&&!document.querySelector('main').hidden){
     document.title='RAVERO London | Watches'
     if(location.hash==='#moments'){
       grid.children[last].focus({preventScroll:true})
       document.getElementById('moments').scrollIntoView()
     }
   }
 }
 addEventListener('hashchange',present)
 addEventListener('keydown',e=>{
   const i=current()
   if(i<0||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('dialog'))return
   if(e.key==='Escape')location.hash='moments'
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault()
     location.hash=stories[(i+(e.key==='ArrowRight'?1:-1)+stories.length)%stories.length].id
   }
 })
 present()
}

;
{
 const root=document.getElementById('behind'), takes=root.querySelectorAll('.take')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function updateClosing(){if(root.closest("main[hidden]"))return;
   if(reduced.matches){for(const el of takes){el.removeAttribute('style');el.inert=false}return}
   const box=root.getBoundingClientRect()
   const progress=-box.top/(box.height-root.firstElementChild.offsetHeight)
   takes.forEach((el,i)=>{
     const x=progress>=i*.28 ? 1 : 0
     el.style.opacity=i?x:1; el.style.pointerEvents=i===3 && x ? "auto" : "none"
   })
 }
 for(const e of ['scroll','resize','pageshow','load','hashchange'])addEventListener(e,updateClosing,{passive:true})
 reduced.addEventListener('change',updateClosing)
 updateClosing()
}
document.querySelector('#behind a').addEventListener('focus',e=>{
 if(e.target.matches(':focus-visible')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelector('#behind').scrollIntoView({block:'end',behavior:'instant'})
 }
})

;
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

;
(()=>{
 const host=document.querySelector('#primeDetail'), source=document.querySelector('#primeShift')
 const root=host.attachShadow({mode:'open'})
 const pending='To be confirmed'
 const rows=[
 ['Movement',['Display','Three-hand analogue with date'],['Movement type']],
 ['Case & dimensions',['Finish','Polished silver tone'],['Case diameter'],['Case thickness'],['Lug to lug']],
 ['Dial & hands',['Dial',''],['Hands','Hour, minute and seconds'],['Date window','6 o’clock']],
 ['Strap & buckle',['Strap',''],['Buckle']]

 ]
 root.innerHTML=`<style>
 :host{font:16px Georgia,serif;color:#faf3e7;text-align:left;letter-spacing:normal}
 *{box-sizing:border-box}
 article{padding:5%;background:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--tone) 19%,#080706),#090908 75%);position:relative;isolation:isolate}
 article:before{content:'';position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(125deg,#fff 0 1px,transparent 1px 3px);opacity:.018}
 header{font:14px Arial;letter-spacing:.25em;text-transform:uppercase;color:var(--tone)}
 h2{font:normal clamp(34px,5vw,80px)/1.07 Georgia;letter-spacing:-.045em;margin:.3em 0 .55em}
 em,summary:after{color:var(--tone)}
 main{display:grid;grid-template-columns:56% 40%;gap:4%;align-items:start}
 svg{width:100%;color:var(--tone);overflow:visible}
 .spec{margin-top:8%;border-top:1px solid var(--tone)}
 details{border-bottom:1px solid color-mix(in srgb,var(--tone) 58%,transparent)}
 summary{display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-size:clamp(20px,2vw,32px);padding:.6em 0;list-style:none}
 summary::-webkit-details-marker{display:none}
 summary:after{content:'+';font:1em Arial}
 [open] summary:after{content:'−'}
 dl{margin:0 0 1.4em;font:clamp(14px,1.2vw,18px)/1.35 Arial}
 dl div{display:flex;justify-content:space-between;gap:12px;padding:.42em 0}
 dd{margin:0;text-align:right;color:var(--tone);font-family:Georgia;font-style:italic;max-width:56%}
 .measure path{stroke-dasharray:1;stroke-dashoffset:1}
 .shown .measure path{stroke-dashoffset:0;transition:stroke-dashoffset 1.35s ease}
 .measure text{opacity:0}
 .shown .measure text{opacity:1;transition:opacity .6s .65s}
 @media(prefers-reduced-motion:reduce){.shown .measure *{transition:none}}
 @media(max-width:800px){main{display:block}article{padding:8% 4%}svg{display:block;max-width:490px;margin:auto}header{font-size:12px}.spec{margin-top:5%}}
 </style>
 <article><header>In Detail　/　<span></span></header>
 <h2>The art of <em>proportion.</em></h2>
 <main><svg role="img" viewBox="0 0 700 620">
 <defs>
 <linearGradient id="metal"><stop stop-color="#191716"/><stop offset=".32" stop-color="currentColor"/><stop offset=".6" stop-color="#403d38"/><stop offset="1" stop-color="#131211"/></linearGradient>
 <pattern id="brush" width="3" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H3" stroke="currentColor" opacity=".35"/></pattern>
 <clipPath id="outline">
 <circle r="174"/>
 <path d="M-136 -118L-114 -190 -98 -196V-241H99V-196L114 -190 134 -118Z M-132 119L-111 198 -96 208V241H94V208L110 198 131 119Z"/>
 <rect x="168" y="-23" width="31" height="49" rx="9"/>
 </clipPath>
 <linearGradient id="silver"><stop stop-color="#332d29"/><stop offset=".17" stop-color="#fcfaf6"/><stop offset=".33" stop-color="#8b8178"/><stop offset=".76" stop-color="#e1dbd2"/><stop offset="1" stop-color="#302d2b"/></linearGradient>
 </defs>
 <g fill="none" stroke="currentColor" opacity=".3"><circle cx="235" cy="311" r="230"/><circle cx="582" cy="311" r="98"/><path stroke-dasharray="6 5" d="M0 311H690M235 38V579M582 50V575"/></g>
 <g transform="translate(235 311)" clip-path="url(#outline)"><image/></g>
 <g transform="translate(582 311)" stroke="currentColor" fill="url(#silver)">
 <rect x="-41" y="-165" width="16" height="330" rx="7"/>
 <rect x="7" y="-159" width="22" height="318" rx="10"/>
 <path id="body" d="M-30 -163Q-15 -220 17 -231Q32 -234 24 -211Q10 -178 13 -153V153Q10 178 24 211Q32 234 17 231Q-15 220 -30 163Z"/>
 <use href="#body" fill="url(#brush)" stroke="none"/>
 <circle r="33" stroke="#201b16" stroke-width="3"/>
 <circle r="31" stroke="#514941" stroke-width="5" stroke-dasharray="3 3" fill="none"/>
 <circle r="27" stroke="#262423"/>
 <path d="M0 -21Q8 -15 18 -15V-3Q18 11 0 22Q-18 11 -18 -3V-15Q-8 -15 0 -21Z" fill="none" stroke="#292521" stroke-width="2"/>
 <text fill="#211d19" stroke="none" font-family="Georgia,serif" text-anchor="middle" font-size="28" y="9">R</text>
 </g>
 <g class="measure" fill="currentColor" text-anchor="middle" font-size="23" font-style="italic">
 <g stroke="currentColor" fill="none">${['M61 311V33','M409 311V33','M61 43H409','M541 165V33','M611 165V33','M541 43H611','M71 39L61 43 71 47M399 39L409 43 399 47M551 39L541 43 551 47M601 39L611 43 601 47'].map(d=>'<path pathLength="1" d="'+d+'"/>').join('')}</g>
 <text x="235" y="24">Diameter</text><text x="576" y="24">Thickness</text></g>
 <g fill="currentColor" font-family="Arial" font-size="18" letter-spacing="4" text-anchor="middle"><text x="235" y="605">FRONT</text><text x="582" y="605">PROFILE</text></g>
 </svg><div class="spec">${rows.map(([title,...items],i)=>`<details ${i===1?'open':''}><summary>${title}</summary><dl>${items.map(([label,value])=>`<div><dt>${label}</dt><dd>${value??pending}</dd></div>`).join('')}</dl></details>`).join('')}</div></main></article>`
 const q=s=>root.querySelector(s)
 function sync(){
  const finish=source.dataset.finish
  const k=['prime-ink','prime-thames','prime-portland'].indexOf(finish)
  if(k<0)return
  const name=['Prime Ink','Prime Thames','Prime Portland'][k]
  host.style.setProperty('--tone',['#e0c7a9','#bfcede','#ecd2ac'][k])
  q('span').textContent=name
  q('svg').setAttribute('aria-label',name+' three-hand front view and side profile with engraved R crown')
  const art=q('image')
  const scale=k? .82 : .5
  art.setAttribute('transform','scale('+scale+') translate('+(-[512,765,1265][k])+' '+(k?-382:-616)+')')
  art.setAttribute('width',k?1536:1024)
  art.setAttribute('height',k?1024:1536)
  art.setAttribute('href',k?'prime-refined.webp':'prime-ink-master.webp')
  q('details:nth-child(3) dd').textContent=['Piano black','Midnight blue','Warm ivory'][k]
  q('details:nth-child(4) dd').textContent=k===1?'Midnight blue leather':'Black leather'
 }
 new MutationObserver(sync).observe(source,{attributes:true,attributeFilter:['data-finish']})
 sync()
 new IntersectionObserver(([e],observer)=>{if(e.isIntersecting){q("article").classList.add("shown");observer.disconnect()}}).observe(host)
})()

;
(()=>{
 const host=document.getElementById('primeWord')
 const root=host.attachShadow({mode:'open'})
 const commitments=[
 ['Warranty','We stand behind what we make.',238],
 ['Delivery','From our hands to yours.',616],
 ['Returns','Time to decide.',975],
 ['Aftercare','We’re here beyond the purchase.',1361]
 ]
 root.innerHTML=`<style>
 :host{font:16px/1.35 Georgia,serif;letter-spacing:normal;color:#fff4df;text-align:center;background:#090807}
 *{box-sizing:border-box}
 .hero{position:relative;overflow:hidden;mask-image:linear-gradient(transparent,#000 12% 96%,transparent);aspect-ratio:1585/438}
 img{display:block;width:100%}
 .hero:after{content:'';position:absolute;inset:0 38%;background:linear-gradient(112deg,transparent 43%,#ffe5bf36,transparent 57%) 100% 0/300% 100%;mix-blend-mode:screen;animation:sheen 9s infinite ease-in-out paused;mask-image:radial-gradient(ellipse,black 42%,transparent 74%)}
 :host(.visible) .hero:after{animation-play-state:running}
 @keyframes sheen{0%,12%{background-position:100% 0}58%,100%{background-position:0 0}}
 @media(prefers-reduced-motion:reduce){.hero:after{animation:none;background:none}}
 h2{font:normal clamp(48px,6.5vw,108px)/1 Georgia;letter-spacing:-.055em;margin:0}
 p{font:italic clamp(20px,2.15vw,35px)/1.3 Georgia;margin:.4em 4% 1em;text-wrap:balance}
 main{margin:0 4%;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #dad7d199;padding:2vw 0 4vw;gap:24px 0}
 details+details{border-left:1px solid #dad7d177}
 summary{list-style:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 7%}
 summary::-webkit-details-marker{display:none}
 .symbol{width:min(100%,190px);aspect-ratio:220/122;background:var(--shield,none) var(--pos) 75.6%/720.455% auto;mask-image:radial-gradient(ellipse,#000 63%,transparent 84%)}
 strong{font:normal clamp(22px,2.6vw,42px)/1 Georgia}
 span{font:16px/1.4 Arial;min-height:2.8em;text-wrap:balance}
 small{font:13px Arial;letter-spacing:.12em;color:#edca94;text-transform:uppercase}
 small:after{content:' +'}
 [open] small:after{content:' −'}
 .policy{margin-top:16px;color:#e0d3bd;font-style:italic}
 @media(max-width:850px){
 .hero{aspect-ratio:2.2}
 .hero img{width:165%;margin-left:-32.5%}
 .hero:after{inset:0 30%}
 main{grid-template-columns:repeat(2,1fr);padding:24px 0}
 details:nth-child(3){border:0}
 summary{padding:0 4%}
 span{font-size:14px;min-height:3em}
 small{font-size:12px;letter-spacing:.06em}
 }
 @media(max-width:480px){.hero{aspect-ratio:1.55}.hero img{width:234%;margin-left:-67%}.hero:after{inset:0 22%}p{font-size:18px}span{min-height:4.2em}}
 .trust{font:clamp(10px,1.15vw,17px)/1.5 Arial;text-transform:uppercase;letter-spacing:.24em;color:#e6cca7;margin:0 4% 2em}
 p{margin-bottom:.6em}
 @media(max-width:380px){small{font-size:10px;letter-spacing:.04em}}
 </style>
 <div class="hero"><img src="prime-word.webp" loading="lazy" alt="Piano-black enamel shield with a polished silver R, silver border and red Morse signal"></div>
 <h2>Our Word.</h2><p>Our name is on the dial. Our word is behind it.</p><div class="trust">Confidence begins with trust.</div>
 <main>${commitments.map(([name,copy,x])=>`<details><summary><i aria-hidden="true" class="symbol" style="--pos:${(x-110)/1365*100}%"></i><strong>${name}</strong><span>${copy}</span><small>View ${name}</small></summary><div class="policy">To be confirmed</div></details>`).join('')}</main>`
 new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  host.style.setProperty('--shield','url(prime-word.webp)')
  observer.disconnect()
 },{rootMargin:'1200px 0px'}).observe(host)
 new IntersectionObserver(([e])=>host.classList.toggle('visible',e.isIntersecting)).observe(host)
})()

;
(()=>{
 const host=document.querySelector('#trueDetail'), source=document.querySelector('#trueCloser')
 const root=host.attachShadow({mode:'open'})
 const pending='To be confirmed'
 const rows=[
 ['Movement',['Display','Three-hand analogue with date'],['Movement type']],
 ['Case & dimensions',['Finish',''],['Case diameter'],['Case thickness'],['Lug to lug']],
 ['Dial & hands',['Dial',''],['Hands','Hour, minute and seconds'],['Date window','3 o’clock']],
 ['Strap & buckle',['Strap',''],['Buckle']],
 ['Crystal',['Material']],
 ['Water resistance',['Rating']]
 ]
 root.innerHTML=`<style>
 :host{font:16px Georgia,serif;color:#faf3e7;text-align:left;letter-spacing:normal}
 *{box-sizing:border-box}
 article{padding:5%;background:radial-gradient(ellipse at 22% 45%,color-mix(in srgb,var(--tone) 12%,#080706),#090908 75%);position:relative;isolation:isolate}
 article:before{content:'';position:absolute;inset:0;z-index:-1;background:var(--grain) center/cover;opacity:.055}
 header{font:14px Arial;letter-spacing:.25em;text-transform:uppercase;color:var(--tone)}
 h2{font:normal clamp(34px,5vw,80px)/1.07 Georgia;letter-spacing:-.045em;margin:.3em 0 .55em}
 em,summary:after{color:var(--tone)}
 main{display:grid;grid-template-columns:56% 40%;gap:4%;align-items:start}
 svg{width:100%;color:var(--tone);overflow:visible}
 .spec{margin-top:8%;border-top:1px solid var(--tone)}
 details{border-bottom:1px solid color-mix(in srgb,var(--tone) 58%,transparent)}
 summary{display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-size:clamp(20px,2vw,32px);padding:.6em 0;list-style:none}
 summary::-webkit-details-marker{display:none}
 summary:after{content:'+';font:1em Arial}
 [open] summary:after{content:'−'}
 dl{margin:0 0 1.4em;font:clamp(14px,1.2vw,18px)/1.35 Arial}
 dl div{display:flex;justify-content:space-between;gap:12px;padding:.42em 0}
 dd{margin:0;text-align:right;color:var(--tone);font-family:Georgia;font-style:italic;max-width:56%}
 .measure path{stroke-dasharray:1;stroke-dashoffset:1}
 .shown .measure path{stroke-dashoffset:0;transition:stroke-dashoffset 1.35s ease}
 .measure text{opacity:0}
 .shown .measure text{opacity:1;transition:opacity .6s .65s}
 @media(prefers-reduced-motion:reduce){.shown .measure *{transition:none}}
 @media(max-width:800px){main{display:block}article{padding:8% 4%}svg{display:block;max-width:490px;margin:auto}header{font-size:12px}.spec{margin-top:5%}}
 </style>
 <article><header>In Detail　/　<span></span></header>
 <h2>Precision meets <em>character.</em></h2>
 <main><svg role="img" viewBox="0 0 700 620">
 <defs>
 <linearGradient id="metal"><stop stop-color="#191716"/><stop offset=".32" stop-color="currentColor"/><stop offset=".6" stop-color="#403d38"/><stop offset="1" stop-color="#131211"/></linearGradient>
 <pattern id="brush" width="3" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H3" stroke="currentColor" opacity=".35"/></pattern>
 <clipPath id="outline"><circle r="188"/><path d="M-63 -253H95V-190L119 -185 145 -115H-145L-119 -185 -92 -190Z M-145 115H145L119 185 100 190V253H-100V190L-119 185Z M180 -28H211Q225 -28 225 0T211 28H180Z"/></clipPath>
 </defs>
 <g fill="none" stroke="currentColor" opacity=".3"><circle cx="235" cy="311" r="230"/><circle cx="582" cy="311" r="98"/><path stroke-dasharray="6 5" d="M0 311H690M235 38V579M582 50V575"/></g>
 <g transform="translate(235 311) scale(.93)">
 <g clip-path="url(#outline)"><image data-source="true-trio.webp" width="1683" height="935" y="-381"/></g>
 <circle r="187" stroke="currentColor" fill="none"/>
 <text class="model" text-anchor="middle" y="65" font-family="Arial" font-size="9.5" font-weight="600" letter-spacing="2"></text></g>
 <g transform="translate(582 311)" stroke="currentColor" fill="url(#metal)">
 <path class="strap" d="M-10 -164Q-6 -206 23 -235H43Q14 -200 12 -164Z M-10 164Q-6 206 23 235H43Q14 200 12 164Z"/>
 <path d="M-30 -151Q-15 -189 13 -197L25 -182 14 -135V135L25 182 13 197Q-15 189 -30 151Z"/>
 <rect x="-41" y="-145" width="11" height="290" rx="5"/><rect x="14" y="-137" width="15" height="274" rx="7"/>
 <rect x="-29" y="-149" width="42" height="298" fill="url(#brush)"/>
 <circle r="25"/><circle r="21" fill="#211e19"/><circle r="19" fill="url(#brush)"/>
 <circle r="18" fill="currentColor" stroke="none"/>
 <path fill="#211e19" stroke="none" fill-rule="evenodd" d="M-7 11V-11H1C10 -11 11 0 5 2L10 11H6L1 3H-3.5V11ZM-3.5 -8V0H1C6.5 0 6.5 -8 1 -8Z"/>
 </g>
 <g class="measure" fill="currentColor" text-anchor="middle" font-size="23" font-style="italic">
 <g stroke="currentColor" fill="none">${['M61 311V33','M409 311V33','M61 43H409','M541 165V33','M611 165V33','M541 43H611','M71 39L61 43 71 47M399 39L409 43 399 47M551 39L541 43 551 47M601 39L611 43 601 47'].map(d=>'<path pathLength="1" d="'+d+'"/>').join('')}</g>
 <text x="235" y="24">Diameter</text><text x="576" y="24">Thickness</text></g>
 <g fill="currentColor" font-family="Arial" font-size="18" letter-spacing="4" text-anchor="middle"><text x="235" y="605">FRONT</text><text x="582" y="605">PROFILE</text></g>
 </svg><div class="spec">${rows.map(([title,...items],i)=>`<details ${i===1?'open':''}><summary>${title}</summary><dl>${items.map(([label,value])=>`<div><dt>${label}</dt><dd>${value??pending}</dd></div>`).join('')}</dl></details>`).join('')}</div></main></article>`
 const q=s=>root.querySelector(s)
 function sync(){
  const i=data.findIndex(d=>d.img===source.dataset.finish)
  if(i<24||i>26)return
  const k=i-24,{name,desc}=data[i]
  const [dial,finish,strap]=desc.split(' · ')
  host.style.setProperty('--tone',['#e9c692','#d5d6d7','#adb7c5'][k])
  if(nearby)host.style.setProperty('--grain','url(true-assets/'+['','stone-','onyx-'][k]+'grain.webp)')
  q('span').textContent=name
  q('svg').setAttribute('aria-label',name+' front and profile illustrations showing case diameter and thickness')
  q('image').setAttribute('x',-[808,308,1329][k])
  q('.model').textContent=name.toUpperCase()
  q('.model').setAttribute('fill',k?'white':'#21180e')
  q('.strap').setAttribute('fill',['#60361a','#343435','#141415'][k])
  ;[finish,dial,strap].forEach((v,j)=>q('details:nth-child('+(j+2)+') dd').textContent=v)
 }
 let nearby=false
 new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  nearby=true;q('image[data-source]').setAttribute('href','true-trio.webp')
  observer.disconnect()
  sync()
 },{rootMargin:'1200px 0px'}).observe(host)
 new MutationObserver(sync).observe(source,{attributes:true,attributeFilter:['data-finish']})
 sync()
 new IntersectionObserver(([e],observer)=>{if(e.isIntersecting){q("article").classList.add("shown");observer.disconnect()}}).observe(host)
})()

;
(()=>{
 const host=document.getElementById('trueWord')
 const root=host.attachShadow({mode:'open'})
 const commitments=[
 ['Warranty','We stand behind what we make.',238],
 ['Delivery','From our hands to yours.',616],
 ['Returns','Time to decide.',975],
 ['Aftercare','We’re here beyond the purchase.',1361]
 ]
 root.innerHTML=`<style>
 :host{font:16px/1.35 Georgia,serif;letter-spacing:normal;color:#fff4df;text-align:center;background:#090807}
 *{box-sizing:border-box}
 .hero{position:relative;overflow:hidden;mask-image:linear-gradient(transparent,#000 12% 96%,transparent);aspect-ratio:1586/456}
 img{display:block;width:100%}
 .hero:after{content:'';position:absolute;inset:0 38%;background:linear-gradient(112deg,transparent 43%,#ffdf9b40,transparent 57%) 100% 0/300% 100%;mix-blend-mode:screen;animation:sheen 9s infinite ease-in-out paused;mask-image:radial-gradient(ellipse,black 42%,transparent 74%)}
 :host(.visible) .hero:after{animation-play-state:running}
 @keyframes sheen{0%,12%{background-position:100% 0}58%,100%{background-position:0 0}}
 @media(prefers-reduced-motion:reduce){.hero:after{animation:none;background:none}}
 h2{font:normal clamp(48px,6.5vw,108px)/1 Georgia;letter-spacing:-.055em;margin:0}
 p{font:italic clamp(20px,2.15vw,35px)/1.3 Georgia;margin:.4em 4% 1em;text-wrap:balance}
 main{margin:0 4%;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #d7b98499;padding:2vw 0 4vw;gap:24px 0}
 details+details{border-left:1px solid #d7b98477}
 summary{list-style:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 7%}
 summary::-webkit-details-marker{display:none}
 .symbol{width:min(100%,190px);aspect-ratio:220/122;background:var(--shield,none) var(--pos) 75.75%/721% auto;mask-image:radial-gradient(ellipse,#000 63%,transparent 84%)}
 strong{font:normal clamp(22px,2.6vw,42px)/1 Georgia}
 span{font:16px/1.4 Arial;min-height:2.8em;text-wrap:balance}
 small{font:13px Arial;letter-spacing:.12em;color:#edca94;text-transform:uppercase}
 small:after{content:' +'}
 [open] small:after{content:' −'}
 .policy{margin-top:16px;color:#e0d3bd;font-style:italic}
 @media(max-width:850px){
 .hero{aspect-ratio:2.1}
 .hero img{width:165%;margin-left:-32.5%}
 .hero:after{inset:0 30%}
 main{grid-template-columns:repeat(2,1fr);padding:24px 0}
 details:nth-child(3){border:0}
 summary{padding:0 4%}
 span{font-size:14px;min-height:3em}
 small{font-size:12px;letter-spacing:.06em}
 }
 @media(max-width:480px){.hero{aspect-ratio:1.48}.hero img{width:234%;margin-left:-67%}.hero:after{inset:0 22%}p{font-size:18px}span{min-height:4.2em}}
 </style>
 <div class="hero"><img src="true-assets/word.webp" loading="lazy" alt="Champagne-gold RAVERO shield with a mineral vein and the red Signal"></div>
 <h2>Our Word.</h2><p>Our name is on the dial. Our word is behind it.</p>
 <main>${commitments.map(([name,copy,x])=>`<details><summary><i aria-hidden="true" class="symbol" style="--pos:${(x-110)/1366*100}%"></i><strong>${name}</strong><span>${copy}</span><small>View ${name}</small></summary><div class="policy">To be confirmed</div></details>`).join('')}</main>`
 new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  host.style.setProperty('--shield','url(true-assets/word.webp)')
  observer.disconnect()
 },{rootMargin:'1200px 0px'}).observe(host)
 new IntersectionObserver(([e])=>host.classList.toggle('visible',e.isIntersecting)).observe(host)
})()

;
(()=>{
 const host=document.getElementById('trueImperfect')
 const root=host.attachShadow({mode:'open'})
 root.innerHTML="<style>\n*{box-sizing:border-box}:host{letter-spacing:normal;text-align:left;margin:0;background:#0c0b09;color:#fff9f0;font:15px Arial;--gold:#e1bf91}main{max-width:1840px;margin:auto;padding:0 5vw;display:grid;grid-template-rows:90px 1fr 178px;height:calc(100svh - var(--true-clear,0px));min-height:660px}header,footer,nav,.row{display:flex;align-items:center;justify-content:space-between}small,button,.tag{font:11px Arial;letter-spacing:.19em;text-transform:uppercase;color:var(--gold)}strong{font:24px Georgia;letter-spacing:.22em;text-align:center}strong small{display:block;font-size:10px;letter-spacing:.45em;margin-top:4px}header{border-bottom:1px solid #ffffff21}section{position:relative;isolation:isolate;overflow:hidden;background:#0c0b09;display:flex;align-items:center}canvas{width:71%;height:100%;position:absolute;right:0;top:0;touch-action:pan-y;cursor:crosshair;mask-image:linear-gradient(90deg,transparent,#000 34%);z-index:-1}article{pointer-events:none;padding-left:3%}h1{font:normal clamp(54px,min(6.3vw,10svh),112px)/.99 Georgia;letter-spacing:-.06em;margin:24px 0 42px}i{color:var(--gold)}h2{font:italic clamp(22px,2vw,37px) Georgia;margin:0 0 14px}#step{display:inline-block;min-width:32px}#hint{color:#d4c9ba;font-size:14px}footer{flex-direction:column;justify-content:center;gap:16px}nav,.row,.track{width:min(920px,90%)}button{border:none;cursor:pointer;background:none;color:#c3b8ab;padding:10px 0;font-size:10px;letter-spacing:.14em}button[aria-current=true],button:hover{color:#f2cb94}.track{position:relative;height:44px;--x:0%}.track:before{content:\"\";position:absolute;top:21px;height:1px;background:linear-gradient(to right,var(--gold) var(--x),#635440 var(--x));width:100%}input{appearance:none;position:absolute;inset:0 -22px;margin:0;width:calc(100% + 44px);height:44px;background:transparent;cursor:grab;touch-action:none;z-index:2;opacity:.001}input::-webkit-slider-thumb{appearance:none;width:44px;height:44px}input::-moz-range-thumb{width:44px;height:44px;border:0}.track:focus-within b{outline:1px solid #d4bb94;outline-offset:5px}b{position:absolute;left:var(--x);width:44px;height:44px;translate:-50% 0;border-radius:50%;background:linear-gradient(125deg,#a37642,#ffeccc 45%,#c1935e 88%);box-shadow:0 0 28px #ffc47544,inset 0 0 0 1px #ffe9c1;display:grid;place-items:center}b:before{content:\"\";width:12px;height:4px;border-radius:5px;background:#ba1022}b:after{content:\"\";position:absolute;width:5px;height:5px;border-radius:50%;background:#ba1022;box-shadow:22px 0 #ba1022;left:8.5px}nav{margin-top:-14px}nav button{position:relative;flex:1}nav button:first-child{text-align:left}nav button:last-child{text-align:right}.row button{font:14px Arial;letter-spacing:0;text-transform:none}.track span{position:absolute;top:18px;left:var(--p);translate:-50% 0;width:7px;height:7px;background:#ae916b;border-radius:50%}\n@media(max-width:800px){main{grid-template-rows:64px 1fr 154px;min-height:620px}strong{font-size:17px}strong small{font-size:8px}small,.tag{font-size:9px}section{align-items:start}article{padding:0;display:contents}canvas{width:100%;height:calc(100% - 126px);top:55px;mask-image:linear-gradient(transparent,#000 10% 94%,transparent)}h1{position:absolute;top:12px;font-size:clamp(26px,8.6vw,48px);margin:0;white-space:nowrap;width:100%;text-align:center}br{display:none}.tag,h2,#hint{position:absolute;text-align:center;width:100%;bottom:61px}h2{font-size:22px;margin:0;bottom:27px}#hint{bottom:4px;font-size:12px}nav button{font-size:8px;letter-spacing:.04em}footer{gap:12px}.row button{font-size:12px}#step{min-width:23px}}\n</style>\n<main aria-label=\"Perfectly Imperfect\"><header><strong>RAVERO<small>LONDON</small></strong><small>True Sand\u3000 /\u3000 Real Over Perfect</small></header>\n<section><canvas tabindex=\"0\" aria-label=\"True Sand. Move light with your pointer or arrow keys.\"></canvas><article><div class=\"tag\"><span id=\"step\">01</span> /\u3000<span id=\"name\">The surface</span></div><h1>Perfectly <br><i>Imperfect.</i></h1><h2>Look closer.</h2><div id=\"hint\">Slide to explore the dial texture.</div></article></section>\n<footer><div class=\"row\"><small id=\"prompt\">Slide to discover</small><button id=\"reset\">\u21ba\u3000Explore again</button></div><div class=\"track\"><input type=\"range\" min=\"0\" max=\"1000\" value=\"0\" aria-label=\"Slide to discover\"><b></b></div><nav></nav></footer></main>\n"
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return
  observer.disconnect()
  mount()
 },{rootMargin:'900px 0px'})
 observer.observe(host)
 function mount(){

const $=s=>root.querySelector(s), c=$('canvas'),ctx=c.getContext('2d'),bar=$('input'),track=$('.track')
const names=['Surface','Difference','Character','Revelation','Whole'],copy=['Look closer.','Notice the differences.','Each mark adds character.','Just like you.','Real Over Perfect.']
const closer=document.getElementById('trueCloser')
const finishes={
 'true-sand':{name:'True Sand',offset:0,grain:'grain',macro:'texture'},
 'true-stone':{name:'True Stone',offset:-500,grain:'stone-grain',macro:'stone',light:'218,231,248',exposure:1.24},
 'true-onyx':{name:'True Onyx',offset:521,grain:'onyx-grain',macro:'onyx',light:'225,234,255',exposure:.69}
}
let images,finish,request=0
let w,h,p=0,target=0,frame=0,ready=false,stage=-1,lx=.42,ly=.4,x=lx,y=ly,last=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let near=false,dirty=false,trackPosition=-1
function scheduleRender(){
 if(near&&ready&&dirty&&!frame&&!document.hidden)frame=requestAnimationFrame(render)
}
function queue(){dirty=true;scheduleRender()}
new IntersectionObserver(([entry])=>{
 near=entry.isIntersecting
 if(!near&&frame){cancelAnimationFrame(frame);frame=0}
 scheduleRender()
},{rootMargin:'240px 0px'}).observe(c)
document.addEventListener('visibilitychange',scheduleRender)
function go(t){target=t;bar.value=t*1000;queue()}
names.forEach((s,i)=>{let a=document.createElement('button');a.textContent=s;a.onclick=()=>go(i/4);$('nav').append(a);track.insertAdjacentHTML('afterbegin','<span style="--p:'+i*25+'%"></span>')})
bar.oninput=()=>go(+bar.value/1000)
const replay=()=>{lx=.42;ly=.4;go(0)}
function light(e){let r=c.getBoundingClientRect();lx=(e.clientX-r.left)/r.width;ly=(e.clientY-r.top)/r.height;queue()}
c.onpointerdown=light;c.onpointermove=light
c.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();lx=clamp(lx+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.07);ly=clamp(ly+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.07);queue()}
function resize(){if(!c.clientWidth||!c.clientHeight)return;let r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);const width=Math.round(r.width*d),height=Math.round(r.height*d)
 if(w!==width)w=c.width=width
 if(h!==height)h=c.height=height
 queue()}
new ResizeObserver(resize).observe(c)
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=(a,b)=>{let t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
const feather=document.createElement('canvas')
function soften(){
 const image=images[1],W=feather.width=1086,H=feather.height=1448,brush=feather.getContext('2d')
 if(finish.offset)brush.drawImage(image,543,0,543,724,0,0,W,H)
 else brush.drawImage(image,0,0)
 brush.globalCompositeOperation='destination-in'
 for(const grad of [brush.createLinearGradient(0,0,W,0),brush.createLinearGradient(0,0,0,H)]){
 grad.addColorStop(0,'transparent');grad.addColorStop(.15,'black');grad.addColorStop(.79,'black');grad.addColorStop(1,'transparent')
 brush.fillStyle=grad;brush.fillRect(0,0,W,H)
 }
}
const outline=new Path2D('M731 154 Q745 74 789 72 L940 74 Q979 74 995 198 L1007 202 L1012 254 L1009 260 L1013 279 L1019 282 L1022 329 L1014 332 L1017 359 L1030 360 Q1049 374 1034 425 L1016 430 L1013 489 L1002 497 Q976 786 926 788 L762 788 Q717 789 699 616 L675 603 L638 471 Q597 370 638 291 L704 168 Z M918 157 Q952 19 983 209 L959 211 L945 169 Z M702 556 L702 576 L743 572 Z')
function render(now){
 frame=0
 if(!ready||!near||document.hidden)return
 dirty=false
 let f=reduced.matches?1:1-Math.exp(-Math.min(32,now-last)/85);last=now
 p+=(target-p)*f;x+=(lx-x)*f;y+=(ly-y)*f
 if(Math.abs(target-p)<.0002)p=target
 let i=Math.round(p*4)
 if(i!==stage){stage=i;$('#step').textContent='0'+(i+1);$('#name').textContent='The '+names[i];$('h2').textContent=copy[i];$('#hint').textContent=i===4?'Move your finger or cursor across the watch.':'Slide to explore the dial texture.';$('#prompt').textContent=i===4?'Move the light':'Slide to discover';$('nav').childNodes.forEach((a,j)=>a.setAttribute('aria-current',j===i));bar.setAttribute('aria-valuetext',names[i])}
 if(trackPosition!==p){trackPosition=p;track.style.setProperty('--x',p*100+'%')}
 const [grain,macro,gold,watch]=images,portrait=w/h<1.15, cx=w*(portrait?.5:.62),cy=h*.5
 ctx.fillStyle='#110d08';ctx.fillRect(0,0,w,h)
 let a=smooth(.24,.46),b=smooth(.50,.635),z=smooth(.40,.99)
 if(a<1){let s=Math.max(w/grain.width,h/grain.height)*(2.4-1.22*smooth(0,.42));ctx.drawImage(grain,-(grain.width*s-w)*smooth(0,.35),-(grain.height*s-h)*.5,grain.width*s,grain.height*s)}
 const final=Math.min(h/905,w/490),scale=final*Math.exp(Math.log(9.4)*(1-z)),ax=cx-(808-692)*scale*smooth(.49,.755),ay=cy-46*scale*smooth(.7,1)
 if(a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle="#080603";ctx.fillRect(0,0,w,h);ctx.globalAlpha=a*b;ctx.drawImage(gold,cx-w*.63,0,1.26*w,h)
 ctx.globalAlpha=a;ctx.translate(ax,ay);ctx.scale(scale,scale);ctx.translate(-692,-381)
 let shadow=ctx.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'#000');shadow.addColorStop(1,'transparent');ctx.save();ctx.translate(846,790);ctx.scale(250,30);ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore()
 ctx.clip(outline,'evenodd');ctx.drawImage(watch,-finish.offset,0);ctx.fillStyle=finish.offset?'#fafafa':'#151515';ctx.textAlign='center';ctx.font='600 9.5px Arial';ctx.letterSpacing='1.995px';ctx.fillText(finish.name.toUpperCase(),808,446);ctx.restore()
 if(b<1){ctx.save();ctx.globalAlpha=a*(1-b);ctx.translate(ax,ay);ctx.scale(scale/6.45,scale/6.45);ctx.drawImage(feather,-551,-671);ctx.restore()}
 }
 let X=w*x+(.17*Math.sin(p*6.28))*w,Y=h*y
 ctx.save();ctx.translate(X,Y);ctx.rotate(-.43);ctx.scale(Math.min(w,h)*(finish.macro==="onyx"?.21:finish.offset?.48:.37),h*.93)
 if(finish.offset){
  const gleam=ctx.createRadialGradient(0,0,0,0,0,1.8)
  const intensity=finish.macro==='onyx' ? .35+.65*smooth(0,.75) : 1
  gleam.addColorStop(0,'rgba('+finish.light+','+.22*intensity+')')
  gleam.addColorStop(.48,'rgba('+finish.light+','+.035*intensity+')')
  // Fade the silver into shadow without leaving a second bright band.
  if(intensity<1){
   const blend=smooth(0,.75)
   gleam.addColorStop(.481,'rgba('+[1+224*blend,4+230*blend,9+246*blend].join(',')+','+.035*intensity*blend+')')
  }
  gleam.addColorStop(1,'rgba(1,4,9,.46)')
  ctx.fillStyle=gleam;ctx.fillRect(-20,-20,40,40);ctx.restore()
 }else{
 let g=ctx.createRadialGradient(0,0,0,0,0,1.8);g.addColorStop(0,'rgba(255,218,156,.23)');g.addColorStop(.4,'rgba(255,221,177,.05)');g.addColorStop(.64,'rgba(12,6,1,.06)');g.addColorStop(1,'rgba(9,5,2,.43)');ctx.fillStyle=g;ctx.fillRect(-20,-20,40,40);ctx.restore()
 }
 if(target!==p||Math.abs(lx-x)+Math.abs(ly-y)>.0004)queue()
}
async function prepare(){
 const selected=finishes[closer.dataset.finish]||finishes['true-sand']
 const token=++request
 ready=false
 stage=-1
 host.setAttribute('aria-label','Perfectly Imperfect — '+selected.name)
 $('header>small').textContent=selected.name+'　 /　 Real Over Perfect'
 c.setAttribute('aria-label',selected.name+'. Move light with your pointer or arrow keys.')
 c.style.visibility='hidden'
 $('#hint').textContent='Loading '+selected.name+'…'
 const assets=['true-assets/'+selected.grain+'.webp','true-assets/'+selected.macro+'.webp','true-assets/gold.webp','true-trio.webp'].map(src=>{const img=new Image();img.src=src;return img})
 try{
  await Promise.all(assets.map(img=>img.decode()))
  if(token!==request)return
  if(selected.offset){
   const backdrop=document.createElement('canvas'),gold=assets[2]
   backdrop.width=gold.width;backdrop.height=gold.height
   const brush=backdrop.getContext('2d')
   brush.filter='grayscale(1) brightness('+selected.exposure+')'
   brush.drawImage(gold,0,0)
   assets[2]=backdrop
  }
  finish=selected;images=assets
  $('#reset').onclick=replay;$('#reset').textContent='↺　Explore again'
  soften();ready=true;resize();c.style.visibility=''
 }catch{
  if(token!==request)return
  $('#hint').textContent='The images could not load.'
  $('#reset').textContent='Try again'
  $('#reset').onclick=prepare
 }
}
new MutationObserver(prepare).observe(closer,{attributes:true,attributeFilter:['data-finish']})
prepare()
 }
})()

;
(()=>{
const host=document.querySelector('#liveGMT')
let visible=false,refresh
const purchase=document.getElementById('meridianYours')
const nearby=new Set()
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting)nearby.add(entry.target)
  else nearby.delete(entry.target)
 }
 visible=nearby.size>0
 if(visible&&!refresh)mount()
 refresh?.()
},{rootMargin:'600px'})
observer.observe(host)
observer.observe(purchase)
function mount(){
 const root=host.attachShadow({mode:'open'})
 root.innerHTML="<style>\n*{box-sizing:border-box}.demo{margin:0;background:#03070d;color:#faf8f4;font:15px Arial,sans-serif;text-align:center;--gold:#e7c695;color-scheme:dark}header{display:flex;align-items:center;justify-content:space-between;margin:0 5%;height:64px;border-bottom:1px solid #ffffff20}b{font:21px Georgia;letter-spacing:4px}b:first-letter{color:#ef3035}b small{display:block;font:9px Arial;letter-spacing:5px}label,header span,section small{font:11px Arial;letter-spacing:.2em;color:var(--gold);text-transform:uppercase}h1,h2{font:normal clamp(36px,5vw,76px)/1.03 Georgia;letter-spacing:-.05em;margin:0}h1{padding-top:22px}em{color:var(--gold)}p{color:#bac4d0;margin:12px 0;line-height:1.45}\nmain{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at center,#0c1e36,transparent 73%)}.map{position:absolute;top:61%;transform:translate(-50%,-50%);left:50%;width:min(100%,1520px);z-index:-1;mask-image:linear-gradient(transparent,black 28% 72%,transparent)}.map image{opacity:.69}#route{filter:drop-shadow(0 0 4px #fda847);stroke:var(--gold);stroke-width:2;fill:none}circle.pin{fill:#fff5d8;stroke:#fcad45;stroke-width:3;filter:drop-shadow(0 0 8px orange)}\nbutton,select{font:inherit;color:inherit;background:none;cursor:pointer;border:0}button:focus-visible,select:focus-visible{outline:2px solid var(--gold)}#watch{padding:0;display:block;margin:auto;height:clamp(350px,51svh,650px);width:100%;overflow:hidden;position:relative;filter:drop-shadow(0 9px 16px #000)}#watch svg{height:100%;transition:transform .7s;clip-path:url(#shape)}#watch.zoom svg{transform:translateY(10%) scale(1.8)}#gmt{transform-origin:0 0;transform-box:view-box;transition:transform 1.15s cubic-bezier(.25,.8,.25,1)}#watch span{position:absolute;bottom:5%;right:6%;background:#050914cc;padding:10px;font-size:13px;border:1px solid #ffffff28;border-radius:30px}\nsection{display:flex;justify-content:center;align-items:center;gap:32px;margin:0 auto;max-width:810px;padding:18px 12px;border-block:1px solid #ffffff24;background:#030810c9}article{width:36%}select{font:26px Georgia;padding:5px 2px;max-width:100%;text-align:center}option{background:#101723}output{display:block;font:36px Georgia;font-variant-numeric:tabular-nums}#swap{height:46px;width:46px;border-radius:50%;border:1px solid #e7c69577;color:var(--gold);font-size:23px}#swap:hover{background:#ffffff12}#diff{color:var(--gold);font-size:15px}#explain{color:white;border-bottom:1px solid #e7c69588;padding:6px}footer{margin:18px auto 30px;font-size:13px;color:#9ca9bb;line-height:1.6;padding:0 15px}#lesson{max-width:530px;margin:10px auto;padding:0 16px}h2{font-size:29px;margin:24px auto}\n@media(max-width:700px){header{height:53px}header span,label{font-size:9px}b{font-size:17px}h1{font-size:8.2vw}p{font-size:13px}#watch{height:43svh;min-height:273px}.map{width:100%;height:80%}section{gap:4px;padding:12px 0}article{width:40%}#swap{flex:none}select{font-size:21px}output{font-size:28px}#watch span{font-size:11px;right:2%;padding:6px}h2{font-size:23px}}\n@media(prefers-reduced-motion:reduce){#watch svg,#gmt{transition:none}}\n#today,#there{font-size:13px;color:#bac4d0;margin-top:5px}#date{font-variant-numeric:tabular-nums}</style><div class=\"demo\">\n<header><b>RAVERO<small>LONDON</small></b><span>Meridian Atlantic　 /　 GMT</span></header>\n<main><h1>Two Places. <em>One Moment.</em></h1><p>Live time · Choose two cities. Follow the red hand.</p>\n<svg class=\"map\" viewBox=\"0 0 1774 887\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><image href=\"meridian-assets/demo-0.webp\" width=\"1774\" height=\"887\"/><path id=\"route\" pathLength=\"1\"/><circle class=\"pin\" id=\"start\" r=\"7\"/><circle class=\"pin\" id=\"end\" r=\"7\"/></svg>\n<button id=\"watch\" aria-label=\"Zoom Meridian Atlantic dial\" aria-pressed=\"false\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 526 887\"><defs><clipPath id=\"shape\" clipPathUnits=\"objectBoundingBox\"><path transform=\"scale(.00190114 .0011274)\" d=\"M153 150 Q164 65 181 46 Q195 22 280 23 Q365 22 378 44 Q394 71 399 151 Q415 153 413 212 L403 218 Q449 292 456 364 Q489 350 489 399 Q489 445 456 435 Q447 510 409 565 Q396 823 369 829 Q350 847 191 836 Q155 832 140 656 L118 648 L85 535 Q-9 395 84 249 Q116 197 131 157Z\"/></clipPath>\n<image id=\"original\" href=\"meridian-assets/demo-1.webp\" width=\"526\" height=\"887\"/>\n<clipPath id=\"shaft\"><path d=\"M234 395L127 494L144 512L247 406Z\"/></clipPath>\n<clipPath id=\"tail\"><path d=\"M251 380L277 351L288 361L266 379L259 383Z\"/></clipPath>\n<linearGradient id=\"metal\"><stop stop-color=\"#767675\"/><stop offset=\".55\" stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#989c9f\"/></linearGradient>\n<linearGradient id=\"red\"><stop stop-color=\"#ab0000\"/><stop offset=\".5\" stop-color=\"#ff3737\"/><stop offset=\"1\" stop-color=\"#c00\"/></linearGradient></defs>\n<use href=\"#original\"/>\n<defs>\n<radialGradient id=\"navy\"><stop stop-color=\"#000b15\"/><stop offset=\".76\" stop-color=\"#001222\"/><stop offset=\"1\" stop-color=\"#000c1a\"/></radialGradient>\n<linearGradient id=\"faceMetal\"><stop stop-color=\"#9a9794\"/><stop offset=\".44\" stop-color=\"#fff\"/><stop offset=\".51\" stop-color=\"#aaa8a7\"/><stop offset=\"1\" stop-color=\"#605c5b\"/></linearGradient>\n<linearGradient id=\"rings\" x2=\".75\" y2=\"1\"><stop stop-color=\"#968982\"/><stop offset=\".5\" stop-color=\"#3a383b\"/><stop offset=\"1\" stop-color=\"#77716e\"/></linearGradient>\n<radialGradient id=\"signal\"><stop stop-color=\"#f33\"/><stop offset=\"1\" stop-color=\"#cb0000\"/></radialGradient></defs>\n<path d=\"M351 332L376 323L385 329L364 347Z M130 496L150 477L161 491L140 508Z\" fill=\"#000e1c\"/>\n<g transform=\"translate(249 392)\">\n<circle r=\"137.5\" fill=\"url(#navy)\"/>\n<g stroke=\"url(#rings)\" fill=\"none\" stroke-width=\".85\"><circle r=\"136\"/><circle r=\"110\"/><circle r=\"83\" opacity=\".46\"/><circle r=\"54\" opacity=\".36\"/></g>\n<path d=\"M-110 0H110M0 -110V-80M0 -42V58M0 70V110\" stroke=\"#857e7a\" stroke-width=\".75\" opacity=\".67\"/>\n<g text-anchor=\"middle\" font-family=\"Arial\" font-size=\"17.5\" font-weight=\"600\" fill=\"#f9f7f4\">\n<text transform=\"rotate(0) translate(0 -123) rotate(0)\" y=\"6\">24</text><text transform=\"rotate(30) translate(0 -123) rotate(0)\" y=\"6\">2</text><text transform=\"rotate(60) translate(0 -123) rotate(0)\" y=\"6\">4</text><text transform=\"rotate(90) translate(0 -123) rotate(0)\" y=\"6\">6</text><text transform=\"rotate(120) translate(0 -123) rotate(180)\" y=\"6\">8</text><text transform=\"rotate(150) translate(0 -123) rotate(180)\" y=\"6\">10</text><text transform=\"rotate(210) translate(0 -123) rotate(180)\" y=\"6\">14</text><text transform=\"rotate(240) translate(0 -123) rotate(180)\" y=\"6\">16</text><text transform=\"rotate(270) translate(0 -123) rotate(0)\" y=\"6\">18</text><text transform=\"rotate(300) translate(0 -123) rotate(0)\" y=\"6\">20</text><text transform=\"rotate(330) translate(0 -123) rotate(0)\" y=\"6\">22</text>\n<text y=\"160\">12</text>\n<text font-family=\"Georgia,serif\" y=\"-60\" font-size=\"19\" font-weight=\"400\" letter-spacing=\"1.6\">RAVERO</text>\n<text y=\"-46\" font-size=\"10\" letter-spacing=\"2\">LONDON</text>\n<text y=\"66\" font-size=\"10\" letter-spacing=\"2.1\">MERIDIAN</text>\n<rect x=\"-17\" y=\"102\" width=\"34\" height=\"37\" fill=\"url(#metal)\" stroke=\"black\"/><rect x=\"-14\" y=\"105\" width=\"28\" height=\"31\" fill=\"#090808\" stroke=\"#625e5e\"/>\n<text y=\"130\" id=\"date\" font-size=\"23\" font-weight=\"400\"></text></g>\n<g fill=\"url(#signal)\"><circle cy=\"-98\" cx=\"-23\" r=\"4.5\"/><rect x=\"-12\" y=\"-102\" width=\"24\" height=\"8\" rx=\"4\"/><circle cy=\"-98\" cx=\"23\" r=\"4.5\"/></g>\n<g style=\"filter:drop-shadow(1px 2px 1.5px #000b)\"><g id=\"gmt\" style=\"transform:rotate(287.25deg)\">\n<path d=\"M-1.35 0L-1.15 -94H1.15L1.35 0Z\" fill=\"url(#metal)\"/>\n<path fill-rule=\"evenodd\" fill=\"url(#red)\" d=\"M0 -113 L8 -90 L0 -93 L-8 -90Z M0 -104L-3.4 -95L0 -96L3.4 -95Z\"/>\n<path d=\"M-7 -91L0 -112\" stroke=\"#ff9585\" stroke-width=\".65\"/>\n</g><g id=\"hour\"><path fill=\"#393838\" stroke=\"#111\" stroke-width=\"1\" d=\"M0 -101 L6 -89 L6 1 L0 10 L-6 1 L-6 -89Z\"/><path fill=\"url(#faceMetal)\" d=\"M0 -101 L6 -89 L6 1 H-6 V-89Z\"/><path fill=\"#fff\" d=\"M0 -99 L.6 -89 V-4 H-.5Z\"/></g><g id=\"minute\"><path fill=\"#393838\" stroke=\"#111\" stroke-width=\"1\" d=\"M0 -144 L4.6 -132 L4.6 1 L0 10 L-4.6 1 L-4.6 -132Z\"/><path fill=\"url(#faceMetal)\" d=\"M0 -144 L4.6 -132 L4.6 1 H-4.6 V-132Z\"/><path fill=\"#fff\" d=\"M0 -142 L.6 -132 V-4 H-.5Z\"/></g><circle r=\"10\" fill=\"url(#metal)\" stroke=\"#333\"/><g id=\"seconds\" transform=\"rotate(226.3)\"><path fill=\"url(#metal)\" d=\"M0 -172L1 0L2 38L0 42L-2 38L-1 0Z\"/><path d=\"M0 -171V37\" stroke=\"#fbfafa\" stroke-width=\".7\"/></g>\n<circle r=\"6.3\" fill=\"url(#metal)\" stroke=\"#545453\"/><circle r=\"2.6\" fill=\"#313236\"/></g></svg><span>＋ Zoom</span></button></main>\n<section><article><label for=\"local\">Local time</label><br><select id=\"local\"></select><output id=\"here\"></output><div id=\"today\"></div></article><button id=\"swap\" aria-label=\"Swap cities\">⇄</button><article><label for=\"away\">Home time</label><br><select id=\"away\"></select><output id=\"second\"></output><div id=\"there\"></div></article></section>\n<p id=\"diff\" aria-live=\"polite\"></p><button id=\"explain\" aria-expanded=\"false\">How to read the GMT hand　＋</button>\n<p id=\"lesson\" hidden>The red hand circles the dial once a day. Read its tip against the inner 24-hour scale. At the top, 24 means midnight. At the bottom, 12 means noon.</p>\n<h2>Where you are. <em>Where your heart is.</em></h2>\n<footer>Interactive illustration of an analogue GMT watch.<br>Live times use your device clock. City selection is a feature of this demonstration.</footer>\n</div>"
 refresh=run
 
const cities={London:['Europe/London',140,301],Paris:['Europe/Paris',181,345],Berlin:['Europe/Berlin',282,302],Dubai:['Asia/Dubai',770,538],Karachi:['Asia/Karachi',874,550],Colombo:['Asia/Colombo',1000,728],Delhi:['Asia/Kolkata',977,490],Bangkok:['Asia/Bangkok',1226,626],Singapore:['Asia/Singapore',1288,779],'Hong Kong':['Asia/Hong_Kong',1379,550],Seoul:['Asia/Seoul',1518,427],Tokyo:['Asia/Tokyo',1640,442],

 'New York':['America/New_York'],'Los Angeles':['America/Los_Angeles'],
 Toronto:['America/Toronto'],Sydney:['Australia/Sydney'],Melbourne:['Australia/Melbourne'],
 Auckland:['Pacific/Auckland'],Doha:['Asia/Qatar',729,532],Riyadh:['Asia/Riyadh',673,540],
 Johannesburg:['Africa/Johannesburg'],'São Paulo':['America/Sao_Paulo']
}
const map=root.querySelector('.map')
const globe=document.createElementNS(map.namespaceURI,'g')
globe.setAttribute('stroke','#779cbc')
globe.setAttribute('fill','none')
globe.setAttribute('opacity','.45')
globe.innerHTML=Array.from({length:10},(_,i)=>'<ellipse cx="887" cy="444" rx="'+(82*(i+1))+'" ry="433"/>').join('')+
 Array.from({length:9},(_,i)=>'<path d="M70 '+(300+i*36)+' Q887 '+(-240+i*171)+' 1704 '+(300+i*36)+'"/>').join('')
map.prepend(globe)

const el=id=>root.getElementById(id),a=el('local'),b=el('away')

const closer=document.getElementById('meridianCloser')
const original=el('original')
const panel=document.createElementNS(original.namespaceURI,'svg')
panel.id='original'
panel.setAttribute('width',526)
panel.setAttribute('height',887)
original.replaceWith(panel)
original.removeAttribute('id')
panel.append(original)
const palettes={
 Atlantic:[91,'#000b15','#001222','#000c1a','#000e1c'],
 Polar:[614,'#fff5df','#f6e9d1','#e7d7bb','#ecdfc7'],
 Eclipse:[1139,'#101012','#1d1d1f','#111113','#19191b']
}
const mask=root.querySelector('path[d^="M351"]')
mask.insertAdjacentHTML('afterend','<defs><radialGradient id="blend"><stop offset=".975"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><circle id="fade" cx="249" cy="392" r="144" fill="url(#blend)"/><rect id="twelve" x="233" y="536" width="32" height="24" rx="7"/>')
function syncFinish(){
 const name=closer.dataset.finish?.split('-')[1]||'atlantic'
 const finish=name[0].toUpperCase()+name.slice(1)
 const label='Meridian '+finish
 const [x,...tones]=palettes[finish]
 const polar=finish==='Polar'
 const atlantic=finish==='Atlantic'
 panel.setAttribute('viewBox',x+' 0 526 887')
 original.setAttribute('x',atlantic?x:0)
 original.setAttribute('width',atlantic?526:1774)
 original.setAttribute('href',atlantic?'meridian-assets/demo-1.webp':'meridian-assets/frontal.webp')
 root.querySelector('header span').textContent=label+'　 /　 GMT'
 host.setAttribute('aria-label','Two Places. One Moment. Live '+label+' GMT demonstration')
 el('watch').setAttribute('aria-label','Zoom '+label+' dial')
 el('navy').querySelectorAll('stop').forEach((stop,i)=>stop.setAttribute('stop-color',tones[i]))
 mask.setAttribute('fill',tones[3])
 mask.style.display=''
 mask.setAttribute('fill',polar?'#ebddc3':tones[3])
 el('blend').querySelectorAll('stop').forEach(stop=>stop.setAttribute('stop-color',tones[3]))
 el('twelve').setAttribute('fill',polar?'#ecdec5':tones[3])
 for(const id of ['fade','twelve']) el(id).style.display=atlantic?'none':''
 el('date').parentNode.setAttribute('fill',polar?'#15181d':'#f9f7f4')
 el('date').setAttribute('fill','#f9f7f4')
 el('faceMetal').querySelectorAll('stop').forEach((stop,i)=>stop.setAttribute('stop-color',(polar?['#00132f','#005499','#003363','#000e27']:['#9a9794','#fff','#aaa8a7','#605c5b'])[i]))
 root.querySelectorAll('#hour path:last-child,#minute path:last-child').forEach(p=>p.setAttribute('fill',polar?'#1174b5':'#fff'))
 root.querySelectorAll('#gmt path:first-child,#seconds path:first-child').forEach(p=>p.setAttribute('fill',polar?'#233f60':'url(#metal)'))
}
new MutationObserver(syncFinish).observe(closer,{attributes:true,attributeFilter:['data-finish']})
syncFinish()
// Prefer browser zone data. The bundled zone.tab identifiers cover older browsers.
const {device,away}=window.meridianDefaults
const names={
 Calcutta:'Kolkata',Katmandu:'Kathmandu',Kiev:'Kyiv',Godthab:'Nuuk',Rangoon:'Yangon',
 Saigon:'Ho Chi Minh City',Asmera:'Asmara',Faeroe:'Faroe Islands',Truk:'Chuuk',Ponape:'Pohnpei',
 Sao_Paulo:'São Paulo',Bogota:'Bogotá',Reykjavik:'Reykjavík',St_Johns:"St. John’s",
 Curacao:'Curaçao',Cancun:'Cancún',DumontDUrville:"Dumont d’Urville",Enderbury:'Kanton',
 Coral_Harbour:'Atikokan',Ndjamena:'N’Djamena',Macau:'Macau',Macao:'Macau',Qatar:'Doha'
}
const zoneName=z=>{
 const key=z.split('/').pop()
 return names[key]||key.replaceAll('_',' ')
}
const zones=Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):'Europe/Andorra Asia/Dubai Asia/Kabul America/Antigua America/Anguilla Europe/Tirane Asia/Yerevan Africa/Luanda Antarctica/McMurdo Antarctica/Casey Antarctica/Davis Antarctica/DumontDUrville Antarctica/Mawson Antarctica/Palmer Antarctica/Rothera Antarctica/Syowa Antarctica/Troll Antarctica/Vostok America/Argentina/Buenos_Aires America/Argentina/Cordoba America/Argentina/Salta America/Argentina/Jujuy America/Argentina/Tucuman America/Argentina/Catamarca America/Argentina/La_Rioja America/Argentina/San_Juan America/Argentina/Mendoza America/Argentina/San_Luis America/Argentina/Rio_Gallegos America/Argentina/Ushuaia Pacific/Pago_Pago Europe/Vienna Australia/Lord_Howe Antarctica/Macquarie Australia/Hobart Australia/Melbourne Australia/Sydney Australia/Broken_Hill Australia/Brisbane Australia/Lindeman Australia/Adelaide Australia/Darwin Australia/Perth Australia/Eucla America/Aruba Europe/Mariehamn Asia/Baku Europe/Sarajevo America/Barbados Asia/Dhaka Europe/Brussels Africa/Ouagadougou Europe/Sofia Asia/Bahrain Africa/Bujumbura Africa/Porto-Novo America/St_Barthelemy Atlantic/Bermuda Asia/Brunei America/La_Paz America/Kralendijk America/Noronha America/Belem America/Fortaleza America/Recife America/Araguaina America/Maceio America/Bahia America/Sao_Paulo America/Campo_Grande America/Cuiaba America/Santarem America/Porto_Velho America/Boa_Vista America/Manaus America/Eirunepe America/Rio_Branco America/Nassau Asia/Thimphu Africa/Gaborone Europe/Minsk America/Belize America/St_Johns America/Halifax America/Glace_Bay America/Moncton America/Goose_Bay America/Blanc-Sablon America/Toronto America/Iqaluit America/Atikokan America/Winnipeg America/Resolute America/Rankin_Inlet America/Regina America/Swift_Current America/Edmonton America/Cambridge_Bay America/Inuvik America/Vancouver America/Creston America/Dawson_Creek America/Fort_Nelson America/Whitehorse America/Dawson Indian/Cocos Africa/Kinshasa Africa/Lubumbashi Africa/Bangui Africa/Brazzaville Europe/Zurich Africa/Abidjan Pacific/Rarotonga America/Santiago America/Coyhaique America/Punta_Arenas Pacific/Easter Africa/Douala Asia/Shanghai Asia/Urumqi America/Bogota America/Costa_Rica America/Havana Atlantic/Cape_Verde America/Curacao Indian/Christmas Asia/Nicosia Asia/Famagusta Europe/Prague Europe/Berlin Europe/Busingen Africa/Djibouti Europe/Copenhagen America/Dominica America/Santo_Domingo Africa/Algiers America/Guayaquil Pacific/Galapagos Europe/Tallinn Africa/Cairo Africa/El_Aaiun Africa/Asmara Europe/Madrid Africa/Ceuta Atlantic/Canary Africa/Addis_Ababa Europe/Helsinki Pacific/Fiji Atlantic/Stanley Pacific/Chuuk Pacific/Pohnpei Pacific/Kosrae Atlantic/Faroe Europe/Paris Africa/Libreville Europe/London America/Grenada Asia/Tbilisi America/Cayenne Europe/Guernsey Africa/Accra Europe/Gibraltar America/Nuuk America/Danmarkshavn America/Scoresbysund America/Thule Africa/Banjul Africa/Conakry America/Guadeloupe Africa/Malabo Europe/Athens Atlantic/South_Georgia America/Guatemala Pacific/Guam Africa/Bissau America/Guyana Asia/Hong_Kong America/Tegucigalpa Europe/Zagreb America/Port-au-Prince Europe/Budapest Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura Europe/Dublin Asia/Jerusalem Europe/Isle_of_Man Asia/Kolkata Indian/Chagos Asia/Baghdad Asia/Tehran Atlantic/Reykjavik Europe/Rome Europe/Jersey America/Jamaica Asia/Amman Asia/Tokyo Africa/Nairobi Asia/Bishkek Asia/Phnom_Penh Pacific/Tarawa Pacific/Kanton Pacific/Kiritimati Indian/Comoro America/St_Kitts Asia/Pyongyang Asia/Seoul Asia/Kuwait America/Cayman Asia/Almaty Asia/Qyzylorda Asia/Qostanay Asia/Aqtobe Asia/Aqtau Asia/Atyrau Asia/Oral Asia/Vientiane Asia/Beirut America/St_Lucia Europe/Vaduz Asia/Colombo Africa/Monrovia Africa/Maseru Europe/Vilnius Europe/Luxembourg Europe/Riga Africa/Tripoli Africa/Casablanca Europe/Monaco Europe/Chisinau Europe/Podgorica America/Marigot Indian/Antananarivo Pacific/Majuro Pacific/Kwajalein Europe/Skopje Africa/Bamako Asia/Yangon Asia/Ulaanbaatar Asia/Hovd Asia/Macau Pacific/Saipan America/Martinique Africa/Nouakchott America/Montserrat Europe/Malta Indian/Mauritius Indian/Maldives Africa/Blantyre America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Chihuahua America/Ciudad_Juarez America/Ojinaga America/Mazatlan America/Bahia_Banderas America/Hermosillo America/Tijuana Asia/Kuala_Lumpur Asia/Kuching Africa/Maputo Africa/Windhoek Pacific/Noumea Africa/Niamey Pacific/Norfolk Africa/Lagos America/Managua Europe/Amsterdam Europe/Oslo Asia/Kathmandu Pacific/Nauru Pacific/Niue Pacific/Auckland Pacific/Chatham Asia/Muscat America/Panama America/Lima Pacific/Tahiti Pacific/Marquesas Pacific/Gambier Pacific/Port_Moresby Pacific/Bougainville Asia/Manila Asia/Karachi Europe/Warsaw America/Miquelon Pacific/Pitcairn America/Puerto_Rico Asia/Gaza Asia/Hebron Europe/Lisbon Atlantic/Madeira Atlantic/Azores Pacific/Palau America/Asuncion Asia/Qatar Indian/Reunion Europe/Bucharest Europe/Belgrade Europe/Kaliningrad Europe/Moscow Europe/Simferopol Europe/Kirov Europe/Volgograd Europe/Astrakhan Europe/Saratov Europe/Ulyanovsk Europe/Samara Asia/Yekaterinburg Asia/Omsk Asia/Novosibirsk Asia/Barnaul Asia/Tomsk Asia/Novokuznetsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Chita Asia/Yakutsk Asia/Khandyga Asia/Vladivostok Asia/Ust-Nera Asia/Magadan Asia/Sakhalin Asia/Srednekolymsk Asia/Kamchatka Asia/Anadyr Africa/Kigali Asia/Riyadh Pacific/Guadalcanal Indian/Mahe Africa/Khartoum Europe/Stockholm Asia/Singapore Atlantic/St_Helena Europe/Ljubljana Arctic/Longyearbyen Europe/Bratislava Africa/Freetown Europe/San_Marino Africa/Dakar Africa/Mogadishu America/Paramaribo Africa/Juba Africa/Sao_Tome America/El_Salvador America/Lower_Princes Asia/Damascus Africa/Mbabane America/Grand_Turk Africa/Ndjamena Indian/Kerguelen Africa/Lome Asia/Bangkok Asia/Dushanbe Pacific/Fakaofo Asia/Dili Asia/Ashgabat Africa/Tunis Pacific/Tongatapu Europe/Istanbul America/Port_of_Spain Pacific/Funafuti Asia/Taipei Africa/Dar_es_Salaam Europe/Kyiv Africa/Kampala Pacific/Midway Pacific/Wake America/New_York America/Detroit America/Kentucky/Louisville America/Kentucky/Monticello America/Indiana/Indianapolis America/Indiana/Vincennes America/Indiana/Winamac America/Indiana/Marengo America/Indiana/Petersburg America/Indiana/Vevay America/Chicago America/Indiana/Tell_City America/Indiana/Knox America/Menominee America/North_Dakota/Center America/North_Dakota/New_Salem America/North_Dakota/Beulah America/Denver America/Boise America/Phoenix America/Los_Angeles America/Anchorage America/Juneau America/Sitka America/Metlakatla America/Yakutat America/Nome America/Adak Pacific/Honolulu America/Montevideo Asia/Samarkand Asia/Tashkent Europe/Vatican America/St_Vincent America/Caracas America/Tortola America/St_Thomas Asia/Ho_Chi_Minh Pacific/Efate Pacific/Wallis Pacific/Apia Asia/Aden Indian/Mayotte Africa/Johannesburg Africa/Lusaka Africa/Harare'.split(' ')
for(const zone of zones){
 const city=zoneName(zone)
 if(cities[city])continue
 if(!Intl.supportedValuesOf){
  try{new Intl.DateTimeFormat('en',{timeZone:zone})}catch{continue}
 }
 cities[city]=[zone]
}
// Additional destinations share the daylight-saving rules of their representative zones.
const destinations={
 'America/New_York':['Boston','Miami','Washington DC','Atlanta','Philadelphia','Orlando'],
 'America/Chicago':['Dallas','Houston','New Orleans','Austin','Nashville'],
 'America/Los_Angeles':['San Francisco','Seattle','Las Vegas','Portland'],
 'America/Denver':['Salt Lake City'],'America/Toronto':['Montréal','Ottawa'],
 'America/Sao_Paulo':['Rio de Janeiro'],'Europe/London':['Manchester','Edinburgh','Belfast'],
 'Europe/Paris':['Lyon','Nice'],'Europe/Madrid':['Barcelona'],'Europe/Rome':['Milan','Venice'],
 'Europe/Berlin':['Munich','Frankfurt'],'Europe/Zurich':['Geneva'],'Asia/Shanghai':['Beijing','Shenzhen'],
 'Asia/Tokyo':['Osaka','Kyoto'],'Asia/Kolkata':['Mumbai','Bengaluru','Chennai'],
 'Asia/Dubai':['Abu Dhabi'],'Asia/Karachi':['Lahore','Islamabad'],'Africa/Johannesburg':['Cape Town'],
 'Pacific/Auckland':['Wellington'],'Australia/Sydney':['Canberra']
}
for(const [zone,list] of Object.entries(destinations)){
 for(const city of list)if(!cities[city])cities[city]=[zone]
}
const localCity=Object.keys(cities).find(city=>cities[city][0]===device)
 || (device.includes('/')&&!device.startsWith('Etc/')?zoneName(device):'Local time')
if(!cities[localCity])cities[localCity]=[device]
const sortedCities=Object.keys(cities).sort((x,y)=>x.localeCompare(y,'en'))
for(const select of [a,b]){
 for(const city of sortedCities)select.add(new Option(city,city))
}
a.value=localCity
b.value=away==='Asia/Tokyo'?'Tokyo':'London'

const formats=new Map()
function read(city,now){
 const zone=cities[city][0]
 if(!formats.has(zone))formats.set(zone,new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'}))
 const c=Object.fromEntries(formats.get(zone).formatToParts(now).map(({type,value})=>[type,value]))
 const day=Date.UTC(+c.year,c.month-1,+c.day)
 return {m:c.hour*60+Number(c.minute),s:+c.second,day,time:c.hour+':'+c.minute,date:+c.day,label:new Date(day).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})}
}
let closingMinutes,angle,last='',lastMinute=-1,lastHere,lastAway
const closingPart=id=>purchase.shadowRoot.getElementById('awake-'+id)
let closingSeconds
function bindClosingDial(){
 closingSeconds=closingPart('seconds')
 lastMinute=-1
 last=''
}
bindClosingDial()
purchase.addEventListener('meridian-dial',()=>{bindClosingDial();run()})
function syncPair(seconds){
 const m=closingMinutes+seconds/60
 closingPart('hour').setAttribute('transform','rotate('+(m%720)/2+')')
 closingPart('minute').setAttribute('transform','rotate('+(m%60)*6+')')
}
function tick(){
 const now=new Date()
 const seconds='rotate('+now.getUTCSeconds()*6+')'
 el('seconds').setAttribute('transform',seconds)
 closingSeconds.setAttribute('transform',seconds)
 // City offsets change the hour and minute, never the seconds.
 const minute=Math.floor(now.getTime()/60000)
 if(lastMinute===minute&&lastHere===a.value&&lastAway===b.value)return syncPair(now.getUTCSeconds())
 lastMinute=minute;lastHere=a.value;lastAway=b.value
 const t=read(a.value,now),u=read(b.value,now)
 closingMinutes=t.m
 syncPair(t.s)
 closingPart('gmt').setAttribute('transform','rotate('+u.m/4+')')
 const date=closingPart('date')
 date.textContent=t.date
 date.setAttribute('textLength',t.date>9?'24':'13')
 date.setAttribute('lengthAdjust','spacingAndGlyphs')
 const key=[a.value,b.value,t.day,t.m,u.day,u.m].join()
 if(key===last)return
 last=key
 purchase.shadowRoot.querySelectorAll('label').forEach((label,i)=>{
  const city=i?b.value:a.value
  label.querySelector('span').textContent=city
  label.style.letterSpacing=city.length>=10?'.04em':''
  label.querySelector('time').textContent=i?u.time:t.time
 })
 el('here').textContent=t.time;el('second').textContent=u.time
 el('today').textContent=t.label;el('there').textContent=u.label
 el('date').textContent=t.date
 el('date').setAttribute('textLength',t.date>9?'24':'13')
 el('date').setAttribute('lengthAdjust','spacingAndGlyphs')
 el('hour').setAttribute('transform','rotate('+t.m/2+')')
 el('minute').setAttribute('transform','rotate('+t.m*6+')')
 const delta=u.m-t.m+(u.day-t.day)/60000,m=u.m
 if(angle===undefined)angle=m/4
const d=Math.abs(delta),h=Math.floor(d/60)
el('diff').textContent=delta?b.value+' is '+(h?h+' hour'+(h===1?'':'s')+' ':'')+(d%60?(d%60)+' minutes ':'')+(delta>0?'ahead of ':'behind ')+a.value+'.':'Both cities share the same time.'
angle+=((m/4-angle+540)%360+360)%360-180
el('gmt').style.transform='rotate('+angle+'deg)'
 }
let timer
function run(){clearTimeout(timer);if(!visible||document.hidden)return;tick();timer=setTimeout(run,1010-Date.now()%1000)}
function update(){
 window.dispatchEvent(new CustomEvent('meridian-home',{detail:{local:cities[a.value][0],away:cities[b.value][0]}}))
run()
let [,x,y]=cities[a.value],[,X,Y]=cities[b.value]
const globalRoute=x==null||X==null
map.querySelector('image').style.display=globalRoute?'none':''
globe.style.display=globalRoute?'':'none'
if(globalRoute){x=184;y=454;X=1590;Y=454}
for(const select of [a,b]){
 const length=select.value.length
 select.style.fontSize=length>=10?'clamp(13px,4vw,23px)':length>=8?'clamp(16px,4.7vw,25px)':''
}
el('route').style.display=a.value===b.value?'none':''
el('end').style.display=a.value===b.value?'none':''
for(let [id,cx,cy] of [['start',x,y],['end',X,Y]]){el(id).setAttribute('cx',cx);el(id).setAttribute('cy',cy)}
const path=el('route')
path.setAttribute('d','M'+x+' '+y+' Q'+(x+X)/2+' '+Math.max(8,Math.min(y,Y)-Math.abs(x-X)*.56)+' '+X+' '+Y)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)path.animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:1100})
}
document.addEventListener('visibilitychange',()=>document.hidden?clearTimeout(timer):run());a.onchange=b.onchange=update
el('swap').onclick=()=>{const v=a.value;a.value=b.value;b.value=v;update()}
el('watch').onclick=function(){let z=this.classList.toggle('zoom');this.setAttribute('aria-pressed',z);this.querySelector('span').textContent=z?'− Reset':'＋ Zoom'}
el('explain').onclick=function(){let l=el('lesson');l.hidden=!l.hidden;this.setAttribute('aria-expanded',!l.hidden);this.textContent='How to read the GMT hand　'+(l.hidden?'＋':'−')}
update()

}
})()
;
(()=>{
 const host=document.getElementById('meridianDetail')
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>
*{box-sizing:border-box}:host{line-height:normal;letter-spacing:normal;text-align:left;margin:0;color:#f3f5f7;background:radial-gradient(ellipse at 26% 43%,#0a2137 0%,#040c16 37%,#020509 75%);font:16px Arial,sans-serif;}
.sheet{max-width:1500px;margin:auto;padding:4vh 5vw}header,summary,.row{display:flex;align-items:center;justify-content:space-between}header{border-bottom:1px solid #94adc433;padding-bottom:22px;text-transform:uppercase;letter-spacing:.23em;font-size:12px}header span:before{content:'';display:inline-block;background:#e31d2f;width:29px;height:2px;margin-right:15px;vertical-align:middle}i{background:#ed2336;width:22px;height:6px;border-radius:4px;margin-right:11px;position:relative}i:before,i:after{content:'';position:absolute;width:6px;height:6px;background:inherit;border-radius:50%;left:-11px}i:after{left:27px}
article{display:grid;grid-template-columns:54% 41%;gap:5%;align-items:start}figure{margin:0;position:sticky;top:2vh;text-align:center}svg{display:block;width:100%;max-height:78vh;margin:auto}figcaption{font:12px Arial;letter-spacing:.19em;color:#dbbf8e;text-transform:uppercase}section{padding:7vh 0 30px}h2{font:normal clamp(52px,6.1vw,96px)/1 Georgia;letter-spacing:-.055em;margin:0}p{font:italic clamp(21px,1.8vw,29px) Georgia;color:#d4c2a4;margin:12px 0 36px}details{border-bottom:1px solid #b3c9e33b}details:first-of-type{border-top:1px solid #b3c9e33b}summary{cursor:pointer;list-style:none;padding:20px 0;font-size:clamp(16px,1.26vw,20px)}summary::-webkit-details-marker{display:none}summary:after{content:'+';color:#dfc597;font:24px Arial}details[open] summary:after{content:'−'}summary:hover,details[open] summary{color:#ead1ac}.row{align-items:baseline;color:#adbccc;gap:20px;font:15px/1.4 Arial;margin-bottom:13px}.row span{text-align:right;color:#eef1f4;max-width:56%}.row:last-child{margin-bottom:23px}footer{font:13px/1.6 Arial;color:#9daabc;margin-top:24px}
.measure{stroke:#dabe8e;stroke-width:1;fill:none;animation:trace 1.8s ease-out both paused}svg text.note{font:15px Arial;letter-spacing:1px;fill:#e4cba4}.grid{stroke:#7ca2bd;opacity:.17;fill:none}.metal{stroke:#cfdfef;stroke-width:1.25;fill:#091624}.fine{stroke:#9cafc2;stroke-width:1;fill:none}
@keyframes trace{from{stroke-dasharray:0 1000}to{stroke-dasharray:1000 1000}}
@media(prefers-reduced-motion:reduce){.measure{animation:none}}
@media(max-width:760px){article,section{display:contents}.sheet{display:flex;flex-direction:column;padding:25px 5%}header{font-size:10px}h2{margin-top:30px}p{margin-bottom:6px}figure{order:1;position:static;margin:0 -4vw 28px}figcaption{font-size:10px}details,footer{order:2}svg{max-height:none}svg text.note{font-size:19px;letter-spacing:0}}

:host(.seen) .measure{animation-play-state:running}
:host([data-finish="meridian-polar"]) #strap .metal{fill:#422b20}
:host([data-finish="meridian-polar"]) #strap .fine{stroke:#d0ab80}
:host([data-finish="meridian-polar"]) g[fill="#f9f7f4"]{fill:#101b28}
#date{fill:white}
:host([data-finish="meridian-polar"]) circle[r="184"]{fill:#e7d7bb}
:host([data-finish="meridian-polar"]) path[stroke="#e0e8ee"],:host([data-finish="meridian-polar"]) path[stroke="#e2e5e9"]{stroke:#3c3531}
:host([data-finish="meridian-polar"]) rect[fill="url(#metal)"]{stroke:#625e5e}
:host([data-finish="meridian-polar"]) :is(#hour,#minute) path:last-child{fill:#1174b5}
:host([data-finish="meridian-polar"]) :is(#gmt,#seconds) path:first-child{fill:#233f60}
:host([data-finish="meridian-eclipse"]) .metal{fill:#15161a;stroke:#adb2b9}
@media(max-width:760px){figure{margin-inline:-3%}}
</style>
<div class="sheet"><header><span>Meridian Atlantic</span><i aria-label="R in Morse code"></i></header>
<article><figure><svg viewBox="0 0 700 800" role="img" aria-label="Meridian Atlantic front and crown-side concept drawings. Red GMT arrow at ten on the inner scale.">
<defs><linearGradient id="metal"><stop stop-color="#767675"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#989c9f"/></linearGradient>
<linearGradient id="red"><stop stop-color="#ab0000"/><stop offset=".5" stop-color="#ff3737"/><stop offset="1" stop-color="#c00"/></linearGradient></defs>
<defs><radialGradient id="navy"><stop stop-color="#000b15"/><stop offset=".76" stop-color="#001222"/><stop offset="1" stop-color="#000c1a"/></radialGradient>
<linearGradient id="faceMetal"><stop stop-color="#9a9794"/><stop offset=".44" stop-color="#fff"/><stop offset=".51" stop-color="#aaa8a7"/><stop offset="1" stop-color="#605c5b"/></linearGradient>
<linearGradient id="rings" x2=".75" y2="1"><stop stop-color="#968982"/><stop offset=".5" stop-color="#3a383b"/><stop offset="1" stop-color="#77716e"/></linearGradient>
<radialGradient id="signal"><stop stop-color="#f33"/><stop offset="1" stop-color="#cb0000"/></radialGradient></defs>
<g class="grid"><ellipse cx="350" cy="312" rx="40" ry="302"/><ellipse cx="350" cy="312" rx="85" ry="302"/><ellipse cx="350" cy="312" rx="130" ry="302"/><ellipse cx="350" cy="312" rx="175" ry="302"/><ellipse cx="350" cy="312" rx="220" ry="302"/><ellipse cx="350" cy="312" rx="265" ry="302"/><ellipse cx="350" cy="312" rx="310" ry="302"/> <path d="M15 96 Q350 50 685 96"/><path d="M15 150 Q350 116 685 150"/><path d="M15 204 Q350 182 685 204"/><path d="M15 258 Q350 248 685 258"/><path d="M15 312 Q350 314 685 312"/><path d="M15 366 Q350 380 685 366"/><path d="M15 420 Q350 446 685 420"/><path d="M15 474 Q350 512 685 474"/><path d="M15 528 Q350 578 685 528"/><circle cx="350" cy="312" r="256" stroke-dasharray="2 6"/></g>
<path class="measure" d="M350 7V788" opacity=".75"/>
<defs><g id="strap"><path class="metal" d="M242 190V88Q350 80 458 88V190"/><path class="fine" stroke-dasharray="6 4" d="M251 89V184M449 89V184"/><path class="fine" d="M257 89V182M443 89V182M258 112Q350 106 442 112M351 86V110"/><path class="metal" d="M171 214Q199 162 206 91L241 86V162L214 210ZM529 214Q501 162 494 91L459 86V162L486 210Z"/><path class="fine" d="M184 201L212 98L239 90M516 201L488 98L461 90"/></g></defs>
<use href="#strap"/><use href="#strap" transform="rotate(180 350 312)"/>
<g class="metal"><rect x="550" y="286" width="39" height="52" rx="10"/><path d="M560 291h25"/><path d="M560 296h25"/><path d="M560 301h25"/><path d="M560 306h25"/><path d="M560 311h25"/><path d="M560 316h25"/><path d="M560 321h25"/><path d="M560 326h25"/><path d="M560 331h25"/><circle cx="350" cy="312" r="210"/><circle cx="350" cy="312" r="207"/><circle cx="350" cy="312" r="202"/><circle cx="350" cy="312" r="192"/><circle cx="350" cy="312" r="188"/><circle cx="350" cy="312" r="184"/></g>
<g transform="translate(350 312) rotate(0)"><path stroke="#e0e8ee" d="M0 -179v8"/><path stroke="#e2e5e9" stroke-width="4" d="M-4 -168v25M4 -168v25"/></g><g transform="translate(350 312) rotate(6)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(12)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(18)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(24)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(30)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(36)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(42)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(48)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(54)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(60)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(66)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(72)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(78)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(84)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(90)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(96)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(102)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(108)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(114)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(120)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(126)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(132)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(138)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(144)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(150)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(156)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(162)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(168)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(174)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(180)"><path stroke="#e0e8ee" d="M0 -179v8"/></g><g transform="translate(350 312) rotate(186)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(192)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(198)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(204)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(210)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(216)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(222)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(228)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(234)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(240)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(246)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(252)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(258)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(264)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(270)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(276)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(282)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(288)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(294)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(300)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(306)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(312)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(318)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(324)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(330)"><path stroke="#e0e8ee" d="M0 -179v8"/><rect x="-4" y="-168" width="8" height="25" fill="url(#metal)"/></g><g transform="translate(350 312) rotate(336)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(342)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(348)"><path stroke="#e0e8ee" d="M0 -179v5"/></g><g transform="translate(350 312) rotate(354)"><path stroke="#e0e8ee" d="M0 -179v5"/></g>
<g transform="translate(350 312)">
<circle r="137.5" fill="url(#navy)"/>
<g stroke="url(#rings)" fill="none" stroke-width=".85"><circle r="136"/><circle r="110"/><circle r="83" opacity=".46"/><circle r="54" opacity=".36"/></g>
<path d="M-110 0H110M0 -110V-80M0 -42V58M0 70V110" stroke="#857e7a" stroke-width=".75" opacity=".67"/>
<g text-anchor="middle" font-family="Arial" font-size="17.5" font-weight="600" fill="#f9f7f4">
<text transform="rotate(0) translate(0 -123) rotate(0)" y="6">24</text><text transform="rotate(30) translate(0 -123) rotate(0)" y="6">2</text><text transform="rotate(60) translate(0 -123) rotate(0)" y="6">4</text><text transform="rotate(90) translate(0 -123) rotate(0)" y="6">6</text><text transform="rotate(120) translate(0 -123) rotate(180)" y="6">8</text><text transform="rotate(150) translate(0 -123) rotate(180)" y="6">10</text><text transform="rotate(210) translate(0 -123) rotate(180)" y="6">14</text><text transform="rotate(240) translate(0 -123) rotate(180)" y="6">16</text><text transform="rotate(270) translate(0 -123) rotate(0)" y="6">18</text><text transform="rotate(300) translate(0 -123) rotate(0)" y="6">20</text><text transform="rotate(330) translate(0 -123) rotate(0)" y="6">22</text>
<text y="160">12</text>
<text font-family="Georgia,serif" y="-60" font-size="19" font-weight="400" letter-spacing="1.6">RAVERO</text>
<text y="-46" font-size="10" letter-spacing="2">LONDON</text>
<text y="66" font-size="10" letter-spacing="2.1">MERIDIAN</text>
<rect x="-17" y="102" width="34" height="37" fill="url(#metal)" stroke="black"/><rect x="-14" y="105" width="28" height="31" fill="#090808" stroke="#625e5e"/>
<text y="130" id="date" font-size="23" font-weight="400">8</text></g>
<g fill="url(#signal)"><circle cy="-98" cx="-23" r="4.5"/><rect x="-12" y="-102" width="24" height="8" rx="4"/><circle cy="-98" cx="23" r="4.5"/></g>
<g style="filter:drop-shadow(1px 2px 1.5px #000b)"><g id="gmt" transform="rotate(150)">
<path d="M-1.35 0L-1.15 -94H1.15L1.35 0Z" fill="url(#metal)"/>
<path fill-rule="evenodd" fill="url(#red)" d="M0 -113 L8 -90 L0 -93 L-8 -90Z M0 -104L-3.4 -95L0 -96L3.4 -95Z"/>
<path d="M-7 -91L0 -112" stroke="#ff9585" stroke-width=".65"/>
</g><g id="hour" transform="rotate(304.8)"><path fill="#393838" stroke="#111" stroke-width="1" d="M0 -101 L6 -89 L6 1 L0 10 L-6 1 L-6 -89Z"/><path fill="url(#faceMetal)" d="M0 -101 L6 -89 L6 1 H-6 V-89Z"/><path fill="#fff" d="M0 -99 L.6 -89 V-4 H-.5Z"/></g><g id="minute" transform="rotate(57.6)"><path fill="#393838" stroke="#111" stroke-width="1" d="M0 -144 L4.6 -132 L4.6 1 L0 10 L-4.6 1 L-4.6 -132Z"/><path fill="url(#faceMetal)" d="M0 -144 L4.6 -132 L4.6 1 H-4.6 V-132Z"/><path fill="#fff" d="M0 -142 L.6 -132 V-4 H-.5Z"/></g><circle r="10" fill="url(#metal)" stroke="#333"/><g id="seconds" transform="rotate(216)"><path fill="url(#metal)" d="M0 -172L1 0L2 38L0 42L-2 38L-1 0Z"/><path d="M0 -171V37" stroke="#fbfafa" stroke-width=".7"/></g>
<circle r="6.3" fill="url(#metal)" stroke="#545453"/><circle r="2.6" fill="#313236"/></g></g>
<g class="measure"><path d="M140 293V34M560 276V34M140 46H560M134 52l12 -12M554 52l12 -12M200 91H68M200 533H68M80 91V533M74 97l12 -12M74 539l12 -12"/></g>
<g text-anchor="middle"><text class="note" x="350" y="34">Case diameter</text><text class="note" transform="translate(63 312) rotate(-90)">Lug to lug</text></g>
<g class="metal"><path d="M112 707L139 661Q151 647 190 649H510Q549 647 561 661L588 707L570 712L532 692H168L130 712Z"/><path d="M146 649L161 631H539L554 649Z M169 631Q350 613 531 631Z M171 693L192 710H508L529 693Z"/><circle cx="350" cy="670" r="29"/><circle cx="350" cy="670" r="24" stroke-dasharray="2 2"/><circle cx="350" cy="670" r="20"/><circle cx="137" cy="694" r="5"/><circle cx="563" cy="694" r="5"/></g>
<path class="fine" d="M123 693Q160 665 210 666H312M577 693Q540 665 490 666H388M178 698H520M156 638H544"/>
<text x="350" y="678" text-anchor="middle" font-family="Georgia" font-size="23" fill="#dae2ec">R</text>
<path class="measure" d="M360 622H629M518 710H629M617 622V710M611 628l12 -12M611 716l12 -12"/>
<text class="note" transform="translate(641 666) rotate(-90)" text-anchor="middle">Thickness</text>
</svg><figcaption>0° Longitude · Greenwich, London</figcaption></figure>
<section><h2>In Detail.</h2><p>Precision across time zones.</p>
<details name="spec"><summary>Movement & GMT</summary><div class="row">Display<span>Analogue, four hands</span></div><div class="row">Second time zone<span>Red arrow on the inner 24-hour scale</span></div><div class="row">Movement calibre<span>To be confirmed</span></div></details><details name="spec"><summary>Case & Dimensions</summary><div class="row">Case diameter<span>To be confirmed</span></div><div class="row">Lug to lug<span>To be confirmed</span></div><div class="row">Case thickness<span>To be confirmed</span></div><div class="row">Case material<span>To be confirmed</span></div></details><details name="spec"><summary>Dial & Hands</summary><div class="row">Dial<span>Midnight blue</span></div><div class="row">Hours and minutes<span>Faceted silver-tone hands</span></div><div class="row">Seconds<span>Fine central hand</span></div><div class="row">Date<span>Window at six o’clock</span></div><div class="row">Signature<span>• — •   R in Morse code</span></div></details><details name="spec"><summary>Crystal & Water Resistance</summary><div class="row">Crystal<span>To be confirmed</span></div><div class="row">Water resistance<span>To be confirmed</span></div></details><details name="spec"><summary>Strap & Clasp</summary><div class="row">Strap<span>Black leather</span></div><div class="row">Lug width<span>To be confirmed</span></div><div class="row">Clasp<span>To be confirmed</span></div></details><details name="spec"><summary>In the Box</summary><div class="row">Contents<span>To be confirmed</span></div></details>
<footer>Illustrations are indicative. Measurements are to be confirmed.</footer></section></article></div>`
 const source=document.getElementById('meridianCloser')
 const variants={
  'meridian-atlantic':['Atlantic','Midnight blue','Faceted silver-tone hands','Black leather','#000b15','#001222','#000c1a'],
  'meridian-polar':['Polar','Ivory','Faceted blue hands','Brown leather','#fff5df','#f6e9d1','#e7d7bb'],
  'meridian-eclipse':['Eclipse','Charcoal','Faceted silver-tone hands','Black leather','#101012','#1d1d1f','#111113']
 }
 function sync(){
  const key=source.dataset.finish
  if(!variants[key])return
  host.dataset.finish=key
  const [name,dial,hands,strap,...tones]=variants[key]
  root.querySelector('header span').textContent='Meridian '+name
  root.querySelector('svg').setAttribute('aria-label','Meridian '+name+' front and crown-side concept drawings. Red GMT arrow at ten on the inner scale.')
  const values={'Dial':dial,'Hours and minutes':hands,'Strap':strap}
  for(const row of root.querySelectorAll('.row')){
   const value=values[row.firstChild.textContent]
   if(value)row.querySelector('span').textContent=value
  }
  const metal=name==='Polar'?['#00132f','#005499','#003363','#000e27']:['#9a9794','#fff','#aaa8a7','#605c5b']
  for(const [id,colors] of [['navy',tones],['faceMetal',metal]]){
   root.getElementById(id).querySelectorAll('stop').forEach((stop,i)=>stop.setAttribute('stop-color',colors[i]))
  }
 }
 new MutationObserver(sync).observe(source,{attributes:true,attributeFilter:['data-finish']})
 sync()
 new IntersectionObserver(([entry])=>host.classList.toggle('seen',entry.isIntersecting),{threshold:.08}).observe(host)
})()

;
customElements.define('blue-ritual',class extends HTMLElement {
 connectedCallback(){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    observer.disconnect()
    if(!this.shadowRoot)this.mount()
   }
  },{rootMargin:'900px'})
  observer.observe(this)
 }
 disconnectedCallback(){this.stopAudio?.()}
 mount(){
 new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))this.stopAudio?.()}).observe(this)
 const root=this.attachShadow({mode:'open'})
 root.innerHTML=`<style>
*{box-sizing:border-box}:host{margin:0;background:#090909;color:#faf6ee;font:16px Arial,sans-serif}.ritualLayout{display:flex;align-items:center;justify-content:center;gap:6vw;min-height:calc(100svh - 78px);padding:28px 5vw}.box{position:relative;width:min(49vw,65svh);aspect-ratio:1122/1402;isolation:isolate}canvas{position:absolute;top:-7.989%;left:0;width:100%;mask-image:linear-gradient(transparent,#000 2% 96%,transparent),linear-gradient(90deg,transparent,#000 5% 95%,transparent);mask-composite:intersect}section{width:min(39vw,490px)}small,.step{font-size:12px;letter-spacing:.22em;font-weight:600;text-transform:uppercase;color:#c3bcb4}.signal{color:#ff362e;margin-right:14px;letter-spacing:.06em}h2{font:normal clamp(54px,6.5vw,109px)/1 Georgia;letter-spacing:-.065em;margin:22px 0}em{font:italic clamp(21px,2vw,32px)/1.2 Georgia;color:#cec6bb}aside{margin-top:58px;border-top:1px solid #37332f;padding-top:24px}.step{color:#93bfff}p{line-height:1.5;color:#e1ded9;margin:15px 0 24px}button{font:inherit;color:inherit;cursor:pointer;background:none;border:none;min-height:44px}button:focus-visible{outline:2px solid #184b94;outline-offset:4px}button:disabled{cursor:default}.hit{position:absolute;left:50%;width:22%;min-width:55px;height:8%;transform:translate(-50%,-50%);border-radius:20px;touch-action:manipulation}#clasp{top:67%}#tray{top:91.8%;width:59%}.guide{position:absolute;left:50%;top:50%;pointer-events:none}.guide:before{display:none;content:"";position:absolute;inset:-16px;border-radius:50%;border:1px solid #93bfff;animation:ring 2s infinite}.guide svg{position:absolute;width:clamp(44px,5.6vw,78px);left:-9px;bottom:-3px;filter:drop-shadow(0 2px 4px #000);animation:press 2s ease-in-out infinite}@keyframes press{0%,80%,100%{transform:translate(5px,-9px)}38%,55%{transform:translate(0,0)}}@keyframes ring{0%,30%{transform:scale(.7)}75%,100%{transform:scale(1.6);opacity:0}}
.actions{display:flex;gap:20px;align-items:center}#next{background:#184b94;border-radius:2px;color:#ffffff;padding:14px 24px;font-weight:600}#next:hover{background:#215fae}#close{color:#c9c5bd;font-size:14px;text-decoration:underline;text-underline-offset:5px}.pip{display:flex;gap:7px;margin-top:32px}.pip i{width:39px;height:2px;background:#393733}.pip .on{background:#629df3}
@media(max-width:760px){.ritualLayout{flex-direction:column;padding:20px 5vw;gap:12px}.box{width:min(88vw,40svh)}section{width:100%;text-align:center}h2{font-size:clamp(42px,12vw,64px);margin:10px 0}small,.step{font-size:10px}aside{margin-top:18px;padding-top:15px}p{font-size:15px;margin:10px 0 14px}.actions,.pip{justify-content:center}.pip{margin-top:18px}.guide svg{width:44px}}
@media(prefers-reduced-motion:reduce){.guide svg,.guide:before{animation:none}}
aside{margin-top:32px}.pip{display:none}footer{display:flex;gap:22px;margin-top:16px}footer button{padding:0;color:#e0ecff;font-size:14px}footer button:disabled{opacity:.45}.legal{font:13px/1.5 Arial;color:#aaa59f;margin:8px 0 0;max-width:44ch}
@media(max-width:760px){.box{width:min(86vw,37svh)}aside{margin-top:12px;padding-top:10px}footer{margin-top:4px;justify-content:center}.legal{font-size:12px;margin:0 auto}.ritualLayout{gap:7px}h2{margin:6px 0}p{margin:6px 0 12px}.actions{gap:14px}#next{padding:12px 16px}}
@media(max-width:760px){.box{margin-bottom:min(16vw,6.86svh)}}@media(min-width:761px){.ritualLayout{padding-bottom:max(28px,min(9.1vw,12.1svh))}}.box{margin-top:min(4.9vw,6.5svh)}@media(max-width:760px){.box{margin-top:min(8.6vw,3.7svh)}}.invite{display:block;font:normal clamp(22px,2vw,34px)/1.2 Georgia;margin:16px 0 5px}.invite[hidden]{display:none}.invite+p{margin-top:8px}@media(max-width:760px){.invite{margin-top:10px;font-size:21px}}footer{align-items:center;flex-wrap:wrap;column-gap:16px}#buy{color:#fff;font:500 14px Arial;text-decoration:underline;text-underline-offset:5px;padding:11px 0}#buy[hidden]{display:none}#buy:not([hidden]){display:inline-flex;align-items:center;justify-content:center;width:220px;height:50px;box-sizing:border-box;border:1px solid #184b94;border-radius:2px;font:600 17px Arial;text-decoration:none;color:#fff;position:relative;overflow:hidden;animation:invitation .42s ease-out}
#buy:not([hidden]){background:#184b94;color:#ffffff}
@keyframes invitation{from{opacity:0;transform:translateY(4px)}}
#buy:focus-visible{outline:2px solid white;outline-offset:4px}
#buy:hover{filter:brightness(1.12)}
#buy:not([hidden])~.actions #next,#buy:not([hidden])~.actions #close{color:#dedad2;background:none;font:14px Arial;text-decoration:underline;text-underline-offset:4px;padding:0;min-height:44px}
#buy:not([hidden])~footer{margin-top:0}
@media(max-width:760px){#buy:not([hidden]){height:46px;width:min(260px,90%)}section:has(#buy:not([hidden])) footer button{min-height:36px}}
@media(prefers-reduced-motion:reduce){#buy:not([hidden]){animation:none}}
#hint{display:block;color:#dacfc3;font:15px/1.4 Arial;margin:14px 0 0}#hint[hidden]{display:none}
@media(max-width:760px){.ritualLayout{padding-top:6px}.box{width:min(86vw,35svh);margin-bottom:min(14vw,5.6svh)}#hint{font-size:14px;margin:9px auto 0;max-width:32ch}section:has(#buy:not([hidden])) aside{margin-top:8px;padding-top:7px}}

@media(max-width:760px){
.ritualLayout{padding:6px 4vw calc(20px + env(safe-area-inset-bottom));gap:4px;min-height:calc(100svh - 65px)}
.box{width:clamp(165px,calc(65svh - 276px - env(safe-area-inset-bottom)),min(35svh,86vw));margin-bottom:min(11vw,4.6svh)}
section:has(#buy:not([hidden])) .actions,section:has(#buy:not([hidden])) footer{display:inline-flex;gap:12px;margin:0;vertical-align:middle}
section:has(#buy:not([hidden])) footer{margin-left:12px}
#buy:not([hidden]){display:flex;margin:auto}
#hint{margin:7px auto 0;max-width:none;font-size:14px}
.legal{line-height:1.35;text-wrap:balance}
footer{margin:0}
aside{margin-top:8px;padding-top:7px}
.invite{margin-top:6px}
}
@media(max-width:760px){
 .ritualLayout{display:flex;flex-direction:column;justify-content:center;padding:12px 4vw;gap:3px;text-align:center}
 section{display:contents}
 section>small,section>h2,section>em{order:-1}
 section>h2{font-size:min(10vw,6svh);margin:3px 0}
 section>em{font-size:min(5vw,3svh)}
 .box{width:min(82vw,clamp(163px,calc(65svh - 210px),39svh));margin:3svh auto 4svh}
 aside{margin:0;width:100%;padding:5px 0;position:relative;z-index:2}
 .legal{font-size:11px;max-width:38ch}
 section:has(#buy:not([hidden])) footer{margin:0}
 footer button{min-height:36px}
 .guide:not([hidden]){display:block}.guide svg{width:36px}
 .ritualLayout section>em{margin-bottom:8px}
}
@media(max-width:760px){
 .ritualLayout{gap:1px;padding:6px 3vw;min-height:calc(100svh - 60px)}
 .box{width:min(80vw,clamp(160px,calc(66svh - 202px),38svh));margin:1.5svh auto 3svh}
 .invite{display:none}
 .step{font-size:10px}
 aside p,.invite+p{margin:4px auto 0;font-size:14px}
 .legal{margin:1px auto;line-height:1.2}
 .ritualLayout section:has(#buy:not([hidden])) .actions button{min-height:34px}
}
h2{letter-spacing:-.012em}
 @media(max-width:760px){
 .ritualLayout section>em,.ritualLayout section>h2,.ritualLayout section>small{position:relative;z-index:2}
 .ritualLayout .box{width:min(78vw,clamp(150px,calc(64svh - 235px),36svh));margin:2.7svh auto 4svh}
 .ritualLayout:has(#buy:not([hidden])) .box{width:min(74vw,clamp(135px,calc(64svh - 290px),34svh))}
 .ritualLayout{padding:6px 3vw;min-height:calc(100svh - 60px)}
 .ritualLayout .legal{max-width:100%;text-wrap:balance}
 .ritualLayout aside,.ritualLayout #hint{position:relative;z-index:2}
 }
 </style>
<div class="ritualLayout"><div class=box><canvas width=1122 height=1722 role=img aria-label="Aura Blue in the brushed gunmetal Signature Case"></canvas>
<button class=hit id=clasp aria-label="Open case"><span class=guide hidden><svg viewBox="0 0 68 86"><path d="M12 82Q6 82 8 73L19 42 7 48Q0 49 3 41L16 25 22 12 51 3Q69 18 61 37L53 51Q49 57 44 52Q39 60 34 55Q30 61 25 58L17 78Q16 82 12 82Z" stroke="#fff0d5" stroke-width="2.7" fill="#171512" stroke-linejoin="round"/></svg></span></button>
<button class=hit id=tray aria-label="Open Signal drawer" disabled></button></div>
<section><small><span class=signal>● ▬ ●</span>Aura Blue · Chrono 01</small><h2>The Reveal.</h2><em>Some things deserve a moment.</em>
<aside aria-live=polite><div class=step></div><strong class=invite>Let’s unbox Aura together.</strong><p></p></aside><a id="buy" href="#makeYours" hidden>Make It Yours →</a><span id=hint hidden>Press the lower Signal to discover your Signal card.</span><div class=actions><button id=next disabled>Open the case</button><button id=close hidden>Close case</button></div><div class=pip><i></i><i></i><i></i></div><footer><button id=sound aria-pressed=true>Sound on</button><button id=replay disabled>↻ Replay</button></footer><div class=legal>Digital presentation only. Sound, lighting and atmospheric effects are exclusive to this experience.</div></section></div>
`
 
const $=q=>root.querySelector(q),ctx=$('canvas').getContext('2d'),front=new Image(),badge=new Image(),clasp=$('#clasp'),tray=$('#tray'),next=$('#next'),closeBtn=$('#close'),guide=$('.guide')
front.src='aura-assets/blue-ritual.webp?v=237';
function blueLidGrain(){
 return orangeLidGrain().replaceAll('#ffcb89','#527dab').replaceAll('#190a02','#010610')
}

let cachedOrangeGrain
function orangeLidGrain(){
 if(cachedOrangeGrain)return cachedOrangeGrain
let seed=18667,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
let grain='<g fill="none" stroke-linecap="round">'
for(let [count,w,length,opacity] of [[1700,.52,78,.069],[3800,.23,35,.105],[6100,.13,14,.115],[370,.36,52,.14]]){
for(let [color,a] of [['#ffcb89',opacity*.65],['#190a02',opacity*1.35]]){
let d=''
for(let i=0;i<count;i++)d+='M'+(99-length+r()*(480+length)).toFixed(1)+' '+(226+r()*230).toFixed(2)+'h'+(1+length*r()).toFixed(1)
grain+='<path stroke="'+color+'" stroke-opacity="'+a+'" stroke-width="'+w+'" d="'+d+'"/>'
}}
grain+='</g>'
 return cachedOrangeGrain=grain
}

async function loadCase(){
 let markup=`<svg xmlns="http://www.w3.org/2000/svg" width="1352" height="1556" viewBox="0 0 676 778"><image href="aura-assets/final-signature-case.webp" width="2021" height="778"/><defs>
<linearGradient id="blueFinishSatin">
<stop stop-color="#0a0d10" stop-opacity=".36"/><stop offset=".23" stop-color="#97a1ab" stop-opacity=".13"/><stop offset=".54" stop-color="#41474f" stop-opacity=".12"/><stop offset=".85" stop-color="#899099" stop-opacity=".09"/><stop offset="1" stop-color="#030408" stop-opacity=".38"/>
</linearGradient>


</defs>
<path fill="url(#blueFinishSatin)" fill-rule="evenodd" d="M142 498H538L535 724H144Z M287 509H389Q401 509 401 522V565Q401 576 389 576H287Q275 576 275 565V521Q275 509 287 509Z"/>
<path fill="#536071" opacity=".075" d="M69 428L141 499 143 723 75 660Z M540 499L606 425 601 658 537 723Z"/>
<path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#081322" stroke-width="6" fill="none"/><path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#2862a7" stroke-width="2.5" fill="none"/><svg x="167" y="661" width="342" height="41" viewBox="222 1245 678 82" preserveAspectRatio="none" overflow="hidden"><image width="1122" height="1402" href="aura-assets/blue-ritual.webp?v=237"/></svg><g class="lidTint"><defs><clipPath id="steelBadge45"><path clip-rule="evenodd" d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z"/></clipPath>
<filter id="steelBadge45blue" color-interpolation-filters="sRGB"><feColorMatrix values="0.65 0 0 0 0.004 0 1.04 0 0 0.049 0 0 1.55 0 0.113 0 0 0 1 0"/></filter>
<linearGradient id="steelBadge45light" x2="0" y2="1"><stop stop-color="#020610" stop-opacity=".46"/><stop offset=".06" stop-color="#080e1c" stop-opacity=".1"/><stop offset=".38" stop-color="#b7d6ef" stop-opacity=".035"/><stop offset=".92" stop-color="#05101e" stop-opacity=".12"/><stop offset="1" stop-color="#030915" stop-opacity=".37"/></linearGradient>
</defs><g clip-path="url(#steelBadge45)"><svg x="99" y="226" width="480" height="230" viewBox="148 581 382 134" preserveAspectRatio="none" overflow="hidden" filter="url(#steelBadge45blue)"><image href="aura-assets/final-signature-case.webp" width="2021" height="778"/></svg>
<image href="aura-assets/blue-lid-grain.webp" x="99" y="226" width="480" height="230" preserveAspectRatio="none" opacity="0.39"/>
${blueLidGrain()}
<path fill="url(#steelBadge45light)" d="M99 226h480v230H99Z"/>
<path d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z" fill="none" stroke="#03060c" stroke-width="8" opacity=".23"/><path d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z" fill="none" stroke="#050812" stroke-width="3"/><path d="M102 390L162 453H516L575 391" stroke="#bcd2ee" stroke-opacity=".29" stroke-width=".85" fill="none"/></g><g transform="translate(270 265) scale(.25)" stroke-linejoin="round"><defs>
<linearGradient id="rimBlue45" x1="0" y1=".15" x2=".93" y2=".67"><stop stop-color="#fffefa"/><stop offset=".27" stop-color="#a6a9ad"/><stop offset=".55" stop-color="#60636a"/><stop offset=".83" stop-color="#d7d8dc"/><stop offset="1" stop-color="#93979b"/></linearGradient>
<linearGradient id="rubyFace45" x1=".24" x2=".65" y2="1"><stop stop-color="#751012"/><stop offset=".45" stop-color="#b1191c"/><stop offset=".76" stop-color="#811012"/><stop offset="1" stop-color="#a61916"/></linearGradient>
<filter id="sealDrop45" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<path d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" fill="#020815" fill-opacity=".26" stroke="#040710" stroke-width="37" opacity=".78" transform="translate(0 7)" filter="url(#sealDrop45)"/>
<defs><linearGradient id="face45" x2="0.74" y2="0.85"><stop offset="0" stop-color="#403e3d"/><stop offset="0.1" stop-color="#625d5a"/><stop offset="0.2" stop-color="#938c88"/><stop offset="0.3" stop-color="#605c5b"/><stop offset="0.4" stop-color="#42403e"/><stop offset="0.5" stop-color="#373534"/><stop offset="0.6" stop-color="#514d4c"/><stop offset="0.7" stop-color="#817a78"/><stop offset="0.8" stop-color="#605c5b"/><stop offset="0.9" stop-color="#3b3937"/><stop offset="1" stop-color="#514d4c"/></linearGradient><linearGradient id="wall45" x2="1" y2="0.18"><stop offset="0" stop-color="#151414"/><stop offset="0.16666666666666666" stop-color="#494644"/><stop offset="0.3333333333333333" stop-color="#1b1918"/><stop offset="0.5" stop-color="#302e2d"/><stop offset="0.6666666666666666" stop-color="#121111"/><stop offset="0.8333333333333334" stop-color="#403d3b"/><stop offset="1" stop-color="#181715"/></linearGradient><linearGradient id="cut45" x2="0.85" y2="0.65"><stop offset="0" stop-color="#d3cfcb"/><stop offset="0.16666666666666666" stop-color="#736e69"/><stop offset="0.3333333333333333" stop-color="#b9b4ae"/><stop offset="0.5" stop-color="#44413e"/><stop offset="0.6666666666666666" stop-color="#918b86"/><stop offset="0.8333333333333334" stop-color="#302e2d"/><stop offset="1" stop-color="#c6c1bc"/></linearGradient><linearGradient id="glint45" x2="0.72" y2="0.91"><stop offset="0" stop-color="#817b77"/><stop offset="0.16666666666666666" stop-color="#eae6e1"/><stop offset="0.3333333333333333" stop-color="#918b87"/><stop offset="0.5" stop-color="#655f5d"/><stop offset="0.6666666666666666" stop-color="#e6dfd9"/><stop offset="0.8333333333333334" stop-color="#928a85"/><stop offset="1" stop-color="#676361"/></linearGradient></defs><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 9)" fill="none" stroke="#08090c" stroke-width="31"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 7)" fill="none" stroke="url(#wall45)" stroke-width="29"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 4)" fill="none" stroke="url(#wall45)" stroke-width="28"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#cut45)" stroke-width="27"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 1)" fill="none" stroke="#292726" stroke-width="24"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(-1 -1)" fill="none" stroke="url(#glint45)" stroke-width="22"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="19"/><path d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" fill-rule="evenodd" stroke="#030408" fill="#030408" transform="translate(1 7)" stroke-width="10" filter="url(#sealDrop45)"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 4)" fill="none" stroke="#100f0f" stroke-width="12"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 2)" fill="none" stroke="url(#wall45)" stroke-width="11"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(-0.5 -1)" fill="none" stroke="url(#glint45)" stroke-width="10"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="8"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="url(#rubyFace45)" stroke="url(#cut45)" stroke-width="1.6"/></g></g></svg>`
 const files=[...new Set(markup.match(/aura-assets\/[\w.-]+(?:\?v=237)?/g))]
 await Promise.all(files.map(async file=>{
  const response=await fetch(file)
  if(!response.ok)throw Error('Case asset unavailable')
  const blob=await response.blob()
  const data=await new Promise((resolve,reject)=>{
   const reader=new FileReader()
   reader.onload=()=>resolve(reader.result)
   reader.onerror=reject
   reader.readAsDataURL(blob)
  })
  markup=markup.replaceAll(file,data)
 }))
 const url=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml'}))
 try{badge.src=url;await badge.decode()}finally{URL.revokeObjectURL(url)}
}

let state=0,busy=false,timer,angle=0,slide=0
const surface=document.createElement('canvas');surface.width=2244;surface.height=3444
const mid=document.createElement('canvas');mid.width=1122;mid.height=1722
const mc=mid.getContext('2d')
ctx.canvas.style.aspectRatio='1122 / 1722'
function present(){
 const W=Math.round(ctx.canvas.getBoundingClientRect().width*devicePixelRatio*1.6)||1122
 if(ctx.canvas.width!==W){ctx.canvas.width=W;ctx.canvas.height=Math.round(W*1722/1122)}
 mc.drawImage(surface,0,0,1122,1722)
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high"
 ctx.drawImage(W<=1122?mid:surface,0,0,ctx.canvas.width,ctx.canvas.height)
}
new ResizeObserver(present).observe(ctx.canvas)
const C=surface.getContext('2d'), poly=(pts,fill,edge)=>{C.beginPath();pts.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.closePath();C.fillStyle=fill;C.fill();if(edge){C.strokeStyle=edge;C.lineWidth=1.6;C.stroke()}},grad=(x,y,X,Y,...cs)=>{let g=C.createLinearGradient(x,y,X,Y);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
let texture=document.createElement('canvas');texture.width=1122;texture.height=660;let t=texture.getContext('2d')
for(let i=0;i<19000;i++){t.fillStyle=i%2?'#ffffff0b':'#00000024';t.fillRect(Math.random()*1250-160,Math.random()*660,Math.random()*240,.75)}
const finish=C.createPattern(texture,'repeat')
function innerLid(){
 const rim=[[120,435],[84,118],[94,45],[201,-62],[921,-62],[1028,45],[1038,118],[1002,435]]
 C.save();trace(rim)

 C.drawImage(front,0,0,1122,138,0,-86,1122,154)
 C.drawImage(front,0,138,1122,136,0,68,1122,136)
 C.drawImage(front,0,274,1122,90,0,204,1122,160)
 C.drawImage(front,0,364,1122,1038,0,364,1122,1038)
 C.restore()
 C.lineCap='round'
 hairline(rim,'#101011',9)
 hairline(rim,grad(0,-65,0,435,'#777676','#545355','#373638','#353434'),4)
 hairline([[85,118],[203,8],[919,8],[1037,118]],'#777575',2.7)
 C.save();C.textAlign='center';C.font='34px Georgia';C.shadowColor='#180900';C.shadowBlur=3;C.shadowOffsetY=2
 C.fillStyle=grad(0,260,0,294,'#ffffff','#d8e7ff','#95aaca');C.fillText('A  U  R  A',561,290)
 C.restore()
}
const shell=[[169,217],[507,217],[596,281],[608,417],[607,474],[539,546],[141,546],[68,474],[67,417],[79,281]]
function trace(points){C.beginPath();points.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.closePath();C.clip()}
function casePart(path){
 C.save();C.translate(561,930);C.scale(1.85,1.95);C.translate(-338,-546)
 trace(path);C.drawImage(badge,0,0,676,778);C.restore()
}
function hairline(points,colour,width=2){
 C.beginPath();points.forEach(([x,y],n)=>n?C.lineTo(x,y):C.moveTo(x,y))
 C.lineWidth=width;C.strokeStyle=colour;C.lineJoin='round';C.stroke()
}
const brushed=grad(60,0,1062,0,'#242325','#151416','#363432','#504d4a','#332f30','#1d1b1c','#242224','#161516')
function lid(a){
 const v=Math.cos(Math.PI*a/2)-.94*Math.sin(Math.PI*a/2)
 const edge=435+495*v, thickness=95.55*(1-.2*Math.sin(a*Math.PI/2))
 if(v<0){
  C.save();C.translate(0,435);C.scale(1,-v/.94);C.translate(0,-435)
  C.beginPath();C.rect(0,-100,1122,535);C.clip();innerLid();C.restore()
 }
 if(v<-.22)return
 const f=Math.max(0,-v/.22),k=Math.max(v,0),y=edge-thickness
 C.save()
 if(k>0){
  C.translate(0,y);C.scale(1,k);C.translate(0,-834.45)
  casePart([[169,217],[507,217],[596,281],[608,417],[539,499],[141,499],[67,417],[79,281]])
  const silver=grad(60,0,1060,0,'#9c9995','#ded9d2','#736e6a','#dfdbd7','#686564','#b2afaa')
  hairline([[60,679],[82,416],[248,290],[874,290],[1038,416],[1061,679]],silver,2.3)
 }
 C.restore()
 C.save()
 if(f)C.globalAlpha=1-f
 const top=[[60,y-156*k],[196.55,y],[932.85,y],[1061,y-156*k]]
 const bottom=[[62,edge-140*k],[196.55,edge],[932.85,edge],[1059,edge-140*k]]
 const contour=top.concat([...bottom].reverse())
 poly(contour,brushed)
 C.save();trace(contour);C.globalAlpha*=.58;C.fillStyle=finish;C.fillRect(55,y-160,1015,265);C.restore()
 for(const n of [0,2]){
  poly([top[n],top[n+1],bottom[n+1],bottom[n]],grad(top[n][0],0,top[n+1][0],0,'#1a191a','#323030','#222123'))
  C.save();trace([top[n],top[n+1],bottom[n+1],bottom[n]]);C.globalAlpha*=.42;C.translate(top[n][0],top[n][1]);C.rotate(n?-.72*k:.72*k);C.fillStyle=finish;C.fillRect(-200,-200,500,500);C.restore()
  hairline([top[n?2:1],bottom[n?2:1]],'#77716c',1.6)
 }
 hairline(top,grad(60,0,1061,0,'#716f6b','#e4dfd7','#827f7c','#c6c2bc','#7e7b76'),2.4)
 hairline(bottom,'#100d0e',5)
 hairline(bottom,'#2862a7',2.8)
 C.restore()
}

const dial=document.createElement('div')
dial.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1024\" height=\"1536\" viewBox=\"0 0 1024 1536\"><defs><linearGradient id=\"ruby\" x1=\".12\" x2=\".82\" y2=\"1\"><stop stop-color=\"#ff6969\"/><stop offset=\".23\" stop-color=\"#ff293c\"/><stop offset=\".61\" stop-color=\"#fc0a23\"/><stop offset=\"1\" stop-color=\"#ac0014\"/></linearGradient> <linearGradient id=\"steel\" x2=\".15\" y2=\"1\"><stop stop-color=\"#fafbff\"/><stop offset=\".23\" stop-color=\"#868d93\"/><stop offset=\".42\" stop-color=\"#fbfdff\"/><stop offset=\".58\" stop-color=\"#b0b3b7\"/><stop offset=\".9\" stop-color=\"#45494e\"/><stop offset=\"1\" stop-color=\"#d2d6da\"/></linearGradient> <linearGradient id=\"facet\" x2=\"0\" y2=\"1\"><stop stop-color=\"#555c62\"/><stop offset=\".13\" stop-color=\"#f6f7f9\"/><stop offset=\".48\" stop-color=\"#c1c7ca\"/><stop offset=\".5\" stop-color=\"#575c64\"/><stop offset=\".84\" stop-color=\"#979fa6\"/><stop offset=\"1\" stop-color=\"#30343b\"/></linearGradient> <linearGradient id=\"orange\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#204f82\"/><stop offset=\"0.25\" stop-color=\"#458aca\"/><stop offset=\"0.5\" stop-color=\"#81bdf0\"/><stop offset=\"0.75\" stop-color=\"#458aca\"/><stop offset=\"1\" stop-color=\"#265e9a\"/></linearGradient> <radialGradient id=\"cap\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#fff\"/><stop offset=\".4\" stop-color=\"#c7cbd0\"/><stop offset=\".8\" stop-color=\"#777e85\"/><stop offset=\"1\" stop-color=\"#24272b\"/></radialGradient> <radialGradient id=\"amber\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffbb5c\"/><stop offset=\".4\" stop-color=\"#ff8409\"/><stop offset=\".8\" stop-color=\"#ed5500\"/><stop offset=\"1\" stop-color=\"#922e00\"/></radialGradient> <linearGradient id=\"ground\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel0\" x2=\".15\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".23\" stop-color=\"#eae8df\"/><stop offset=\".42\" stop-color=\"#b9b8b1\"/><stop offset=\".58\" stop-color=\"#686863\"/><stop offset=\".9\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"facet0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".13\" stop-color=\"#eae8df\"/><stop offset=\".48\" stop-color=\"#b9b8b1\"/><stop offset=\".5\" stop-color=\"#686863\"/><stop offset=\".84\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"orange0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffb066\"/><stop offset=\".15\" stop-color=\"#e97929\"/><stop offset=\".45\" stop-color=\"#c94c0c\"/><stop offset=\".51\" stop-color=\"#982c04\"/><stop offset=\".86\" stop-color=\"#d9530c\"/><stop offset=\"1\" stop-color=\"#722200\"/></linearGradient> <radialGradient id=\"cap0\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#eae8df\"/><stop offset=\".4\" stop-color=\"#b9b8b1\"/><stop offset=\".8\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></radialGradient> <radialGradient id=\"amber0\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffb066\"/><stop offset=\".4\" stop-color=\"#e97929\"/><stop offset=\".8\" stop-color=\"#c94c0c\"/><stop offset=\"1\" stop-color=\"#722200\"/></radialGradient> <linearGradient id=\"ground0\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift0\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel1\" x2=\".15\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".23\" stop-color=\"#9099a4\"/><stop offset=\".42\" stop-color=\"#515963\"/><stop offset=\".58\" stop-color=\"#232831\"/><stop offset=\".9\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"facet1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".13\" stop-color=\"#9099a4\"/><stop offset=\".48\" stop-color=\"#515963\"/><stop offset=\".5\" stop-color=\"#232831\"/><stop offset=\".84\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"orange1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".15\" stop-color=\"#f7ad77\"/><stop offset=\".45\" stop-color=\"#d37b47\"/><stop offset=\".51\" stop-color=\"#954421\"/><stop offset=\".86\" stop-color=\"#df8950\"/><stop offset=\"1\" stop-color=\"#79311b\"/></linearGradient> <radialGradient id=\"cap1\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#9099a4\"/><stop offset=\".4\" stop-color=\"#515963\"/><stop offset=\".8\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></radialGradient> <radialGradient id=\"amber1\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".4\" stop-color=\"#f7ad77\"/><stop offset=\".8\" stop-color=\"#d37b47\"/><stop offset=\"1\" stop-color=\"#79311b\"/></radialGradient> <linearGradient id=\"ground1\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift1\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel2\" x2=\".15\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".23\" stop-color=\"#53565a\"/><stop offset=\".42\" stop-color=\"#202327\"/><stop offset=\".58\" stop-color=\"#050608\"/><stop offset=\".9\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"facet2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".13\" stop-color=\"#53565a\"/><stop offset=\".48\" stop-color=\"#202327\"/><stop offset=\".5\" stop-color=\"#050608\"/><stop offset=\".84\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"orange2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ff9398\"/><stop offset=\".15\" stop-color=\"#ff3646\"/><stop offset=\".45\" stop-color=\"#458aca\"/><stop offset=\".51\" stop-color=\"#f43b00\"/><stop offset=\".86\" stop-color=\"#ff6500\"/><stop offset=\"1\" stop-color=\"#90000a\"/></linearGradient> <radialGradient id=\"cap2\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#53565a\"/><stop offset=\".4\" stop-color=\"#202327\"/><stop offset=\".8\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></radialGradient> <radialGradient id=\"amber2\" cx=\".33\" cy=\".21\" r=\".86\"><stop offset=\"0\" stop-color=\"#aacff5\"/><stop offset=\"0.3333333333333333\" stop-color=\"#62a3da\"/><stop offset=\"0.6666666666666666\" stop-color=\"#458aca\"/><stop offset=\"1\" stop-color=\"#183f6b\"/></radialGradient> <linearGradient id=\"ground2\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift2\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs> <defs><linearGradient id=\"edge\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#08090a\"/><stop offset=\".10\" stop-color=\"#393b3c\"/><stop offset=\".18\" stop-color=\"#727470\"/><stop offset=\".24\" stop-color=\"#292b2d\"/><stop offset=\".49\" stop-color=\"#17191b\"/><stop offset=\".5\" stop-color=\"#070809\"/><stop offset=\".78\" stop-color=\"#101112\"/><stop offset=\".88\" stop-color=\"#474948\"/><stop offset=\"1\" stop-color=\"#070707\"/></linearGradient><linearGradient id=\"cream\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b49f80\"/><stop offset=\".16\" stop-color=\"#f6e8ce\"/><stop offset=\".49\" stop-color=\"#efdfc3\"/><stop offset=\".52\" stop-color=\"#e9d8ba\"/><stop offset=\".87\" stop-color=\"#ebdabe\"/><stop offset=\"1\" stop-color=\"#b39b78\"/></linearGradient><linearGradient id=\"pearl\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8d9296\"/><stop offset=\".32\" stop-color=\"#ffffff\"/><stop offset=\".66\" stop-color=\"#f3f4f4\"/><stop offset=\"1\" stop-color=\"#95999a\"/></linearGradient> <filter id=\"shade\" x=\"-40%\" y=\"-110%\" width=\"180%\" height=\"340%\"><feDropShadow dx=\"1\" dy=\"2.4\" stdDeviation=\"1.65\" flood-opacity=\".78\"/></filter> <g id=\"base\"><image width=\"1024\" height=\"1536\" preserveAspectRatio=\"none\" href=\"aura-assets/final-2.webp\"/> <g transform=\"translate(662.7 824.5) rotate(42)\"><rect x=\"-24\" y=\"-20\" width=\"48\" height=\"40\" fill=\"url(#ground)\"/><text data-day=\"\" y=\"10\" fill=\"#fffaf2\" font-family=\"Arial\" font-size=\"28\" text-anchor=\"middle\">21</text></g></g> <filter id=\"s2\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s4\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s5\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s0\" filterUnits=\"userSpaceOnUse\" x=\"-265\" y=\"-265\" width=\"530\" height=\"530\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.8599999999999999\"/><feOffset dx=\"3.12\" dy=\"6\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s1\" filterUnits=\"userSpaceOnUse\" x=\"-340\" y=\"-340\" width=\"680\" height=\"680\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2.79\"/><feOffset dx=\"4.68\" dy=\"9\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s3\" filterUnits=\"userSpaceOnUse\" x=\"-366\" y=\"-366\" width=\"732\" height=\"732\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"3.7199999999999998\"/><feOffset dx=\"6.24\" dy=\"12\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter> <linearGradient id=\"rim\" x2=\".2\" y2=\"1\"><stop stop-color=\"#ccc8ba\"/><stop offset=\".23\" stop-color=\"#545350\"/><stop offset=\".52\" stop-color=\"#171818\"/><stop offset=\".85\" stop-color=\"#060607\"/><stop offset=\"1\" stop-color=\"#746f65\"/></linearGradient> <linearGradient id=\"lume\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b5b4b2\"/><stop offset=\".2\" stop-color=\"#ecebe7\"/><stop offset=\".8\" stop-color=\"#dedddb\"/><stop offset=\"1\" stop-color=\"#faf9f7\"/></linearGradient> <g id=\"marker\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171617\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#steel)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"#a8a8a6\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"#5d6064\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#facet)\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#413e3c\" stroke=\"#d1ccc3\" stroke-width=\".6\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#lume)\"/> <path d=\"M-34 -13.7H34M-34 -13V13\" stroke=\"#fff\" opacity=\".77\" stroke-width=\".65\" fill=\"none\"/></g><linearGradient id=\"cut\" x2=\"0.94\" y2=\"0.14\"><stop offset=\"0\" stop-color=\"#343336\"/><stop offset=\"0.1\" stop-color=\"#878584\"/><stop offset=\"0.2\" stop-color=\"#dedbd5\"/><stop offset=\"0.3\" stop-color=\"#fffffd\"/><stop offset=\"0.4\" stop-color=\"#b0aead\"/><stop offset=\"0.5\" stop-color=\"#606164\"/><stop offset=\"0.6\" stop-color=\"#333438\"/><stop offset=\"0.7\" stop-color=\"#777879\"/><stop offset=\"0.8\" stop-color=\"#edebe7\"/><stop offset=\"0.9\" stop-color=\"#bfbebb\"/><stop offset=\"1\" stop-color=\"#525253\"/></linearGradient><linearGradient id=\"wall\" x2=\"1\" y2=\"0.08\"><stop offset=\"0\" stop-color=\"#141619\"/><stop offset=\"0.14285714285714285\" stop-color=\"#48484a\"/><stop offset=\"0.2857142857142857\" stop-color=\"#969698\"/><stop offset=\"0.42857142857142855\" stop-color=\"#515254\"/><stop offset=\"0.5714285714285714\" stop-color=\"#252629\"/><stop offset=\"0.7142857142857143\" stop-color=\"#111215\"/><stop offset=\"0.8571428571428571\" stop-color=\"#454549\"/><stop offset=\"1\" stop-color=\"#858587\"/></linearGradient><linearGradient id=\"tip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fafafa\"/><stop offset=\"0.25\" stop-color=\"#98989a\"/><stop offset=\"0.5\" stop-color=\"#48484b\"/><stop offset=\"0.75\" stop-color=\"#1b1c1f\"/><stop offset=\"1\" stop-color=\"#737375\"/></linearGradient><linearGradient id=\"orangeCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9c3506\"/><stop offset=\"0.16666666666666666\" stop-color=\"#f17b12\"/><stop offset=\"0.3333333333333333\" stop-color=\"#ffad4a\"/><stop offset=\"0.5\" stop-color=\"#ff8206\"/><stop offset=\"0.6666666666666666\" stop-color=\"#ff7503\"/><stop offset=\"0.8333333333333334\" stop-color=\"#eb5901\"/><stop offset=\"1\" stop-color=\"#8b2b04\"/></linearGradient><linearGradient id=\"whiteCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#999b9e\"/><stop offset=\"0.2\" stop-color=\"#f1efec\"/><stop offset=\"0.4\" stop-color=\"#ffffff\"/><stop offset=\"0.6\" stop-color=\"#fcfbf8\"/><stop offset=\"0.8\" stop-color=\"#e0dfdd\"/><stop offset=\"1\" stop-color=\"#b1b2b4\"/></linearGradient><linearGradient id=\"recess\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#686666\"/><stop offset=\"0.16666666666666666\" stop-color=\"#c5c4c1\"/><stop offset=\"0.3333333333333333\" stop-color=\"#e1dfdb\"/><stop offset=\"0.5\" stop-color=\"#efede9\"/><stop offset=\"0.6666666666666666\" stop-color=\"#e9e9e6\"/><stop offset=\"0.8333333333333334\" stop-color=\"#dfdfdd\"/><stop offset=\"1\" stop-color=\"#d7d7d6\"/></linearGradient><linearGradient id=\"lathe\" x2=\"0.83\" y2=\"0.39\"><stop offset=\"0\" stop-color=\"#222429\"/><stop offset=\"0.125\" stop-color=\"#636569\"/><stop offset=\"0.25\" stop-color=\"#e9e6dd\"/><stop offset=\"0.375\" stop-color=\"#fffdf8\"/><stop offset=\"0.5\" stop-color=\"#9a9895\"/><stop offset=\"0.625\" stop-color=\"#414144\"/><stop offset=\"0.75\" stop-color=\"#17181a\"/><stop offset=\"0.875\" stop-color=\"#959594\"/><stop offset=\"1\" stop-color=\"#faf8f3\"/></linearGradient><g id=\"newmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#cut)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#tip)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#lathe)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#wall)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#fff\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#cut)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#242427\" stroke=\"url(#lathe)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><linearGradient id=\"grain\" x2=\"0.95\" y2=\"0.17\"><stop offset=\"0\" stop-color=\"#626160\"/><stop offset=\"0.125\" stop-color=\"#9d9c99\"/><stop offset=\"0.25\" stop-color=\"#b6b4af\"/><stop offset=\"0.375\" stop-color=\"#d0ceca\"/><stop offset=\"0.5\" stop-color=\"#a3a19e\"/><stop offset=\"0.625\" stop-color=\"#81817f\"/><stop offset=\"0.75\" stop-color=\"#747475\"/><stop offset=\"0.875\" stop-color=\"#939394\"/><stop offset=\"1\" stop-color=\"#babab8\"/></linearGradient><linearGradient id=\"turned\" x2=\"0.56\" y2=\"0.67\"><stop offset=\"0\" stop-color=\"#565759\"/><stop offset=\"0.14285714285714285\" stop-color=\"#9c9b99\"/><stop offset=\"0.2857142857142857\" stop-color=\"#c2c2bf\"/><stop offset=\"0.42857142857142855\" stop-color=\"#b5b5b3\"/><stop offset=\"0.5714285714285714\" stop-color=\"#858481\"/><stop offset=\"0.7142857142857143\" stop-color=\"#535354\"/><stop offset=\"0.8571428571428571\" stop-color=\"#737373\"/><stop offset=\"1\" stop-color=\"#a09f9c\"/></linearGradient><linearGradient id=\"low\" x2=\"1\" y2=\"0.21\"><stop offset=\"0\" stop-color=\"#292a2c\"/><stop offset=\"0.2\" stop-color=\"#595959\"/><stop offset=\"0.4\" stop-color=\"#7d7c7a\"/><stop offset=\"0.6\" stop-color=\"#535353\"/><stop offset=\"0.8\" stop-color=\"#303031\"/><stop offset=\"1\" stop-color=\"#474749\"/></linearGradient><linearGradient id=\"side\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bdbcba\"/><stop offset=\"0.3333333333333333\" stop-color=\"#888783\"/><stop offset=\"0.6666666666666666\" stop-color=\"#4c4b49\"/><stop offset=\"1\" stop-color=\"#666668\"/></linearGradient><linearGradient id=\"fire\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#174271\"/><stop offset=\"0.25\" stop-color=\"#397ebc\"/><stop offset=\"0.5\" stop-color=\"#7ab8ec\"/><stop offset=\"0.75\" stop-color=\"#458aca\"/><stop offset=\"1\" stop-color=\"#245591\"/></linearGradient><linearGradient id=\"ivory\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a2a19f\"/><stop offset=\"0.25\" stop-color=\"#e4e2de\"/><stop offset=\"0.5\" stop-color=\"#f8f7f3\"/><stop offset=\"0.75\" stop-color=\"#ecebe8\"/><stop offset=\"1\" stop-color=\"#c4c4c1\"/></linearGradient><linearGradient id=\"hub\" x2=\"0.25\" y2=\"1\"><stop offset=\"0\" stop-color=\"#101114\"/><stop offset=\"0.3333333333333333\" stop-color=\"#222326\"/><stop offset=\"0.6666666666666666\" stop-color=\"#343436\"/><stop offset=\"1\" stop-color=\"#161618\"/></linearGradient><linearGradient id=\"collar\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#0e0e0f\"/><stop offset=\"0.14285714285714285\" stop-color=\"#4c4a49\"/><stop offset=\"0.2857142857142857\" stop-color=\"#9a9998\"/><stop offset=\"0.42857142857142855\" stop-color=\"#555456\"/><stop offset=\"0.5714285714285714\" stop-color=\"#28272a\"/><stop offset=\"0.7142857142857143\" stop-color=\"#39393b\"/><stop offset=\"0.8571428571428571\" stop-color=\"#101011\"/><stop offset=\"1\" stop-color=\"#050506\"/></linearGradient><linearGradient id=\"lip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#061337\"/><stop offset=\"0.16666666666666666\" stop-color=\"#102360\"/><stop offset=\"0.3333333333333333\" stop-color=\"#173787\"/><stop offset=\"0.5\" stop-color=\"#254b9d\"/><stop offset=\"0.6666666666666666\" stop-color=\"#183982\"/><stop offset=\"0.8333333333333334\" stop-color=\"#0c245c\"/><stop offset=\"1\" stop-color=\"#061130\"/></linearGradient><linearGradient id=\"ridge\" x2=\"0.02\" y2=\"1\"><stop offset=\"0\" stop-color=\"#141416\"/><stop offset=\"0.2\" stop-color=\"#3d3d40\"/><stop offset=\"0.4\" stop-color=\"#939395\"/><stop offset=\"0.6\" stop-color=\"#535354\"/><stop offset=\"0.8\" stop-color=\"#27272a\"/><stop offset=\"1\" stop-color=\"#101013\"/></linearGradient><clipPath id=\"zones\"><circle cx=\"502\" cy=\"540\" r=\"86\"/><circle cx=\"346\" cy=\"680\" r=\"86\"/><circle cx=\"503\" cy=\"823\" r=\"86\"/></clipPath><filter id=\"warm\" color-interpolation-filters=\"sRGB\"><feComponentTransfer><feFuncR type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".012\"/><feFuncG type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".009\"/><feFuncB type=\"gamma\" amplitude=\"1\" exponent=\".81\" offset=\".004\"/></feComponentTransfer></filter><clipPath id=\"sil\"><path d=\"M0 0H1024V584H942V592H925V781H942V790H1024V1536H0Z\"/></clipPath><g id=\"satmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#grain)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#side)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#turned)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#low)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#c8c6c3\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#grain)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#635f5a\" stroke=\"url(#turned)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><clipPath id=\"curve\"><path d=\"M0 0H1024V584H942Q942 592 925 596V778Q942 780 942 790H1024V1536H0Z\"/></clipPath><filter id=\"blend\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\" color-interpolation-filters=\"sRGB\"><feGaussianBlur stdDeviation=\".48\"/><feColorMatrix values=\".96 0 0 0 .012 0 .933 0 0 .008 0 0 .903 0 .005 0 0 0 1 0\"/></filter></defs><defs><linearGradient id=\"point\" x2=\"0.15\" y2=\"1\"><stop offset=\"0\" stop-color=\"#265e95\"/><stop offset=\"0.3333333333333333\" stop-color=\"#76b6ec\"/><stop offset=\"0.6666666666666666\" stop-color=\"#458aca\"/><stop offset=\"1\" stop-color=\"#235a8a\"/></linearGradient></defs><g clip-path=\"url(#curve)\"><use href=\"#base\"/></g><g transform=\"scale(.7518355 .752941) translate(1160 692)\"><path d=\"M69 104Q69 97 79 98Q95 99 95 130V311Q95 343 79 343Q69 344 69 337Z\" fill=\"#060606\"/><path d=\"M70 102L78 99V341L70 338Z\" fill=\"url(#collar)\"/><path d=\"M78 100L83 101Q94 110 94 131V311Q94 329 83 340L78 341Z\" fill=\"url(#lip)\"/><path d=\"M79 102V339\" stroke=\"#88a9ea\" opacity=\".5\" stroke-width=\"1.2\"/><path d=\"M83 102Q92 111 92 131V311Q92 330 83 339\" stroke=\"#081739\" opacity=\".45\" stroke-width=\"1.4\" fill=\"none\"/></g><g transform=\"scale(.7518355 .752941)\"><use href=\"#satmark\" transform=\"translate(963 1064) rotate(30) scale(1.024 1.09)\"/><g filter=\"url(#blend)\"><use href=\"#satmark\" transform=\"translate(842 1187) rotate(57) scale(1.17 1.02)\"/></g></g><g transform=\"translate(346 680)\" filter=\"url(#s2)\"><g data-i=\"2\" transform=\"rotate(219342)\"><g transform=\"scale(0.425)\"><g><g transform=\"scale(2.3529411764705883)\"><path d=\"M0 -3.4L62 -2.4L70 0L62 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L62 1.55L70 0L62 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L62 -1.8L69 0L62 1.6L0 2.3Z\" fill=\"url(#ivory)\"/> <path d=\"M8 -2.55L62 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#ivory)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(502 540)\" filter=\"url(#s4)\"><g data-i=\"4\" transform=\"rotate(1620.4)\"><g transform=\"scale(0.44)\"><g><g transform=\"scale(2.272727272727273)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 823)\" filter=\"url(#s5)\"><g data-i=\"5\" transform=\"rotate(-18.733333333333334)\"><g transform=\"scale(0.5)\"><g><g transform=\"scale(2)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s0)\"><g data-i=\"0\" transform=\"rotate(214.76666666666665)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-35 -6H41V6H-35Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -12.76L193 -14.74L199 -22L247 0L199 22L193 14.74L33 12.76L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -7.7L195 -9.8L199 -13L232 0L199 13L195 9.8L22 7.7Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"19\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"16.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s1)\"><g data-i=\"1\" transform=\"rotate(3567.2)\"><g transform=\"scale(0.79)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-36 -6H41V6H-36Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -9.28L292 -10.72L298 -16L342 0L298 16L292 10.72L33 9.28L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -5.65L294 -7.25L298 -9L328 0L298 9L294 7.25L22 5.65Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"18\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"15.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s3)\"><g data-i=\"3\" transform=\"rotate(51222)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 0.732564)\"><path d=\"M-39 -3.2H347V3.2H-39Z\" fill=\"url(#orange)\" stroke=\"#458aca\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M334 0L328 -13.55L366.55 0L328 13.55Z\" fill=\"url(#point)\"/></g><path d=\"M-40 0H-78.7\" stroke=\"#918a82\" stroke-width=\"1.45\"/><rect x=\"-46.5\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-45.419999999999995\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-44.519999999999996\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-42.599999999999994 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-71.05\" y=\"-6.5\" width=\"23.4\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-69.97\" y=\"-5.42\" width=\"21.24\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-69.07\" y=\"-4.52\" width=\"19.44\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-67.14999999999999 -1.8 q.8 -1.45 2.65 -1.45 h10.5\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-85.2\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-84.12\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-83.22\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-81.3 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#16191c\" stroke=\"#10294c\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"13\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"8.969999999999999\" fill=\"url(#amber2)\" stroke=\"#10294c\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"4.68\" fill=\"#08090a\" stroke=\"#458aca\" stroke-width=\"1\"/></g></g></g></g><defs><filter id=\"soft\"><feGaussianBlur stdDeviation=\"2\"/></filter><g id=\"oct\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(1 5)\" fill=\"#130903\" filter=\"url(#soft)\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(0 2)\" fill=\"#191718\" stroke=\"#0a0908\" stroke-width=\"2\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" fill=\"url(#steel2)\" stroke=\"#272321\"/><path d=\"M-11 -24H11L9 -20H-9L-20 -9L-24 -11Z\" fill=\"#faf6ea\" opacity=\".74\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.81)\" fill=\"url(#grain)\" stroke=\"#45413e\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.65)\" fill=\"url(#cream)\" stroke=\"#473c31\" stroke-width=\"2.5\"/></g></defs><g transform=\"scale(.7518355 .752941) translate(240 470)\"><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(424 17) rotate(0)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(627 70) rotate(30)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(775 218) rotate(60)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(828 424) rotate(90)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(777 627) rotate(120)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(632 779) rotate(150)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(429 835) rotate(180)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(223 781) rotate(210)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(75 631) rotate(240)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(19 425) rotate(270)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(74 221) rotate(300)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(222 73) rotate(330)\"/><g transform=\"translate(427 15.00487213609955)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(626.7545566906374 70.2995652387734)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(771.4632787930768 220.63554127679745)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(825.9996882791806 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(772.9372869470469 622.8313060614771)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(637.3989773527951 771.5096449804352)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(429 836.9805584714786)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(218.7703495855906 778.7001292326356)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(74.27946203841121 628.0342051405978)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(18.000307125422978 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(72.80983383965112 219.5240624248894)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(223.50096137223596 69.5798721172307)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g></g></svg>"
dial.style.cssText='position:absolute;pointer-events:none;left:28.4314%;top:29.1726%;width:43.58%;height:40.81%;clip-path:ellipse(29.2% 19.46% at 49.12% 43.88%);display:none'
const svg=dial.firstElementChild
svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.setAttribute('preserveAspectRatio','none')
$('.box').append(dial)
const displays=[svg].map(s=>({day:s.querySelector('[data-day]'),hands:Array.from({length:6},(_,i)=>s.querySelector('[data-i="'+i+'"]'))}))
let phase=0,playing=false
function tickDial(t){
 const now=new Date(),sec=now.getSeconds()+now.getMilliseconds()/1000,min=now.getMinutes()+sec/60
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const blend=(start,end,x)=>start+((end-start+540)%360-180)*x
 const fast=reduce.matches
 const main=fast?1:ease((t-1.92)/1.36)

 const angles=[blend(305,(now.getHours()%12)*30+min/2,main),blend(54,min*6,main),now.getSeconds()*6,0,0,0]
 for(const {day,hands} of displays){
 if(day.textContent!==String(now.getDate()))day.textContent=now.getDate()
 hands.forEach((h,i)=>{const r='rotate('+(angles[i]-90)+')';if(h.getAttribute('transform')!==r)h.setAttribute('transform',r)})
 }
}
let quartzFrame=0,previousSecond=-1
function quartzTick(){
 const second=new Date().getSeconds()
 if(second!==previousSecond){
  previousSecond=second
  const hand=displays[0].hands[2],value='rotate('+(second*6-90)+')'
  if(hand.getAttribute('transform')!==value)hand.setAttribute('transform',value)
 }
 quartzFrame=requestAnimationFrame(quartzTick)
}
function visibility(a){
 const show=a>.46
 dial.style.display=show?'block':'none'

 if(show)tickDial(phase)
 if(show&&!quartzFrame)quartzTick()
 if(!show&&quartzFrame){cancelAnimationFrame(quartzFrame);quartzFrame=0}
}
setInterval(()=>{if(!playing&&angle===1&&!document.hidden&&this.getClientRects().length)tickDial(4)},100)

function draw(a,d){visibility(a);
C.fillStyle='#080808';C.setTransform(2,0,0,2,0,224);C.imageSmoothingQuality="high";C.fillRect(0,-112,1122,1722)
C.save();const zoom=1

C.save()
C.shadowColor='#000';C.shadowBlur=40;C.shadowOffsetY=18
poly([[64,802],[1058,802],[1048,1146],[923,1276],[201,1276],[73,1146]],'#0b0a0a')
C.restore()
casePart([[68,473],[141,545],[539,545],[607,473],[601,658],[536,726],[143,726],[75,659]])
if(a>0){
 const border=[[64,790],[114,518],[164,480],[164,435],[958,435],[958,480],[1008,518],[1058,790]]
 C.save();trace([...border,[933,929],[195,929]])
 C.drawImage(front,0,435,1122,495,0,435,1122,495)
 C.fillStyle='rgba(0,0,0,'+Math.max(0,.86-1.32*a)+')';C.fillRect(0,431,1122,501)
 C.restore()
 for(const side of [border.slice(0,3),border.slice(5)]){
 hairline(side,'#161617',9);hairline(side,'#4f4e50',4.2)
 }
}
lid(a)
hairline([[62,790],[196.55,930],[932.85,930],[1059,790]],'#081322',6)
hairline([[62,790],[196.55,930],[932.85,930],[1059,790]],'#2862a7',3)
hairline([[62,791],[74.5,1149],[200,1281],[927,1281],[1048,1149],[1059,791]],'#454343',3.5)
hairline([[197,933],[200,1280]],'#585552',3.1)
hairline([[933,933],[927,1280]],'#484546',3.1)
casePart([[277,511],[398,511],[400,570],[394,575],[282,575],[276,570]])
if(d>0){
const y=1154+238*d,w=45*d,L=245-w,R=877+w
C.fillStyle='#080607';C.fillRect(245,1154,632,80)
C.save();C.shadowColor='#000';C.shadowBlur=18+24*d;C.shadowOffsetY=16+20*d
poly([[245,1154],[877,1154],[R,y+76],[L,y+76]],'#09090a');C.restore()
C.save();C.beginPath();C.rect(185,1154,752,335);C.clip()
const bed=[[245,1154],[877,1154],[R,y],[L,y]]
poly(bed,grad(0,1154,0,y+1,'#070708','#151416','#252324','#151416'))
C.save();trace(bed)
const card=[[286,y-214],[836,y-214],[R-31,y-17],[L+31,y-17]]
C.beginPath()
card.forEach(([x,t],i)=>{let q=card[(i+1)%4];if(!i)C.moveTo(x+10,t);C.arcTo(q[0],q[1],...card[(i+2)%4],7)})
C.closePath();C.fillStyle=grad(0,y-214,0,y,'#100f11','#232122','#141314');C.fill()
C.lineWidth=4.3;C.strokeStyle='#39669f';C.stroke()
C.textAlign='center';C.fillStyle='#f3e5d2';C.font='30px Georgia';C.fillText('T H E   S I G N A L',561,y-110);C.font='italic 25px Georgia';C.fillText('Some things don’t need to be said.',561,y-57)
C.fillStyle='#e52b27';C.beginPath();C.arc(526,y-166,5,0,7);C.moveTo(601,y-166);C.arc(596,y-166,5,0,7);C.fill();C.fillRect(544,y-170,34,8)
C.fillStyle=grad(0,1154,0,1182,'#000b','#0000');C.fillRect(240,1154,643,28);C.restore()
const edgeMetal=grad(L,0,R,0,'#645f5a','#a29c96','#484543','#78736e','#484444')
hairline([[L,y],[245,1154],[877,1154],[R,y]],edgeMetal,4.6)
C.drawImage(front,222,1245,678,82,L,y,R-L,80)
hairline([[L,y+78],[L,y],[R,y],[R,y+78]],edgeMetal,4)
hairline([[L,y+78],[R,y+78]],'#555252',3.8)
C.restore()
}
C.restore()
present();clasp.style.top=(925*zoom)/14.02+'%';tray.style.top=((1194+238*d)*zoom)/14.02+'%'
}
const copy=[['01 / The Signature Case','Press the Signal to begin.','Open the case'],['02 / Aura Blue','Press the lower Signal to discover the message.','Open the drawer'],['03 / The Signal','Some things don’t need to be said.','Close the drawer']]
const memoryKey='ravero.blue.revealed'
let opened=false
try{opened=sessionStorage.getItem(memoryKey)==='yes'}catch{}
function update(){
if(state && !opened){
 opened=true
 try{sessionStorage.setItem(memoryKey,'yes')}catch{}
}
$('#replay').disabled=false
$('#buy').hidden=!state
$('.invite').hidden=opened
$('#hint').hidden=state!==1
let [stage,line,label]=copy[state]
if(state===1)line='Your Aura awaits.'
if(!state && opened){line='Tap the Signal to open the case.';label='Open again'}
$('.step').textContent=stage;$('p').textContent=line;next.textContent=label;closeBtn.hidden=!state
clasp.setAttribute('aria-label',state?'Close case':'Open case');tray.setAttribute('aria-label',state===2?'Close Signal drawer':'Open Signal drawer')
tray.disabled=!state;next.disabled=clasp.disabled=closeBtn.disabled=false
root.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',i<=state))
guide.hidden=true;if(!state){clasp.append(guide);timer=setTimeout(()=>guide.hidden=false,250)}
}
function animate(from,to,ms,fn){return new Promise(resolve=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches){fn(to);resolve();return}
let start=performance.now()
function tick(now){let x=Math.min(1,Math.max(0,(now-start)/ms));fn(from+(to-from)*x*x*(3-2*x));if(x<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)
})}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sound=new Audio('aura-assets/pair-open.wav')
function cue(id){
 sound.pause()
 sound.src='aura-assets/pair-'+id+'.wav'
 sound.play().catch(e=>{if(e.name!=='AbortError')$('#sound').textContent='Audio unavailable'})
}
sound.preload='auto'
this.stopAudio=()=>sound.pause()
$('#sound').onclick=()=>{
 sound.muted=!sound.muted
 $('#sound').textContent=sound.muted?'Sound off':'Sound on'
 $('#sound').setAttribute('aria-pressed',String(!sound.muted))
}
$('#replay').onclick=()=>{if(!busy){angle=slide=state=0;go(1)}}
let seed=249
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const motes=Array.from({length:90},()=>[rnd(),rnd(),rnd(),rnd(),rnd()])
const vapor=document.createElement('canvas');vapor.width=480;vapor.height=320
let z=vapor.getContext('2d')
for(let i=0;i<170;i++){
let u=rnd(),x=73+330*u,y=165+43*Math.sin(u*6)+(rnd()-.5)*67,r=20+rnd()*56
let g=z.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#f2f6ff26');g.addColorStop(.52,'#f4f8ff09');g.addColorStop(1,'#ffffff00');z.fillStyle=g;z.fillRect(x-r,y-r,2*r,2*r)
}
function effects(t){
if(t<=.45||t>=3.5)return
let u=(t-.45)/3.05,env=Math.sin(Math.PI*u)**1.3
C.save();C.globalCompositeOperation='screen'
{
let light=C.createRadialGradient(561,646,30,561,646,480)
light.addColorStop(0,'#428cff18');light.addColorStop(.52,'#2976dba8');light.addColorStop(1,'#1050b800');C.globalAlpha=env*.46;C.fillStyle=light;C.fillRect(40,125,1040,1040)
}
for(let j=0;j<6;j++){
C.save();C.globalAlpha=env*.19
C.translate(550+Math.sin(j*3.6+u*3)*260,815-u*(560+44*j)-j*25)
C.rotate(.36*Math.sin(j*5+u*5));C.scale((.7+u*.85)*(j%2?1:-1),.56+u*.56)
C.drawImage(vapor,-240,-160);C.restore()
}
for(let [a,b,c,d,e] of motes.slice(0,34)){
let v=(u-b*.32)/.68;if(v<=0||v>=1)continue
let x=560+(a-.5)*(500+v*415)+42*Math.sin(e*8+v*4),y=839-165*d-v*(390+c*410),r=1.1+3*d
C.globalAlpha=Math.sin(Math.PI*v)*(.68+.32*Math.cos(16*v+e*13))
let h=C.createRadialGradient(x,y,0,x,y,r*6);h.addColorStop(0,'#fffad9');h.addColorStop(.16,'#b6dcff');h.addColorStop(.4,'#418aff3d');h.addColorStop(1,'#418aff00');C.fillStyle=h;C.fillRect(x-r*6,y-r*6,12*r,12*r)
if(e>.84){C.fillStyle='#fff4cc';poly([[x,y-5*r],[x+.43*r,y-.4*r],[x+3*r,y],[x+.43*r,y+.4*r],[x,y+5*r],[x-.43*r,y+.4*r],[x-3*r,y],[x-.43*r,y-.4*r]],'#fff5db')}
}
C.restore()
}
function reveal(){$('#hint').hidden=true;$('.invite').hidden=true;playing=true;phase=0;
$(".step").textContent="02 / Aura Blue";$("p").textContent='The Aura.';next.textContent="Opening…";next.disabled=true
cue('open')
return animate(0,1,3500,e=>{let t=(.5-Math.asin(1-2*e)/Math.PI)*3.5
phase=t;if(t>1.1)$("p").textContent="Your time begins now.";let k=Math.min(1,Math.max(0,(t-.15)/1.84));angle=k*k*(3-2*k);draw(angle,0);if(!reduce.matches)effects(t);present()})
}

$('#buy').onclick=e=>{
 e.preventDefault()
 const dest=document.getElementById('makeYours')
 dest.focus({preventScroll:true})
 dest.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
async function go(target){
if(busy||state===target)return
busy=true;$('#replay').disabled=true;if(!target)cue(slide?'both':'lock');else if(target===2)cue('slide');else if(slide)cue('return');clearTimeout(timer);guide.hidden=true
if(slide&&target<2)await animate(1,0,850,x=>draw(angle,slide=x))
if(target!==0&&!angle)await reveal()
if(target===2)await animate(0,1,1150,x=>draw(1,slide=x+.052*Math.sin(Math.PI*Math.min(1,x/.16))*(1-x)))
if(!target)await animate(1,0,1500,x=>draw(angle=x,0))
playing=false;state=target;busy=false;update()
}
clasp.disabled=true
Promise.all([front.decode(),loadCase()]).then(()=>{draw(0,0);update();clasp.onclick=()=>go(state?0:1);next.onclick=()=>go(state===2?1:state+1);tray.onclick=()=>go(state===2?1:2);closeBtn.onclick=()=>go(0);root.addEventListener('keydown',e=>{if(e.key==='Escape')go(0)})})

 }
})
;
customElements.define('black-ritual',class extends HTMLElement {
 connectedCallback(){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    observer.disconnect()
    if(!this.shadowRoot)this.mount()
   }
  },{rootMargin:'900px'})
  observer.observe(this)
 }
 disconnectedCallback(){this.stopAudio?.()}
 mount(){
 new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))this.stopAudio?.()}).observe(this)
 const root=this.attachShadow({mode:'open'})
 root.innerHTML=`<style>
*{box-sizing:border-box}:host{margin:0;background:#090909;color:#faf6ee;font:16px Arial,sans-serif}.ritualLayout{display:flex;align-items:center;justify-content:center;gap:6vw;min-height:calc(100svh - 78px);padding:28px 5vw}.box{position:relative;width:min(49vw,65svh);aspect-ratio:1122/1402;isolation:isolate}canvas{position:absolute;top:-7.989%;left:0;width:100%;mask-image:linear-gradient(transparent,#000 2% 96%,transparent),linear-gradient(90deg,transparent,#000 5% 95%,transparent);mask-composite:intersect}section{width:min(39vw,490px)}small,.step{font-size:12px;letter-spacing:.22em;font-weight:600;text-transform:uppercase;color:#c3bcb4}.signal{color:#ff362e;margin-right:14px;letter-spacing:.06em}h2{font:normal clamp(54px,6.5vw,109px)/1 Georgia;letter-spacing:-.065em;margin:22px 0}em{font:italic clamp(21px,2vw,32px)/1.2 Georgia;color:#cec6bb}aside{margin-top:58px;border-top:1px solid #37332f;padding-top:24px}.step{color:#ff6371}p{line-height:1.5;color:#e1ded9;margin:15px 0 24px}button{font:inherit;color:inherit;cursor:pointer;background:none;border:none;min-height:44px}button:focus-visible{outline:2px solid #ba1027;outline-offset:4px}button:disabled{cursor:default}.hit{position:absolute;left:50%;width:22%;min-width:55px;height:8%;transform:translate(-50%,-50%);border-radius:20px;touch-action:manipulation}#clasp{top:67%}#tray{top:91.8%;width:59%}.guide{position:absolute;left:50%;top:50%;pointer-events:none}.guide:before{display:none;content:"";position:absolute;inset:-16px;border-radius:50%;border:1px solid #ff6371;animation:ring 2s infinite}.guide svg{position:absolute;width:clamp(44px,5.6vw,78px);left:-9px;bottom:-3px;filter:drop-shadow(0 2px 4px #000);animation:press 2s ease-in-out infinite}@keyframes press{0%,80%,100%{transform:translate(5px,-9px)}38%,55%{transform:translate(0,0)}}@keyframes ring{0%,30%{transform:scale(.7)}75%,100%{transform:scale(1.6);opacity:0}}
.actions{display:flex;gap:20px;align-items:center}#next{background:#ba1027;border-radius:2px;color:#ffffff;padding:14px 24px;font-weight:600}#next:hover{background:#da1932}#close{color:#c9c5bd;font-size:14px;text-decoration:underline;text-underline-offset:5px}.pip{display:flex;gap:7px;margin-top:32px}.pip i{width:39px;height:2px;background:#393733}.pip .on{background:#ee2338}
@media(max-width:760px){.ritualLayout{flex-direction:column;padding:20px 5vw;gap:12px}.box{width:min(88vw,40svh)}section{width:100%;text-align:center}h2{font-size:clamp(42px,12vw,64px);margin:10px 0}small,.step{font-size:10px}aside{margin-top:18px;padding-top:15px}p{font-size:15px;margin:10px 0 14px}.actions,.pip{justify-content:center}.pip{margin-top:18px}.guide svg{width:44px}}
@media(prefers-reduced-motion:reduce){.guide svg,.guide:before{animation:none}}
aside{margin-top:32px}.pip{display:none}footer{display:flex;gap:22px;margin-top:16px}footer button{padding:0;color:#e4e4e4;font-size:14px}footer button:disabled{opacity:.45}.legal{font:13px/1.5 Arial;color:#aaa59f;margin:8px 0 0;max-width:44ch}
@media(max-width:760px){.box{width:min(86vw,37svh)}aside{margin-top:12px;padding-top:10px}footer{margin-top:4px;justify-content:center}.legal{font-size:12px;margin:0 auto}.ritualLayout{gap:7px}h2{margin:6px 0}p{margin:6px 0 12px}.actions{gap:14px}#next{padding:12px 16px}}
@media(max-width:760px){.box{margin-bottom:min(16vw,6.86svh)}}@media(min-width:761px){.ritualLayout{padding-bottom:max(28px,min(9.1vw,12.1svh))}}.box{margin-top:min(4.9vw,6.5svh)}@media(max-width:760px){.box{margin-top:min(8.6vw,3.7svh)}}.invite{display:block;font:normal clamp(22px,2vw,34px)/1.2 Georgia;margin:16px 0 5px}.invite[hidden]{display:none}.invite+p{margin-top:8px}@media(max-width:760px){.invite{margin-top:10px;font-size:21px}}footer{align-items:center;flex-wrap:wrap;column-gap:16px}#buy{color:#fff;font:500 14px Arial;text-decoration:underline;text-underline-offset:5px;padding:11px 0}#buy[hidden]{display:none}#buy:not([hidden]){display:inline-flex;align-items:center;justify-content:center;width:220px;height:50px;box-sizing:border-box;border:1px solid #ba1027;border-radius:2px;font:600 17px Arial;text-decoration:none;color:#fff;position:relative;overflow:hidden;animation:invitation .42s ease-out}
#buy:not([hidden]){background:#ba1027;color:#ffffff}
@keyframes invitation{from{opacity:0;transform:translateY(4px)}}
#buy:focus-visible{outline:2px solid white;outline-offset:4px}
#buy:hover{filter:brightness(1.12)}
#buy:not([hidden])~.actions #next,#buy:not([hidden])~.actions #close{color:#dedad2;background:none;font:14px Arial;text-decoration:underline;text-underline-offset:4px;padding:0;min-height:44px}
#buy:not([hidden])~footer{margin-top:0}
@media(max-width:760px){#buy:not([hidden]){height:46px;width:min(260px,90%)}section:has(#buy:not([hidden])) footer button{min-height:36px}}
@media(prefers-reduced-motion:reduce){#buy:not([hidden]){animation:none}}
#hint{display:block;color:#dacfc3;font:15px/1.4 Arial;margin:14px 0 0}#hint[hidden]{display:none}
@media(max-width:760px){.ritualLayout{padding-top:6px}.box{width:min(86vw,35svh);margin-bottom:min(14vw,5.6svh)}#hint{font-size:14px;margin:9px auto 0;max-width:32ch}section:has(#buy:not([hidden])) aside{margin-top:8px;padding-top:7px}}

@media(max-width:760px){
.ritualLayout{padding:6px 4vw calc(20px + env(safe-area-inset-bottom));gap:4px;min-height:calc(100svh - 65px)}
.box{width:clamp(165px,calc(65svh - 276px - env(safe-area-inset-bottom)),min(35svh,86vw));margin-bottom:min(11vw,4.6svh)}
section:has(#buy:not([hidden])) .actions,section:has(#buy:not([hidden])) footer{display:inline-flex;gap:12px;margin:0;vertical-align:middle}
section:has(#buy:not([hidden])) footer{margin-left:12px}
#buy:not([hidden]){display:flex;margin:auto}
#hint{margin:7px auto 0;max-width:none;font-size:14px}
.legal{line-height:1.35;text-wrap:balance}
footer{margin:0}
aside{margin-top:8px;padding-top:7px}
.invite{margin-top:6px}
}
@media(max-width:760px){
 .ritualLayout{display:flex;flex-direction:column;justify-content:center;padding:12px 4vw;gap:3px;text-align:center}
 section{display:contents}
 section>small,section>h2,section>em{order:-1}
 section>h2{font-size:min(10vw,6svh);margin:3px 0}
 section>em{font-size:min(5vw,3svh)}
 .box{width:min(82vw,clamp(163px,calc(65svh - 210px),39svh));margin:3svh auto 4svh}
 aside{margin:0;width:100%;padding:5px 0;position:relative;z-index:2}
 .legal{font-size:11px;max-width:38ch}
 section:has(#buy:not([hidden])) footer{margin:0}
 footer button{min-height:36px}
 .guide:not([hidden]){display:block}.guide svg{width:36px}
 .ritualLayout section>em{margin-bottom:8px}
}
@media(max-width:760px){
 .ritualLayout{gap:1px;padding:6px 3vw;min-height:calc(100svh - 60px)}
 .box{width:min(80vw,clamp(160px,calc(66svh - 202px),38svh));margin:1.5svh auto 3svh}
 .invite{display:none}
 .step{font-size:10px}
 aside p,.invite+p{margin:4px auto 0;font-size:14px}
 .legal{margin:1px auto;line-height:1.2}
 .ritualLayout section:has(#buy:not([hidden])) .actions button{min-height:34px}
}
h2{letter-spacing:-.012em}
 @media(max-width:760px){
 .ritualLayout section>em,.ritualLayout section>h2,.ritualLayout section>small{position:relative;z-index:2}
 .ritualLayout .box{width:min(78vw,clamp(150px,calc(64svh - 235px),36svh));margin:2.7svh auto 4svh}
 .ritualLayout:has(#buy:not([hidden])) .box{width:min(74vw,clamp(135px,calc(64svh - 290px),34svh))}
 .ritualLayout{padding:6px 3vw;min-height:calc(100svh - 60px)}
 .ritualLayout .legal{max-width:100%;text-wrap:balance}
 .ritualLayout aside,.ritualLayout #hint{position:relative;z-index:2}
 }
 </style>
<div class="ritualLayout"><div class=box><canvas width=1122 height=1722 role=img aria-label="Aura Black in the brushed gunmetal Signature Case"></canvas>
<button class=hit id=clasp aria-label="Open case"><span class=guide hidden><svg viewBox="0 0 68 86"><path d="M12 82Q6 82 8 73L19 42 7 48Q0 49 3 41L16 25 22 12 51 3Q69 18 61 37L53 51Q49 57 44 52Q39 60 34 55Q30 61 25 58L17 78Q16 82 12 82Z" stroke="#fff0d5" stroke-width="2.7" fill="#171512" stroke-linejoin="round"/></svg></span></button>
<button class=hit id=tray aria-label="Open Signal drawer" disabled></button></div>
<section><small><span class=signal>● ▬ ●</span>Aura Black · Chrono 01</small><h2>The Reveal.</h2><em>Some things deserve a moment.</em>
<aside aria-live=polite><div class=step></div><strong class=invite>Let’s unbox Aura together.</strong><p></p></aside><a id="buy" href="#makeYours" hidden>Make It Yours →</a><span id=hint hidden>Press the lower Signal to discover your Signal card.</span><div class=actions><button id=next disabled>Open the case</button><button id=close hidden>Close case</button></div><div class=pip><i></i><i></i><i></i></div><footer><button id=sound aria-pressed=true>Sound on</button><button id=replay disabled>↻ Replay</button></footer><div class=legal>Digital presentation only. Sound, lighting and atmospheric effects are exclusive to this experience.</div></section></div>
`
 
const $=q=>root.querySelector(q),ctx=$('canvas').getContext('2d'),front=new Image(),badge=new Image(),clasp=$('#clasp'),tray=$('#tray'),next=$('#next'),closeBtn=$('#close'),guide=$('.guide')
front.src='aura-assets/black-ritual.webp?v=236';
let cachedBlackGrain
function blackLidGrain(){
 return cachedBlackGrain ||= orangeLidGrain().replaceAll('#ffcb89','#aba9a6').replaceAll('#190a02','#08090a')
}

let cachedOrangeGrain
function orangeLidGrain(){
 if(cachedOrangeGrain)return cachedOrangeGrain
let seed=18667,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
let grain='<g fill="none" stroke-linecap="round">'
for(let [count,w,length,opacity] of [[1700,.52,78,.069],[3800,.23,35,.105],[6100,.13,14,.115],[370,.36,52,.14]]){
for(let [color,a] of [['#ffcb89',opacity*.65],['#190a02',opacity*1.35]]){
let d=''
for(let i=0;i<count;i++)d+='M'+(99-length+r()*(480+length)).toFixed(1)+' '+(226+r()*230).toFixed(2)+'h'+(1+length*r()).toFixed(1)
grain+='<path stroke="'+color+'" stroke-opacity="'+a+'" stroke-width="'+w+'" d="'+d+'"/>'
}}
grain+='</g>'
 return cachedOrangeGrain=grain
}

async function loadCase(){
 let markup=`<svg xmlns="http://www.w3.org/2000/svg" width="1352" height="1556" viewBox="0 0 676 778"><image href="aura-assets/final-signature-case.webp" width="2021" height="778"/><defs>
<linearGradient id="blackFinishSatin">
<stop stop-color="#0a0d10" stop-opacity=".36"/><stop offset=".23" stop-color="#97a1ab" stop-opacity=".13"/><stop offset=".54" stop-color="#41474f" stop-opacity=".12"/><stop offset=".85" stop-color="#899099" stop-opacity=".09"/><stop offset="1" stop-color="#030408" stop-opacity=".38"/>
</linearGradient>


</defs>
<path fill="url(#blackFinishSatin)" fill-rule="evenodd" d="M142 498H538L535 724H144Z M287 509H389Q401 509 401 522V565Q401 576 389 576H287Q275 576 275 565V521Q275 509 287 509Z"/>
<path fill="#536071" opacity=".075" d="M69 428L141 499 143 723 75 660Z M540 499L606 425 601 658 537 723Z"/>
<svg x="167" y="661" width="342" height="41" viewBox="222 1245 678 82" preserveAspectRatio="none" overflow="hidden"><image width="1122" height="1402" href="aura-assets/black-ritual.webp?v=236"/></svg><g class="lidTint"><defs><clipPath id="steelBadge45"><path clip-rule="evenodd" d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z"/></clipPath>
<filter id="steelBadge45blue" color-interpolation-filters="sRGB"><feColorMatrix values="1.24 0 0 0 .022 0 1.24 0 0 .022 0 0 1.26 0 .024 0 0 0 1 0"/></filter>
<linearGradient id="steelBadge45light" x2="0" y2="1"><stop stop-color="#070709" stop-opacity=".23"/><stop offset=".06" stop-color="#070709" stop-opacity=".1"/><stop offset=".38" stop-color="#e5e6e7" stop-opacity=".035"/><stop offset=".92" stop-color="#070709" stop-opacity=".12"/><stop offset="1" stop-color="#070709" stop-opacity=".22"/></linearGradient>
</defs><g clip-path="url(#steelBadge45)"><svg x="99" y="226" width="480" height="230" viewBox="148 581 382 134" preserveAspectRatio="none" overflow="hidden" filter="url(#steelBadge45blue)"><image href="aura-assets/final-signature-case.webp" width="2021" height="778"/></svg>
<image href="aura-assets/blue-lid-grain.webp" x="99" y="226" width="480" height="230" preserveAspectRatio="none" opacity="0.39"/>
${blackLidGrain()}<path fill="url(#steelBadge45light)" d="M99 226h480v230H99Z"/>
<path d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z" fill="none" stroke="#03060c" stroke-width="8" opacity=".23"/><path d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z" fill="none" stroke="#050812" stroke-width="3"/><path d="M102 390L162 453H516L575 391" stroke="#d3d6da" stroke-opacity=".29" stroke-width=".85" fill="none"/></g><g transform="translate(270 265) scale(.25)" stroke-linejoin="round"><defs>
<linearGradient id="rimBlue45" x1="0" y1=".15" x2=".93" y2=".67"><stop stop-color="#fffefa"/><stop offset=".27" stop-color="#a6a9ad"/><stop offset=".55" stop-color="#60636a"/><stop offset=".83" stop-color="#d7d8dc"/><stop offset="1" stop-color="#93979b"/></linearGradient>
<linearGradient id="rubyFace45" x1=".24" x2=".65" y2="1"><stop stop-color="#751012"/><stop offset=".45" stop-color="#b1191c"/><stop offset=".76" stop-color="#811012"/><stop offset="1" stop-color="#a61916"/></linearGradient>
<filter id="sealDrop45" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<path d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" fill="#020815" fill-opacity=".26" stroke="#040710" stroke-width="37" opacity=".78" transform="translate(0 7)" filter="url(#sealDrop45)"/>
<defs><linearGradient id="face45" x2="0.74" y2="0.85"><stop offset="0" stop-color="#403e3d"/><stop offset="0.1" stop-color="#625d5a"/><stop offset="0.2" stop-color="#938c88"/><stop offset="0.3" stop-color="#605c5b"/><stop offset="0.4" stop-color="#42403e"/><stop offset="0.5" stop-color="#373534"/><stop offset="0.6" stop-color="#514d4c"/><stop offset="0.7" stop-color="#817a78"/><stop offset="0.8" stop-color="#605c5b"/><stop offset="0.9" stop-color="#3b3937"/><stop offset="1" stop-color="#514d4c"/></linearGradient><linearGradient id="wall45" x2="1" y2="0.18"><stop offset="0" stop-color="#151414"/><stop offset="0.16666666666666666" stop-color="#494644"/><stop offset="0.3333333333333333" stop-color="#1b1918"/><stop offset="0.5" stop-color="#302e2d"/><stop offset="0.6666666666666666" stop-color="#121111"/><stop offset="0.8333333333333334" stop-color="#403d3b"/><stop offset="1" stop-color="#181715"/></linearGradient><linearGradient id="cut45" x2="0.85" y2="0.65"><stop offset="0" stop-color="#d3cfcb"/><stop offset="0.16666666666666666" stop-color="#736e69"/><stop offset="0.3333333333333333" stop-color="#b9b4ae"/><stop offset="0.5" stop-color="#44413e"/><stop offset="0.6666666666666666" stop-color="#918b86"/><stop offset="0.8333333333333334" stop-color="#302e2d"/><stop offset="1" stop-color="#c6c1bc"/></linearGradient><linearGradient id="glint45" x2="0.72" y2="0.91"><stop offset="0" stop-color="#817b77"/><stop offset="0.16666666666666666" stop-color="#eae6e1"/><stop offset="0.3333333333333333" stop-color="#918b87"/><stop offset="0.5" stop-color="#655f5d"/><stop offset="0.6666666666666666" stop-color="#e6dfd9"/><stop offset="0.8333333333333334" stop-color="#928a85"/><stop offset="1" stop-color="#676361"/></linearGradient></defs><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 9)" fill="none" stroke="#08090c" stroke-width="31"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 7)" fill="none" stroke="url(#wall45)" stroke-width="29"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 4)" fill="none" stroke="url(#wall45)" stroke-width="28"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#cut45)" stroke-width="27"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 1)" fill="none" stroke="#292726" stroke-width="24"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(-1 -1)" fill="none" stroke="url(#glint45)" stroke-width="22"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="19"/><path d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" fill-rule="evenodd" stroke="#030408" fill="#030408" transform="translate(1 7)" stroke-width="10" filter="url(#sealDrop45)"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 4)" fill="none" stroke="#100f0f" stroke-width="12"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 2)" fill="none" stroke="url(#wall45)" stroke-width="11"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(-0.5 -1)" fill="none" stroke="url(#glint45)" stroke-width="10"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="8"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="url(#rubyFace45)" stroke="url(#cut45)" stroke-width="1.6"/></g></g></svg>`
 const files=[...new Set(markup.match(/aura-assets\/[\w.-]+(?:\?v=236)?/g))]
 await Promise.all(files.map(async file=>{
  const response=await fetch(file)
  if(!response.ok)throw Error('Case asset unavailable')
  const blob=await response.blob()
  const data=await new Promise((resolve,reject)=>{
   const reader=new FileReader()
   reader.onload=()=>resolve(reader.result)
   reader.onerror=reject
   reader.readAsDataURL(blob)
  })
  markup=markup.replaceAll(file,data)
 }))
 const url=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml'}))
 try{badge.src=url;await badge.decode()}finally{URL.revokeObjectURL(url)}
}

let state=0,busy=false,timer,angle=0,slide=0
const surface=document.createElement('canvas');surface.width=2244;surface.height=3444
const mid=document.createElement('canvas');mid.width=1122;mid.height=1722
const mc=mid.getContext('2d')
ctx.canvas.style.aspectRatio='1122 / 1722'
function present(){
 const W=Math.round(ctx.canvas.getBoundingClientRect().width*devicePixelRatio*1.6)||1122
 if(ctx.canvas.width!==W){ctx.canvas.width=W;ctx.canvas.height=Math.round(W*1722/1122)}
 mc.drawImage(surface,0,0,1122,1722)
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high"
 ctx.drawImage(W<=1122?mid:surface,0,0,ctx.canvas.width,ctx.canvas.height)
}
new ResizeObserver(present).observe(ctx.canvas)
const C=surface.getContext('2d'), poly=(pts,fill,edge)=>{C.beginPath();pts.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.closePath();C.fillStyle=fill;C.fill();if(edge){C.strokeStyle=edge;C.lineWidth=1.6;C.stroke()}},grad=(x,y,X,Y,...cs)=>{let g=C.createLinearGradient(x,y,X,Y);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
let texture=document.createElement('canvas');texture.width=1122;texture.height=660;let t=texture.getContext('2d')
for(let i=0;i<19000;i++){t.fillStyle=i%2?'#ffffff0b':'#00000024';t.fillRect(Math.random()*1250-160,Math.random()*660,Math.random()*240,.75)}
const finish=C.createPattern(texture,'repeat')
function innerLid(){
 const rim=[[120,435],[84,118],[94,45],[201,-62],[921,-62],[1028,45],[1038,118],[1002,435]]
 C.save();trace(rim)

 C.drawImage(front,0,0,1122,138,0,-86,1122,154)
 C.drawImage(front,0,138,1122,136,0,68,1122,136)
 C.drawImage(front,0,274,1122,90,0,204,1122,160)
 C.drawImage(front,0,364,1122,1038,0,364,1122,1038)
 C.restore()
 C.lineCap='round'
 hairline(rim,'#101011',9)
 hairline(rim,grad(0,-65,0,435,'#777676','#545355','#373638','#353434'),4)
 hairline([[85,118],[203,8],[919,8],[1037,118]],'#777575',2.7)
 C.save();C.textAlign='center';C.font='34px Georgia';C.shadowColor='#180900';C.shadowBlur=3;C.shadowOffsetY=2
 C.fillStyle=grad(0,260,0,294,'#ffffff','#d1d2d5','#97989d');C.fillText('A  U  R  A',561,290)
 C.restore()
}
const shell=[[169,217],[507,217],[596,281],[608,417],[607,474],[539,546],[141,546],[68,474],[67,417],[79,281]]
function trace(points){C.beginPath();points.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.closePath();C.clip()}
function casePart(path){
 C.save();C.translate(561,930);C.scale(1.85,1.95);C.translate(-338,-546)
 trace(path);C.drawImage(badge,0,0,676,778);C.restore()
}
function hairline(points,colour,width=2){
 C.beginPath();points.forEach(([x,y],n)=>n?C.lineTo(x,y):C.moveTo(x,y))
 C.lineWidth=width;C.strokeStyle=colour;C.lineJoin='round';C.stroke()
}
const brushed=grad(60,0,1062,0,'#242325','#151416','#363432','#504d4a','#332f30','#1d1b1c','#242224','#161516')
function lid(a){
 const v=Math.cos(Math.PI*a/2)-.94*Math.sin(Math.PI*a/2)
 const edge=435+495*v, thickness=95.55*(1-.2*Math.sin(a*Math.PI/2))
 if(v<0){
  C.save();C.translate(0,435);C.scale(1,-v/.94);C.translate(0,-435)
  C.beginPath();C.rect(0,-100,1122,535);C.clip();innerLid();C.restore()
 }
 if(v<-.22)return
 const f=Math.max(0,-v/.22),k=Math.max(v,0),y=edge-thickness
 C.save()
 if(k>0){
  C.translate(0,y);C.scale(1,k);C.translate(0,-834.45)
  casePart([[169,217],[507,217],[596,281],[608,417],[539,499],[141,499],[67,417],[79,281]])
  const silver=grad(60,0,1060,0,'#9c9995','#ded9d2','#736e6a','#dfdbd7','#686564','#b2afaa')
  hairline([[60,679],[82,416],[248,290],[874,290],[1038,416],[1061,679]],silver,2.3)
 }
 C.restore()
 C.save()
 if(f)C.globalAlpha=1-f
 const top=[[60,y-156*k],[196.55,y],[932.85,y],[1061,y-156*k]]
 const bottom=[[62,edge-140*k],[196.55,edge],[932.85,edge],[1059,edge-140*k]]
 const contour=top.concat([...bottom].reverse())
 poly(contour,brushed)
 C.save();trace(contour);C.globalAlpha*=.58;C.fillStyle=finish;C.fillRect(55,y-160,1015,265);C.restore()
 for(const n of [0,2]){
  poly([top[n],top[n+1],bottom[n+1],bottom[n]],grad(top[n][0],0,top[n+1][0],0,'#1a191a','#323030','#222123'))
  C.save();trace([top[n],top[n+1],bottom[n+1],bottom[n]]);C.globalAlpha*=.42;C.translate(top[n][0],top[n][1]);C.rotate(n?-.72*k:.72*k);C.fillStyle=finish;C.fillRect(-200,-200,500,500);C.restore()
  hairline([top[n?2:1],bottom[n?2:1]],'#77716c',1.6)
 }
 hairline(top,grad(60,0,1061,0,'#716f6b','#e4dfd7','#827f7c','#c6c2bc','#7e7b76'),2.4)
 hairline(bottom,'#100d0e',5)
 hairline(bottom,'#941718',2.8)
 C.restore()
}

const dial=document.createElement('div')
dial.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1024\" height=\"1536\" viewBox=\"0 0 1024 1536\"><defs><linearGradient id=\"ruby\" x1=\".12\" x2=\".82\" y2=\"1\"><stop stop-color=\"#ff6969\"/><stop offset=\".23\" stop-color=\"#ff293c\"/><stop offset=\".61\" stop-color=\"#fc0a23\"/><stop offset=\"1\" stop-color=\"#ac0014\"/></linearGradient> <linearGradient id=\"steel\" x2=\".15\" y2=\"1\"><stop stop-color=\"#fafbff\"/><stop offset=\".23\" stop-color=\"#868d93\"/><stop offset=\".42\" stop-color=\"#fbfdff\"/><stop offset=\".58\" stop-color=\"#b0b3b7\"/><stop offset=\".9\" stop-color=\"#45494e\"/><stop offset=\"1\" stop-color=\"#d2d6da\"/></linearGradient> <linearGradient id=\"facet\" x2=\"0\" y2=\"1\"><stop stop-color=\"#555c62\"/><stop offset=\".13\" stop-color=\"#f6f7f9\"/><stop offset=\".48\" stop-color=\"#c1c7ca\"/><stop offset=\".5\" stop-color=\"#575c64\"/><stop offset=\".84\" stop-color=\"#979fa6\"/><stop offset=\"1\" stop-color=\"#30343b\"/></linearGradient> <linearGradient id=\"orange\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ae0410\"/><stop offset=\"0.25\" stop-color=\"#ff2735\"/><stop offset=\"0.5\" stop-color=\"#ff4751\"/><stop offset=\"0.75\" stop-color=\"#ff1420\"/><stop offset=\"1\" stop-color=\"#bd040e\"/></linearGradient> <radialGradient id=\"cap\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#fff\"/><stop offset=\".4\" stop-color=\"#c7cbd0\"/><stop offset=\".8\" stop-color=\"#777e85\"/><stop offset=\"1\" stop-color=\"#24272b\"/></radialGradient> <radialGradient id=\"amber\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffbb5c\"/><stop offset=\".4\" stop-color=\"#ff8409\"/><stop offset=\".8\" stop-color=\"#ed5500\"/><stop offset=\"1\" stop-color=\"#922e00\"/></radialGradient> <linearGradient id=\"ground\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel0\" x2=\".15\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".23\" stop-color=\"#eae8df\"/><stop offset=\".42\" stop-color=\"#b9b8b1\"/><stop offset=\".58\" stop-color=\"#686863\"/><stop offset=\".9\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"facet0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".13\" stop-color=\"#eae8df\"/><stop offset=\".48\" stop-color=\"#b9b8b1\"/><stop offset=\".5\" stop-color=\"#686863\"/><stop offset=\".84\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"orange0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffb066\"/><stop offset=\".15\" stop-color=\"#e97929\"/><stop offset=\".45\" stop-color=\"#c94c0c\"/><stop offset=\".51\" stop-color=\"#982c04\"/><stop offset=\".86\" stop-color=\"#d9530c\"/><stop offset=\"1\" stop-color=\"#722200\"/></linearGradient> <radialGradient id=\"cap0\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#eae8df\"/><stop offset=\".4\" stop-color=\"#b9b8b1\"/><stop offset=\".8\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></radialGradient> <radialGradient id=\"amber0\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffb066\"/><stop offset=\".4\" stop-color=\"#e97929\"/><stop offset=\".8\" stop-color=\"#c94c0c\"/><stop offset=\"1\" stop-color=\"#722200\"/></radialGradient> <linearGradient id=\"ground0\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift0\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel1\" x2=\".15\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".23\" stop-color=\"#9099a4\"/><stop offset=\".42\" stop-color=\"#515963\"/><stop offset=\".58\" stop-color=\"#232831\"/><stop offset=\".9\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"facet1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".13\" stop-color=\"#9099a4\"/><stop offset=\".48\" stop-color=\"#515963\"/><stop offset=\".5\" stop-color=\"#232831\"/><stop offset=\".84\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"orange1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".15\" stop-color=\"#f7ad77\"/><stop offset=\".45\" stop-color=\"#d37b47\"/><stop offset=\".51\" stop-color=\"#954421\"/><stop offset=\".86\" stop-color=\"#df8950\"/><stop offset=\"1\" stop-color=\"#79311b\"/></linearGradient> <radialGradient id=\"cap1\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#9099a4\"/><stop offset=\".4\" stop-color=\"#515963\"/><stop offset=\".8\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></radialGradient> <radialGradient id=\"amber1\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".4\" stop-color=\"#f7ad77\"/><stop offset=\".8\" stop-color=\"#d37b47\"/><stop offset=\"1\" stop-color=\"#79311b\"/></radialGradient> <linearGradient id=\"ground1\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift1\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel2\" x2=\".15\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".23\" stop-color=\"#53565a\"/><stop offset=\".42\" stop-color=\"#202327\"/><stop offset=\".58\" stop-color=\"#050608\"/><stop offset=\".9\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"facet2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".13\" stop-color=\"#53565a\"/><stop offset=\".48\" stop-color=\"#202327\"/><stop offset=\".5\" stop-color=\"#050608\"/><stop offset=\".84\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"orange2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ff9398\"/><stop offset=\".15\" stop-color=\"#ff3646\"/><stop offset=\".45\" stop-color=\"#ff1420\"/><stop offset=\".51\" stop-color=\"#f43b00\"/><stop offset=\".86\" stop-color=\"#ff6500\"/><stop offset=\"1\" stop-color=\"#90000a\"/></linearGradient> <radialGradient id=\"cap2\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#53565a\"/><stop offset=\".4\" stop-color=\"#202327\"/><stop offset=\".8\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></radialGradient> <radialGradient id=\"amber2\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ff9398\"/><stop offset=\".4\" stop-color=\"#ff3646\"/><stop offset=\".8\" stop-color=\"#ff1420\"/><stop offset=\"1\" stop-color=\"#90000a\"/></radialGradient> <linearGradient id=\"ground2\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift2\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs> <defs><linearGradient id=\"edge\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#08090a\"/><stop offset=\".10\" stop-color=\"#393b3c\"/><stop offset=\".18\" stop-color=\"#727470\"/><stop offset=\".24\" stop-color=\"#292b2d\"/><stop offset=\".49\" stop-color=\"#17191b\"/><stop offset=\".5\" stop-color=\"#070809\"/><stop offset=\".78\" stop-color=\"#101112\"/><stop offset=\".88\" stop-color=\"#474948\"/><stop offset=\"1\" stop-color=\"#070707\"/></linearGradient><linearGradient id=\"cream\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b49f80\"/><stop offset=\".16\" stop-color=\"#f6e8ce\"/><stop offset=\".49\" stop-color=\"#efdfc3\"/><stop offset=\".52\" stop-color=\"#e9d8ba\"/><stop offset=\".87\" stop-color=\"#ebdabe\"/><stop offset=\"1\" stop-color=\"#b39b78\"/></linearGradient><linearGradient id=\"pearl\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8d9296\"/><stop offset=\".32\" stop-color=\"#ffffff\"/><stop offset=\".66\" stop-color=\"#f3f4f4\"/><stop offset=\"1\" stop-color=\"#95999a\"/></linearGradient> <filter id=\"shade\" x=\"-40%\" y=\"-110%\" width=\"180%\" height=\"340%\"><feDropShadow dx=\"1\" dy=\"2.4\" stdDeviation=\"1.65\" flood-opacity=\".78\"/></filter> <g id=\"base\"><image width=\"1024\" height=\"1536\" preserveAspectRatio=\"none\" href=\"aura-assets/final-1.webp\"/> <g transform=\"translate(662.7 824.5) rotate(42)\"><rect x=\"-24\" y=\"-20\" width=\"48\" height=\"40\" fill=\"url(#ground)\"/><text data-day=\"\" y=\"10\" fill=\"#fffaf2\" font-family=\"Arial\" font-size=\"28\" text-anchor=\"middle\">21</text></g></g> <filter id=\"s2\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s4\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s5\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s0\" filterUnits=\"userSpaceOnUse\" x=\"-265\" y=\"-265\" width=\"530\" height=\"530\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.8599999999999999\"/><feOffset dx=\"3.12\" dy=\"6\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s1\" filterUnits=\"userSpaceOnUse\" x=\"-340\" y=\"-340\" width=\"680\" height=\"680\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2.79\"/><feOffset dx=\"4.68\" dy=\"9\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s3\" filterUnits=\"userSpaceOnUse\" x=\"-366\" y=\"-366\" width=\"732\" height=\"732\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"3.7199999999999998\"/><feOffset dx=\"6.24\" dy=\"12\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter> <linearGradient id=\"rim\" x2=\".2\" y2=\"1\"><stop stop-color=\"#ccc8ba\"/><stop offset=\".23\" stop-color=\"#545350\"/><stop offset=\".52\" stop-color=\"#171818\"/><stop offset=\".85\" stop-color=\"#060607\"/><stop offset=\"1\" stop-color=\"#746f65\"/></linearGradient> <linearGradient id=\"lume\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b5b4b2\"/><stop offset=\".2\" stop-color=\"#ecebe7\"/><stop offset=\".8\" stop-color=\"#dedddb\"/><stop offset=\"1\" stop-color=\"#faf9f7\"/></linearGradient> <g id=\"marker\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171617\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#steel)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"#a8a8a6\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"#5d6064\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#facet)\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#413e3c\" stroke=\"#d1ccc3\" stroke-width=\".6\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#lume)\"/> <path d=\"M-34 -13.7H34M-34 -13V13\" stroke=\"#fff\" opacity=\".77\" stroke-width=\".65\" fill=\"none\"/></g><linearGradient id=\"cut\" x2=\"0.94\" y2=\"0.14\"><stop offset=\"0\" stop-color=\"#343336\"/><stop offset=\"0.1\" stop-color=\"#878584\"/><stop offset=\"0.2\" stop-color=\"#dedbd5\"/><stop offset=\"0.3\" stop-color=\"#fffffd\"/><stop offset=\"0.4\" stop-color=\"#b0aead\"/><stop offset=\"0.5\" stop-color=\"#606164\"/><stop offset=\"0.6\" stop-color=\"#333438\"/><stop offset=\"0.7\" stop-color=\"#777879\"/><stop offset=\"0.8\" stop-color=\"#edebe7\"/><stop offset=\"0.9\" stop-color=\"#bfbebb\"/><stop offset=\"1\" stop-color=\"#525253\"/></linearGradient><linearGradient id=\"wall\" x2=\"1\" y2=\"0.08\"><stop offset=\"0\" stop-color=\"#141619\"/><stop offset=\"0.14285714285714285\" stop-color=\"#48484a\"/><stop offset=\"0.2857142857142857\" stop-color=\"#969698\"/><stop offset=\"0.42857142857142855\" stop-color=\"#515254\"/><stop offset=\"0.5714285714285714\" stop-color=\"#252629\"/><stop offset=\"0.7142857142857143\" stop-color=\"#111215\"/><stop offset=\"0.8571428571428571\" stop-color=\"#454549\"/><stop offset=\"1\" stop-color=\"#858587\"/></linearGradient><linearGradient id=\"tip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fafafa\"/><stop offset=\"0.25\" stop-color=\"#98989a\"/><stop offset=\"0.5\" stop-color=\"#48484b\"/><stop offset=\"0.75\" stop-color=\"#1b1c1f\"/><stop offset=\"1\" stop-color=\"#737375\"/></linearGradient><linearGradient id=\"orangeCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9c3506\"/><stop offset=\"0.16666666666666666\" stop-color=\"#f17b12\"/><stop offset=\"0.3333333333333333\" stop-color=\"#ffad4a\"/><stop offset=\"0.5\" stop-color=\"#ff8206\"/><stop offset=\"0.6666666666666666\" stop-color=\"#ff7503\"/><stop offset=\"0.8333333333333334\" stop-color=\"#eb5901\"/><stop offset=\"1\" stop-color=\"#8b2b04\"/></linearGradient><linearGradient id=\"whiteCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#999b9e\"/><stop offset=\"0.2\" stop-color=\"#f1efec\"/><stop offset=\"0.4\" stop-color=\"#ffffff\"/><stop offset=\"0.6\" stop-color=\"#fcfbf8\"/><stop offset=\"0.8\" stop-color=\"#e0dfdd\"/><stop offset=\"1\" stop-color=\"#b1b2b4\"/></linearGradient><linearGradient id=\"recess\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#686666\"/><stop offset=\"0.16666666666666666\" stop-color=\"#c5c4c1\"/><stop offset=\"0.3333333333333333\" stop-color=\"#e1dfdb\"/><stop offset=\"0.5\" stop-color=\"#efede9\"/><stop offset=\"0.6666666666666666\" stop-color=\"#e9e9e6\"/><stop offset=\"0.8333333333333334\" stop-color=\"#dfdfdd\"/><stop offset=\"1\" stop-color=\"#d7d7d6\"/></linearGradient><linearGradient id=\"lathe\" x2=\"0.83\" y2=\"0.39\"><stop offset=\"0\" stop-color=\"#222429\"/><stop offset=\"0.125\" stop-color=\"#636569\"/><stop offset=\"0.25\" stop-color=\"#e9e6dd\"/><stop offset=\"0.375\" stop-color=\"#fffdf8\"/><stop offset=\"0.5\" stop-color=\"#9a9895\"/><stop offset=\"0.625\" stop-color=\"#414144\"/><stop offset=\"0.75\" stop-color=\"#17181a\"/><stop offset=\"0.875\" stop-color=\"#959594\"/><stop offset=\"1\" stop-color=\"#faf8f3\"/></linearGradient><g id=\"newmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#cut)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#tip)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#lathe)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#wall)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#fff\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#cut)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#242427\" stroke=\"url(#lathe)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><linearGradient id=\"grain\" x2=\"0.95\" y2=\"0.17\"><stop offset=\"0\" stop-color=\"#626160\"/><stop offset=\"0.125\" stop-color=\"#9d9c99\"/><stop offset=\"0.25\" stop-color=\"#b6b4af\"/><stop offset=\"0.375\" stop-color=\"#d0ceca\"/><stop offset=\"0.5\" stop-color=\"#a3a19e\"/><stop offset=\"0.625\" stop-color=\"#81817f\"/><stop offset=\"0.75\" stop-color=\"#747475\"/><stop offset=\"0.875\" stop-color=\"#939394\"/><stop offset=\"1\" stop-color=\"#babab8\"/></linearGradient><linearGradient id=\"turned\" x2=\"0.56\" y2=\"0.67\"><stop offset=\"0\" stop-color=\"#565759\"/><stop offset=\"0.14285714285714285\" stop-color=\"#9c9b99\"/><stop offset=\"0.2857142857142857\" stop-color=\"#c2c2bf\"/><stop offset=\"0.42857142857142855\" stop-color=\"#b5b5b3\"/><stop offset=\"0.5714285714285714\" stop-color=\"#858481\"/><stop offset=\"0.7142857142857143\" stop-color=\"#535354\"/><stop offset=\"0.8571428571428571\" stop-color=\"#737373\"/><stop offset=\"1\" stop-color=\"#a09f9c\"/></linearGradient><linearGradient id=\"low\" x2=\"1\" y2=\"0.21\"><stop offset=\"0\" stop-color=\"#292a2c\"/><stop offset=\"0.2\" stop-color=\"#595959\"/><stop offset=\"0.4\" stop-color=\"#7d7c7a\"/><stop offset=\"0.6\" stop-color=\"#535353\"/><stop offset=\"0.8\" stop-color=\"#303031\"/><stop offset=\"1\" stop-color=\"#474749\"/></linearGradient><linearGradient id=\"side\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bdbcba\"/><stop offset=\"0.3333333333333333\" stop-color=\"#888783\"/><stop offset=\"0.6666666666666666\" stop-color=\"#4c4b49\"/><stop offset=\"1\" stop-color=\"#666668\"/></linearGradient><linearGradient id=\"fire\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7b050d\"/><stop offset=\"0.25\" stop-color=\"#e2101c\"/><stop offset=\"0.5\" stop-color=\"#ff3541\"/><stop offset=\"0.75\" stop-color=\"#ff1420\"/><stop offset=\"1\" stop-color=\"#c30612\"/></linearGradient><linearGradient id=\"ivory\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a2a19f\"/><stop offset=\"0.25\" stop-color=\"#e4e2de\"/><stop offset=\"0.5\" stop-color=\"#f8f7f3\"/><stop offset=\"0.75\" stop-color=\"#ecebe8\"/><stop offset=\"1\" stop-color=\"#c4c4c1\"/></linearGradient><linearGradient id=\"hub\" x2=\"0.25\" y2=\"1\"><stop offset=\"0\" stop-color=\"#101114\"/><stop offset=\"0.3333333333333333\" stop-color=\"#222326\"/><stop offset=\"0.6666666666666666\" stop-color=\"#343436\"/><stop offset=\"1\" stop-color=\"#161618\"/></linearGradient><linearGradient id=\"collar\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#0e0e0f\"/><stop offset=\"0.14285714285714285\" stop-color=\"#4c4a49\"/><stop offset=\"0.2857142857142857\" stop-color=\"#9a9998\"/><stop offset=\"0.42857142857142855\" stop-color=\"#555456\"/><stop offset=\"0.5714285714285714\" stop-color=\"#28272a\"/><stop offset=\"0.7142857142857143\" stop-color=\"#39393b\"/><stop offset=\"0.8571428571428571\" stop-color=\"#101011\"/><stop offset=\"1\" stop-color=\"#050506\"/></linearGradient><linearGradient id=\"lip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#60020a\"/><stop offset=\"0.16666666666666666\" stop-color=\"#bf0810\"/><stop offset=\"0.3333333333333333\" stop-color=\"#f81a25\"/><stop offset=\"0.5\" stop-color=\"#ff4450\"/><stop offset=\"0.6666666666666666\" stop-color=\"#ff1420\"/><stop offset=\"0.8333333333333334\" stop-color=\"#da0710\"/><stop offset=\"1\" stop-color=\"#93000c\"/></linearGradient><linearGradient id=\"ridge\" x2=\"0.02\" y2=\"1\"><stop offset=\"0\" stop-color=\"#141416\"/><stop offset=\"0.2\" stop-color=\"#3d3d40\"/><stop offset=\"0.4\" stop-color=\"#939395\"/><stop offset=\"0.6\" stop-color=\"#535354\"/><stop offset=\"0.8\" stop-color=\"#27272a\"/><stop offset=\"1\" stop-color=\"#101013\"/></linearGradient><clipPath id=\"zones\"><circle cx=\"502\" cy=\"540\" r=\"86\"/><circle cx=\"346\" cy=\"680\" r=\"86\"/><circle cx=\"503\" cy=\"823\" r=\"86\"/></clipPath><filter id=\"warm\" color-interpolation-filters=\"sRGB\"><feComponentTransfer><feFuncR type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".012\"/><feFuncG type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".009\"/><feFuncB type=\"gamma\" amplitude=\"1\" exponent=\".81\" offset=\".004\"/></feComponentTransfer></filter><clipPath id=\"sil\"><path d=\"M0 0H1024V584H942V592H925V781H942V790H1024V1536H0Z\"/></clipPath><g id=\"satmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#grain)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#side)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#turned)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#low)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#c8c6c3\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#grain)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#635f5a\" stroke=\"url(#turned)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><clipPath id=\"curve\"><path d=\"M0 0H1024V584H942Q942 592 925 596V778Q942 780 942 790H1024V1536H0Z\"/></clipPath><filter id=\"blend\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\" color-interpolation-filters=\"sRGB\"><feGaussianBlur stdDeviation=\".48\"/><feColorMatrix values=\".96 0 0 0 .012 0 .933 0 0 .008 0 0 .903 0 .005 0 0 0 1 0\"/></filter></defs><defs><linearGradient id=\"point\" x2=\"0.15\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c50610\"/><stop offset=\"0.3333333333333333\" stop-color=\"#ff3540\"/><stop offset=\"0.6666666666666666\" stop-color=\"#ff1825\"/><stop offset=\"1\" stop-color=\"#c10711\"/></linearGradient></defs><g clip-path=\"url(#curve)\"><use href=\"#base\"/></g><g transform=\"scale(.7518355 .752941) translate(1160 692)\"><path d=\"M69 104Q69 97 79 98Q95 99 95 130V311Q95 343 79 343Q69 344 69 337Z\" fill=\"#060606\"/><path d=\"M70 102L78 99V341L70 338Z\" fill=\"url(#collar)\"/><path d=\"M78 100L83 101Q94 110 94 131V311Q94 329 83 340L78 341Z\" fill=\"url(#lip)\"/><path d=\"M79 102V339\" stroke=\"#ff9393\" opacity=\".5\" stroke-width=\"1.2\"/><path d=\"M83 102Q92 111 92 131V311Q92 330 83 339\" stroke=\"#4c0408\" opacity=\".45\" stroke-width=\"1.4\" fill=\"none\"/></g><g transform=\"scale(.7518355 .752941)\"><use href=\"#satmark\" transform=\"translate(963 1064) rotate(30) scale(1.024 1.09)\"/><g filter=\"url(#blend)\"><use href=\"#satmark\" transform=\"translate(842 1187) rotate(57) scale(1.17 1.02)\"/></g></g><g transform=\"translate(346 680)\" filter=\"url(#s2)\"><g data-i=\"2\" transform=\"rotate(219342)\"><g transform=\"scale(0.425)\"><g><g transform=\"scale(2.3529411764705883)\"><path d=\"M0 -3.4L62 -2.4L70 0L62 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L62 1.55L70 0L62 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L62 -1.8L69 0L62 1.6L0 2.3Z\" fill=\"url(#ivory)\"/> <path d=\"M8 -2.55L62 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#ivory)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(502 540)\" filter=\"url(#s4)\"><g data-i=\"4\" transform=\"rotate(1620.4)\"><g transform=\"scale(0.44)\"><g><g transform=\"scale(2.272727272727273)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 823)\" filter=\"url(#s5)\"><g data-i=\"5\" transform=\"rotate(-18.733333333333334)\"><g transform=\"scale(0.5)\"><g><g transform=\"scale(2)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s0)\"><g data-i=\"0\" transform=\"rotate(214.76666666666665)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-35 -6H41V6H-35Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -12.76L193 -14.74L199 -22L247 0L199 22L193 14.74L33 12.76L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -7.7L195 -9.8L199 -13L232 0L199 13L195 9.8L22 7.7Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"19\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"16.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s1)\"><g data-i=\"1\" transform=\"rotate(3567.2)\"><g transform=\"scale(0.79)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-36 -6H41V6H-36Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -9.28L292 -10.72L298 -16L342 0L298 16L292 10.72L33 9.28L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -5.65L294 -7.25L298 -9L328 0L298 9L294 7.25L22 5.65Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"18\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"15.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s3)\"><g data-i=\"3\" transform=\"rotate(51222)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 0.732564)\"><path d=\"M-39 -3.2H347V3.2H-39Z\" fill=\"url(#orange)\" stroke=\"#ff1420\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M334 0L328 -13.55L366.55 0L328 13.55Z\" fill=\"url(#point)\"/></g><path d=\"M-40 0H-78.7\" stroke=\"#918a82\" stroke-width=\"1.45\"/><rect x=\"-46.5\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-45.419999999999995\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-44.519999999999996\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-42.599999999999994 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-71.05\" y=\"-6.5\" width=\"23.4\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-69.97\" y=\"-5.42\" width=\"21.24\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-69.07\" y=\"-4.52\" width=\"19.44\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-67.14999999999999 -1.8 q.8 -1.45 2.65 -1.45 h10.5\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-85.2\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-84.12\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-83.22\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-81.3 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#16191c\" stroke=\"#700913\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"13\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"8.969999999999999\" fill=\"url(#amber2)\" stroke=\"#700913\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"4.68\" fill=\"#08090a\" stroke=\"#ff1420\" stroke-width=\"1\"/></g></g></g></g><defs><filter id=\"soft\"><feGaussianBlur stdDeviation=\"2\"/></filter><g id=\"oct\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(1 5)\" fill=\"#130903\" filter=\"url(#soft)\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(0 2)\" fill=\"#191718\" stroke=\"#0a0908\" stroke-width=\"2\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" fill=\"url(#steel2)\" stroke=\"#272321\"/><path d=\"M-11 -24H11L9 -20H-9L-20 -9L-24 -11Z\" fill=\"#faf6ea\" opacity=\".74\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.81)\" fill=\"url(#grain)\" stroke=\"#45413e\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.65)\" fill=\"url(#cream)\" stroke=\"#473c31\" stroke-width=\"2.5\"/></g></defs><g transform=\"scale(.7518355 .752941) translate(240 470)\"><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(424 17) rotate(0)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(627 70) rotate(30)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(775 218) rotate(60)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(828 424) rotate(90)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(777 627) rotate(120)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(632 779) rotate(150)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(429 835) rotate(180)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(223 781) rotate(210)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(75 631) rotate(240)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(19 425) rotate(270)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(74 221) rotate(300)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(222 73) rotate(330)\"/><g transform=\"translate(427 15.00487213609955)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(626.7545566906374 70.2995652387734)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(771.4632787930768 220.63554127679745)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(825.9996882791806 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(772.9372869470469 622.8313060614771)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(637.3989773527951 771.5096449804352)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(429 836.9805584714786)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(218.7703495855906 778.7001292326356)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(74.27946203841121 628.0342051405978)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(18.000307125422978 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(72.80983383965112 219.5240624248894)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(223.50096137223596 69.5798721172307)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g></g></svg>"
dial.style.cssText='position:absolute;pointer-events:none;left:28.4314%;top:29.1726%;width:43.58%;height:40.81%;clip-path:ellipse(29.2% 19.46% at 49.12% 43.88%);display:none'
const svg=dial.firstElementChild
svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.setAttribute('preserveAspectRatio','none')
$('.box').append(dial)
const displays=[svg].map(s=>({day:s.querySelector('[data-day]'),hands:Array.from({length:6},(_,i)=>s.querySelector('[data-i="'+i+'"]'))}))
let phase=0,playing=false
function tickDial(t){
 const now=new Date(),sec=now.getSeconds()+now.getMilliseconds()/1000,min=now.getMinutes()+sec/60
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const blend=(start,end,x)=>start+((end-start+540)%360-180)*x
 const fast=reduce.matches
 const main=fast?1:ease((t-1.92)/1.36)

 const angles=[blend(305,(now.getHours()%12)*30+min/2,main),blend(54,min*6,main),now.getSeconds()*6,0,0,0]
 for(const {day,hands} of displays){
 if(day.textContent!==String(now.getDate()))day.textContent=now.getDate()
 hands.forEach((h,i)=>{const r='rotate('+(angles[i]-90)+')';if(h.getAttribute('transform')!==r)h.setAttribute('transform',r)})
 }
}
let quartzFrame=0,previousSecond=-1
function quartzTick(){
 const second=new Date().getSeconds()
 if(second!==previousSecond){
  previousSecond=second
  const hand=displays[0].hands[2],value='rotate('+(second*6-90)+')'
  if(hand.getAttribute('transform')!==value)hand.setAttribute('transform',value)
 }
 quartzFrame=requestAnimationFrame(quartzTick)
}
function visibility(a){
 const show=a>.46
 dial.style.display=show?'block':'none'

 if(show)tickDial(phase)
 if(show&&!quartzFrame)quartzTick()
 if(!show&&quartzFrame){cancelAnimationFrame(quartzFrame);quartzFrame=0}
}
setInterval(()=>{if(!playing&&angle===1&&!document.hidden&&this.getClientRects().length)tickDial(4)},100)

function draw(a,d){visibility(a);
C.fillStyle='#080808';C.setTransform(2,0,0,2,0,224);C.imageSmoothingQuality="high";C.fillRect(0,-112,1122,1722)
C.save();const zoom=1

C.save()
C.shadowColor='#000';C.shadowBlur=40;C.shadowOffsetY=18
poly([[64,802],[1058,802],[1048,1146],[923,1276],[201,1276],[73,1146]],'#0b0a0a')
C.restore()
casePart([[68,473],[141,545],[539,545],[607,473],[601,658],[536,726],[143,726],[75,659]])
if(a>0){
 const border=[[64,790],[114,518],[164,480],[164,435],[958,435],[958,480],[1008,518],[1058,790]]
 C.save();trace([...border,[933,929],[195,929]])
 C.drawImage(front,0,435,1122,495,0,435,1122,495)
 C.fillStyle='rgba(0,0,0,'+Math.max(0,.86-1.32*a)+')';C.fillRect(0,431,1122,501)
 C.restore()
 for(const side of [border.slice(0,3),border.slice(5)]){
 hairline(side,'#161617',9);hairline(side,'#4f4e50',4.2)
 }
}
lid(a)
hairline([[62,790],[196.55,930],[932.85,930],[1059,790]],'#160c0e',6)
hairline([[62,790],[196.55,930],[932.85,930],[1059,790]],'#941718',3)
hairline([[62,791],[74.5,1149],[200,1281],[927,1281],[1048,1149],[1059,791]],'#454343',3.5)
hairline([[197,933],[200,1280]],'#585552',3.1)
hairline([[933,933],[927,1280]],'#484546',3.1)
casePart([[277,511],[398,511],[400,570],[394,575],[282,575],[276,570]])
if(d>0){
const y=1154+238*d,w=45*d,L=245-w,R=877+w
C.fillStyle='#080607';C.fillRect(245,1154,632,80)
C.save();C.shadowColor='#000';C.shadowBlur=18+24*d;C.shadowOffsetY=16+20*d
poly([[245,1154],[877,1154],[R,y+76],[L,y+76]],'#09090a');C.restore()
C.save();C.beginPath();C.rect(185,1154,752,335);C.clip()
const bed=[[245,1154],[877,1154],[R,y],[L,y]]
poly(bed,grad(0,1154,0,y+1,'#070708','#151416','#252324','#151416'))
C.save();trace(bed)
const card=[[286,y-214],[836,y-214],[R-31,y-17],[L+31,y-17]]
C.beginPath()
card.forEach(([x,t],i)=>{let q=card[(i+1)%4];if(!i)C.moveTo(x+10,t);C.arcTo(q[0],q[1],...card[(i+2)%4],7)})
C.closePath();C.fillStyle=grad(0,y-214,0,y,'#100f11','#232122','#141314');C.fill()
C.lineWidth=4.3;C.strokeStyle='#a22c26';C.stroke()
C.textAlign='center';C.fillStyle='#f3e5d2';C.font='30px Georgia';C.fillText('T H E   S I G N A L',561,y-110);C.font='italic 25px Georgia';C.fillText('Some things don’t need to be said.',561,y-57)
C.fillStyle='#e52b27';C.beginPath();C.arc(526,y-166,5,0,7);C.moveTo(601,y-166);C.arc(596,y-166,5,0,7);C.fill();C.fillRect(544,y-170,34,8)
C.fillStyle=grad(0,1154,0,1182,'#000b','#0000');C.fillRect(240,1154,643,28);C.restore()
const edgeMetal=grad(L,0,R,0,'#645f5a','#a29c96','#484543','#78736e','#484444')
hairline([[L,y],[245,1154],[877,1154],[R,y]],edgeMetal,4.6)
C.drawImage(front,222,1245,678,82,L,y,R-L,80)
hairline([[L,y+78],[L,y],[R,y],[R,y+78]],edgeMetal,4)
hairline([[L,y+78],[R,y+78]],'#555252',3.8)
C.restore()
}
C.restore()
present();clasp.style.top=(925*zoom)/14.02+'%';tray.style.top=((1194+238*d)*zoom)/14.02+'%'
}
const copy=[['01 / The Signature Case','Press the Signal to begin.','Open the case'],['02 / Aura Black','Press the lower Signal to discover the message.','Open the drawer'],['03 / The Signal','Some things don’t need to be said.','Close the drawer']]
const memoryKey='ravero.black.revealed'
let opened=false
try{opened=sessionStorage.getItem(memoryKey)==='yes'}catch{}
function update(){
if(state && !opened){
 opened=true
 try{sessionStorage.setItem(memoryKey,'yes')}catch{}
}
$('#replay').disabled=false
$('#buy').hidden=!state
$('.invite').hidden=opened
$('#hint').hidden=state!==1
let [stage,line,label]=copy[state]
if(state===1)line='Your Aura awaits.'
if(!state && opened){line='Tap the Signal to open the case.';label='Open again'}
$('.step').textContent=stage;$('p').textContent=line;next.textContent=label;closeBtn.hidden=!state
clasp.setAttribute('aria-label',state?'Close case':'Open case');tray.setAttribute('aria-label',state===2?'Close Signal drawer':'Open Signal drawer')
tray.disabled=!state;next.disabled=clasp.disabled=closeBtn.disabled=false
root.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',i<=state))
guide.hidden=true;if(!state){clasp.append(guide);timer=setTimeout(()=>guide.hidden=false,250)}
}
function animate(from,to,ms,fn){return new Promise(resolve=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches){fn(to);resolve();return}
let start=performance.now()
function tick(now){let x=Math.min(1,Math.max(0,(now-start)/ms));fn(from+(to-from)*x*x*(3-2*x));if(x<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)
})}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sound=new Audio('aura-assets/pair-open.wav')
function cue(id){
 sound.pause()
 sound.src='aura-assets/pair-'+id+'.wav'
 sound.play().catch(e=>{if(e.name!=='AbortError')$('#sound').textContent='Audio unavailable'})
}
sound.preload='auto'
this.stopAudio=()=>sound.pause()
$('#sound').onclick=()=>{
 sound.muted=!sound.muted
 $('#sound').textContent=sound.muted?'Sound off':'Sound on'
 $('#sound').setAttribute('aria-pressed',String(!sound.muted))
}
$('#replay').onclick=()=>{if(!busy){angle=slide=state=0;go(1)}}
let seed=249
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const motes=Array.from({length:90},()=>[rnd(),rnd(),rnd(),rnd(),rnd()])
const vapor=document.createElement('canvas');vapor.width=480;vapor.height=320
let z=vapor.getContext('2d')
for(let i=0;i<170;i++){
let u=rnd(),x=73+330*u,y=165+43*Math.sin(u*6)+(rnd()-.5)*67,r=20+rnd()*56
let g=z.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#f2f6ff26');g.addColorStop(.52,'#f4f8ff09');g.addColorStop(1,'#ffffff00');z.fillStyle=g;z.fillRect(x-r,y-r,2*r,2*r)
}
function effects(t){
if(t<=.45||t>=3.5)return
let u=(t-.45)/3.05,env=Math.sin(Math.PI*u)**1.3
C.save();C.globalCompositeOperation='screen'
{
let light=C.createRadialGradient(561,646,30,561,646,480)
light.addColorStop(0,'#ff444418');light.addColorStop(.52,'#b51424a8');light.addColorStop(1,'#b8132300');C.globalAlpha=env*.46;C.fillStyle=light;C.fillRect(40,125,1040,1040)
}
for(let j=0;j<6;j++){
C.save();C.globalAlpha=env*.19
C.translate(550+Math.sin(j*3.6+u*3)*260,815-u*(560+44*j)-j*25)
C.rotate(.36*Math.sin(j*5+u*5));C.scale((.7+u*.85)*(j%2?1:-1),.56+u*.56)
C.drawImage(vapor,-240,-160);C.restore()
}
for(let [a,b,c,d,e] of motes.slice(0,34)){
let v=(u-b*.32)/.68;if(v<=0||v>=1)continue
let x=560+(a-.5)*(500+v*415)+42*Math.sin(e*8+v*4),y=839-165*d-v*(390+c*410),r=1.1+3*d
C.globalAlpha=Math.sin(Math.PI*v)*(.68+.32*Math.cos(16*v+e*13))
let h=C.createRadialGradient(x,y,0,x,y,r*6);h.addColorStop(0,'#fffad9');h.addColorStop(.16,'#ff9e98');h.addColorStop(.4,'#ed39453d');h.addColorStop(1,'#ed394500');C.fillStyle=h;C.fillRect(x-r*6,y-r*6,12*r,12*r)
if(e>.84){C.fillStyle='#fff4cc';poly([[x,y-5*r],[x+.43*r,y-.4*r],[x+3*r,y],[x+.43*r,y+.4*r],[x,y+5*r],[x-.43*r,y+.4*r],[x-3*r,y],[x-.43*r,y-.4*r]],'#fff5db')}
}
C.restore()
}
function reveal(){$('#hint').hidden=true;$('.invite').hidden=true;playing=true;phase=0;
$(".step").textContent="02 / Aura Black";$("p").textContent='The Aura.';next.textContent="Opening…";next.disabled=true
cue('open')
return animate(0,1,3500,e=>{let t=(.5-Math.asin(1-2*e)/Math.PI)*3.5
phase=t;if(t>1.1)$("p").textContent="Your time begins now.";let k=Math.min(1,Math.max(0,(t-.15)/1.84));angle=k*k*(3-2*k);draw(angle,0);if(!reduce.matches)effects(t);present()})
}

$('#buy').onclick=e=>{
 e.preventDefault()
 const dest=document.getElementById('makeYours')
 dest.focus({preventScroll:true})
 dest.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
async function go(target){
if(busy||state===target)return
busy=true;$('#replay').disabled=true;if(!target)cue(slide?'both':'lock');else if(target===2)cue('slide');else if(slide)cue('return');clearTimeout(timer);guide.hidden=true
if(slide&&target<2)await animate(1,0,850,x=>draw(angle,slide=x))
if(target!==0&&!angle)await reveal()
if(target===2)await animate(0,1,1150,x=>draw(1,slide=x+.052*Math.sin(Math.PI*Math.min(1,x/.16))*(1-x)))
if(!target)await animate(1,0,1500,x=>draw(angle=x,0))
playing=false;state=target;busy=false;update()
}
clasp.disabled=true
Promise.all([front.decode(),loadCase()]).then(()=>{draw(0,0);update();clasp.onclick=()=>go(state?0:1);next.onclick=()=>go(state===2?1:state+1);tray.onclick=()=>go(state===2?1:2);closeBtn.onclick=()=>go(0);root.addEventListener('keydown',e=>{if(e.key==='Escape')go(0)})})

 }
})
;
customElements.define('aura-ritual',class extends HTMLElement {
 connectedCallback(){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    observer.disconnect()
    if(!this.shadowRoot)this.mount()
   }
  },{rootMargin:'900px'})
  observer.observe(this)
 }
 disconnectedCallback(){this.stopAudio?.()}
 mount(){
 new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))this.stopAudio?.()}).observe(this)
 const root=this.attachShadow({mode:'open'})
 root.innerHTML=`<style>
*{box-sizing:border-box}:host{margin:0;background:#090909;color:#faf6ee;font:16px Arial,sans-serif}.ritualLayout{display:flex;align-items:center;justify-content:center;gap:6vw;min-height:calc(100svh - 78px);padding:28px 5vw}.box{position:relative;width:min(49vw,65svh);aspect-ratio:1122/1402;isolation:isolate}canvas{position:absolute;top:-7.989%;left:0;width:100%;mask-image:linear-gradient(transparent,#000 2% 96%,transparent),linear-gradient(90deg,transparent,#000 5% 95%,transparent);mask-composite:intersect}section{width:min(39vw,490px)}small,.step{font-size:12px;letter-spacing:.22em;font-weight:600;text-transform:uppercase;color:#c3bcb4}.signal{color:#ff362e;margin-right:14px;letter-spacing:.06em}h2{font:normal clamp(54px,6.5vw,109px)/1 Georgia;letter-spacing:-.065em;margin:22px 0}em{font:italic clamp(21px,2vw,32px)/1.2 Georgia;color:#cec6bb}aside{margin-top:58px;border-top:1px solid #37332f;padding-top:24px}.step{color:#ff914e}p{line-height:1.5;color:#e1ded9;margin:15px 0 24px}button{font:inherit;color:inherit;cursor:pointer;background:none;border:none;min-height:44px}button:focus-visible{outline:2px solid #ff8940;outline-offset:4px}button:disabled{cursor:default}.hit{position:absolute;left:50%;width:22%;min-width:55px;height:8%;transform:translate(-50%,-50%);border-radius:20px;touch-action:manipulation}#clasp{top:67%}#tray{top:91.8%;width:59%}.guide{position:absolute;left:50%;top:50%;pointer-events:none}.guide:before{display:none;content:"";position:absolute;inset:-16px;border-radius:50%;border:1px solid #ff984b;animation:ring 2s infinite}.guide svg{position:absolute;width:clamp(44px,5.6vw,78px);left:-9px;bottom:-3px;filter:drop-shadow(0 2px 4px #000);animation:press 2s ease-in-out infinite}@keyframes press{0%,80%,100%{transform:translate(5px,-9px)}38%,55%{transform:translate(0,0)}}@keyframes ring{0%,30%{transform:scale(.7)}75%,100%{transform:scale(1.6);opacity:0}}
.actions{display:flex;gap:20px;align-items:center}#next{background:#ff8940;border-radius:2px;color:#140c06;padding:14px 24px;font-weight:600}#next:hover{background:#ffa066}#close{color:#c9c5bd;font-size:14px;text-decoration:underline;text-underline-offset:5px}.pip{display:flex;gap:7px;margin-top:32px}.pip i{width:39px;height:2px;background:#393733}.pip .on{background:#ff8537}
@media(max-width:760px){.ritualLayout{flex-direction:column;padding:20px 5vw;gap:12px}.box{width:min(88vw,40svh)}section{width:100%;text-align:center}h2{font-size:clamp(42px,12vw,64px);margin:10px 0}small,.step{font-size:10px}aside{margin-top:18px;padding-top:15px}p{font-size:15px;margin:10px 0 14px}.actions,.pip{justify-content:center}.pip{margin-top:18px}.guide svg{width:44px}}
@media(prefers-reduced-motion:reduce){.guide svg,.guide:before{animation:none}}
aside{margin-top:32px}.pip{display:none}footer{display:flex;gap:22px;margin-top:16px}footer button{padding:0;color:#f6deca;font-size:14px}footer button:disabled{opacity:.45}.legal{font:13px/1.5 Arial;color:#aaa59f;margin:8px 0 0;max-width:44ch}
@media(max-width:760px){.box{width:min(86vw,37svh)}aside{margin-top:12px;padding-top:10px}footer{margin-top:4px;justify-content:center}.legal{font-size:12px;margin:0 auto}.ritualLayout{gap:7px}h2{margin:6px 0}p{margin:6px 0 12px}.actions{gap:14px}#next{padding:12px 16px}}
@media(max-width:760px){.box{margin-bottom:min(16vw,6.86svh)}}@media(min-width:761px){.ritualLayout{padding-bottom:max(28px,min(9.1vw,12.1svh))}}.box{margin-top:min(4.9vw,6.5svh)}@media(max-width:760px){.box{margin-top:min(8.6vw,3.7svh)}}.invite{display:block;font:normal clamp(22px,2vw,34px)/1.2 Georgia;margin:16px 0 5px}.invite[hidden]{display:none}.invite+p{margin-top:8px}@media(max-width:760px){.invite{margin-top:10px;font-size:21px}}footer{align-items:center;flex-wrap:wrap;column-gap:16px}#buy{color:#fff;font:500 14px Arial;text-decoration:underline;text-underline-offset:5px;padding:11px 0}#buy[hidden]{display:none}
#buy:not([hidden]){display:inline-flex;align-items:center;justify-content:center;width:220px;height:50px;box-sizing:border-box;border:1px solid #ff8940;border-radius:2px;font:600 17px Arial;text-decoration:none;color:#ff994e;position:relative;overflow:hidden;animation:invitation .42s ease-out}
#buy:not([hidden]){background:#ff8940;color:#140c06}
@keyframes invitation{from{opacity:0;transform:translateY(4px)}}
#buy:focus-visible{outline:2px solid white;outline-offset:4px}
#buy:hover{filter:brightness(1.12)}
#buy:not([hidden])~.actions #next,#buy:not([hidden])~.actions #close{color:#dedad2;background:none;font:14px Arial;text-decoration:underline;text-underline-offset:4px;padding:0;min-height:44px}
#buy:not([hidden])~footer{margin-top:0}
@media(max-width:760px){#buy:not([hidden]){height:46px;width:min(260px,90%)}section:has(#buy:not([hidden])) footer button{min-height:36px}}
@media(prefers-reduced-motion:reduce){#buy:not([hidden]){animation:none}}
#hint{display:block;color:#dacfc3;font:15px/1.4 Arial;margin:14px 0 0}#hint[hidden]{display:none}
@media(max-width:760px){.ritualLayout{padding-top:6px}.box{width:min(86vw,35svh);margin-bottom:min(14vw,5.6svh)}#hint{font-size:14px;margin:9px auto 0;max-width:32ch}section:has(#buy:not([hidden])) aside{margin-top:8px;padding-top:7px}}

@media(max-width:760px){
.ritualLayout{padding:6px 4vw calc(20px + env(safe-area-inset-bottom));gap:4px;min-height:calc(100svh - 65px)}
.box{width:clamp(165px,calc(65svh - 276px - env(safe-area-inset-bottom)),min(35svh,86vw));margin-bottom:min(11vw,4.6svh)}
section:has(#buy:not([hidden])) .actions,section:has(#buy:not([hidden])) footer{display:inline-flex;gap:12px;margin:0;vertical-align:middle}
section:has(#buy:not([hidden])) footer{margin-left:12px}
#buy:not([hidden]){display:flex;margin:auto}
#hint{margin:7px auto 0;max-width:none;font-size:14px}
.legal{line-height:1.35;text-wrap:balance}
footer{margin:0}
aside{margin-top:8px;padding-top:7px}
.invite{margin-top:6px}
}
@media(max-width:760px){
 .ritualLayout{display:flex;flex-direction:column;justify-content:center;padding:12px 4vw;gap:3px;text-align:center}
 section{display:contents}
 section>small,section>h2,section>em{order:-1}
 section>h2{font-size:min(10vw,6svh);margin:3px 0}
 section>em{font-size:min(5vw,3svh)}
 .box{width:min(82vw,clamp(163px,calc(65svh - 210px),39svh));margin:3svh auto 4svh}
 aside{margin:0;width:100%;padding:5px 0;position:relative;z-index:2}
 .legal{font-size:11px;max-width:38ch}
 section:has(#buy:not([hidden])) footer{margin:0}
 footer button{min-height:36px}
 .guide:not([hidden]){display:block}.guide svg{width:36px}
 .ritualLayout section>em{margin-bottom:8px}
}
@media(max-width:760px){
 .ritualLayout{gap:1px;padding:6px 3vw;min-height:calc(100svh - 60px)}
 .box{width:min(80vw,clamp(160px,calc(66svh - 202px),38svh));margin:1.5svh auto 3svh}
 .invite{display:none}
 .step{font-size:10px}
 aside p,.invite+p{margin:4px auto 0;font-size:14px}
 .legal{margin:1px auto;line-height:1.2}
 .ritualLayout section:has(#buy:not([hidden])) .actions button{min-height:34px}
}
h2{letter-spacing:-.012em}
 @media(max-width:760px){
 .ritualLayout section>em,.ritualLayout section>h2,.ritualLayout section>small{position:relative;z-index:2}
 .ritualLayout .box{width:min(78vw,clamp(150px,calc(64svh - 235px),36svh));margin:2.7svh auto 4svh}
 .ritualLayout:has(#buy:not([hidden])) .box{width:min(74vw,clamp(135px,calc(64svh - 290px),34svh))}
 .ritualLayout{padding:6px 3vw;min-height:calc(100svh - 60px)}
 .ritualLayout .legal{max-width:100%;text-wrap:balance}
 .ritualLayout aside,.ritualLayout #hint{position:relative;z-index:2}
 }
 </style>
<div class="ritualLayout"><div class=box><canvas width=1122 height=1722 role=img aria-label="Aura Orange in the brushed gunmetal Signature Case"></canvas>
<button class=hit id=clasp aria-label="Open case"><span class=guide hidden><svg viewBox="0 0 68 86"><path d="M12 82Q6 82 8 73L19 42 7 48Q0 49 3 41L16 25 22 12 51 3Q69 18 61 37L53 51Q49 57 44 52Q39 60 34 55Q30 61 25 58L17 78Q16 82 12 82Z" stroke="#fff0d5" stroke-width="2.7" fill="#171512" stroke-linejoin="round"/></svg></span></button>
<button class=hit id=tray aria-label="Open Signal drawer" disabled></button></div>
<section><small><span class=signal>● ▬ ●</span>Aura Orange · Chrono 01</small><h2>The Reveal.</h2><em>Some things deserve a moment.</em>
<aside aria-live=polite><div class=step></div><strong class=invite>Let’s unbox Aura together.</strong><p></p></aside><a id="buy" href="#makeYours" hidden>Make It Yours →</a><span id=hint hidden>Press the lower Signal to discover your Signal card.</span><div class=actions><button id=next disabled>Open the case</button><button id=close hidden>Close case</button></div><div class=pip><i></i><i></i><i></i></div><footer><button id=sound aria-pressed=true>Sound on</button><button id=replay disabled>↻ Replay</button></footer><div class=legal>Digital presentation only. Sound, lighting and atmospheric effects are exclusive to this experience.</div></section></div>
`
 
const $=q=>root.querySelector(q),ctx=$('canvas').getContext('2d'),front=new Image(),badge=new Image(),clasp=$('#clasp'),tray=$('#tray'),next=$('#next'),closeBtn=$('#close'),guide=$('.guide')
front.src='aura-assets/orange-ritual.webp';
let cachedOrangeGrain
function orangeLidGrain(){
 if(cachedOrangeGrain)return cachedOrangeGrain
let seed=18667,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
let grain='<g fill="none" stroke-linecap="round">'
for(let [count,w,length,opacity] of [[1700,.52,78,.069],[3800,.23,35,.105],[6100,.13,14,.115],[370,.36,52,.14]]){
for(let [color,a] of [['#ffcb89',opacity*.65],['#190a02',opacity*1.35]]){
let d=''
for(let i=0;i<count;i++)d+='M'+(99-length+r()*(480+length)).toFixed(1)+' '+(226+r()*230).toFixed(2)+'h'+(1+length*r()).toFixed(1)
grain+='<path stroke="'+color+'" stroke-opacity="'+a+'" stroke-width="'+w+'" d="'+d+'"/>'
}}
grain+='</g>'
 return cachedOrangeGrain=grain
}

async function loadCase(){
 let markup=`<svg xmlns="http://www.w3.org/2000/svg" width="1352" height="1556" viewBox="0 0 676 778"><image href="aura-assets/final-signature-case.webp" width="2021" height="778"/><defs>
<linearGradient id="orangeFinishSatin">
<stop stop-color="#0a0d10" stop-opacity=".36"/><stop offset=".23" stop-color="#97a1ab" stop-opacity=".13"/><stop offset=".54" stop-color="#41474f" stop-opacity=".12"/><stop offset=".85" stop-color="#899099" stop-opacity=".09"/><stop offset="1" stop-color="#030408" stop-opacity=".38"/>
</linearGradient>


</defs>
<path fill="url(#orangeFinishSatin)" fill-rule="evenodd" d="M142 498H538L535 724H144Z M287 509H389Q401 509 401 522V565Q401 576 389 576H287Q275 576 275 565V521Q275 509 287 509Z"/>
<path fill="#536071" opacity=".075" d="M69 428L141 499 143 723 75 660Z M540 499L606 425 601 658 537 723Z"/>
<path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#2c1005" stroke-width="6" fill="none"/><path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#dc6215" stroke-width="2.5" fill="none"/><svg x="167" y="661" width="342" height="41" viewBox="222 1245 678 82" preserveAspectRatio="none" overflow="hidden"><image width="1122" height="1402" href="aura-assets/orange-ritual.webp?v=237"/></svg><g class="lidTint"><defs><clipPath id="steelBadge45"><path clip-rule="evenodd" d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z"/></clipPath>
<filter id="steelBadge45blue" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="table" tableValues=".145 .34 .44 .525 .57 .595 .63 .66 .69 .72 .74 .76 .78 .8 .82 .84 .86"/><feFuncG type="linear" slope="1.02" intercept=".083"/><feFuncB type="linear" slope=".43" intercept=".006"/></feComponentTransfer></filter>
<linearGradient id="steelBadge45light" x2="0" y2="1"><stop stop-color="#140903" stop-opacity=".23"/><stop offset=".06" stop-color="#1c0c04" stop-opacity=".1"/><stop offset=".38" stop-color="#ffdbb0" stop-opacity=".035"/><stop offset=".92" stop-color="#201004" stop-opacity=".12"/><stop offset="1" stop-color="#180b03" stop-opacity=".22"/></linearGradient>
</defs><g clip-path="url(#steelBadge45)"><svg x="99" y="226" width="480" height="230" viewBox="148 581 382 134" preserveAspectRatio="none" overflow="hidden" filter="url(#steelBadge45blue)"><image href="aura-assets/final-signature-case.webp" width="2021" height="778"/></svg>
<image href="aura-assets/blue-lid-grain.webp" x="99" y="226" width="480" height="230" preserveAspectRatio="none" opacity="0.39"/>
${orangeLidGrain()}<path fill="url(#steelBadge45light)" d="M99 226h480v230H99Z"/>
<path d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z" fill="none" stroke="#03060c" stroke-width="8" opacity=".23"/><path d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z" fill="none" stroke="#050812" stroke-width="3"/><path d="M102 390L162 453H516L575 391" stroke="#ffd2a8" stroke-opacity=".29" stroke-width=".85" fill="none"/></g><g transform="translate(270 265) scale(.25)" stroke-linejoin="round"><defs>
<linearGradient id="rimBlue45" x1="0" y1=".15" x2=".93" y2=".67"><stop stop-color="#fffefa"/><stop offset=".27" stop-color="#a6a9ad"/><stop offset=".55" stop-color="#60636a"/><stop offset=".83" stop-color="#d7d8dc"/><stop offset="1" stop-color="#93979b"/></linearGradient>
<linearGradient id="rubyFace45" x1=".24" x2=".65" y2="1"><stop stop-color="#751012"/><stop offset=".45" stop-color="#b1191c"/><stop offset=".76" stop-color="#811012"/><stop offset="1" stop-color="#a61916"/></linearGradient>
<filter id="sealDrop45" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<path d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" fill="#020815" fill-opacity=".26" stroke="#040710" stroke-width="37" opacity=".78" transform="translate(0 7)" filter="url(#sealDrop45)"/>
<defs><linearGradient id="face45" x2="0.74" y2="0.85"><stop offset="0" stop-color="#403e3d"/><stop offset="0.1" stop-color="#625d5a"/><stop offset="0.2" stop-color="#938c88"/><stop offset="0.3" stop-color="#605c5b"/><stop offset="0.4" stop-color="#42403e"/><stop offset="0.5" stop-color="#373534"/><stop offset="0.6" stop-color="#514d4c"/><stop offset="0.7" stop-color="#817a78"/><stop offset="0.8" stop-color="#605c5b"/><stop offset="0.9" stop-color="#3b3937"/><stop offset="1" stop-color="#514d4c"/></linearGradient><linearGradient id="wall45" x2="1" y2="0.18"><stop offset="0" stop-color="#151414"/><stop offset="0.16666666666666666" stop-color="#494644"/><stop offset="0.3333333333333333" stop-color="#1b1918"/><stop offset="0.5" stop-color="#302e2d"/><stop offset="0.6666666666666666" stop-color="#121111"/><stop offset="0.8333333333333334" stop-color="#403d3b"/><stop offset="1" stop-color="#181715"/></linearGradient><linearGradient id="cut45" x2="0.85" y2="0.65"><stop offset="0" stop-color="#d3cfcb"/><stop offset="0.16666666666666666" stop-color="#736e69"/><stop offset="0.3333333333333333" stop-color="#b9b4ae"/><stop offset="0.5" stop-color="#44413e"/><stop offset="0.6666666666666666" stop-color="#918b86"/><stop offset="0.8333333333333334" stop-color="#302e2d"/><stop offset="1" stop-color="#c6c1bc"/></linearGradient><linearGradient id="glint45" x2="0.72" y2="0.91"><stop offset="0" stop-color="#817b77"/><stop offset="0.16666666666666666" stop-color="#eae6e1"/><stop offset="0.3333333333333333" stop-color="#918b87"/><stop offset="0.5" stop-color="#655f5d"/><stop offset="0.6666666666666666" stop-color="#e6dfd9"/><stop offset="0.8333333333333334" stop-color="#928a85"/><stop offset="1" stop-color="#676361"/></linearGradient></defs><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 9)" fill="none" stroke="#08090c" stroke-width="31"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 7)" fill="none" stroke="url(#wall45)" stroke-width="29"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 4)" fill="none" stroke="url(#wall45)" stroke-width="28"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#cut45)" stroke-width="27"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 1)" fill="none" stroke="#292726" stroke-width="24"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(-1 -1)" fill="none" stroke="url(#glint45)" stroke-width="22"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="19"/><path d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" fill-rule="evenodd" stroke="#030408" fill="#030408" transform="translate(1 7)" stroke-width="10" filter="url(#sealDrop45)"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 4)" fill="none" stroke="#100f0f" stroke-width="12"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 2)" fill="none" stroke="url(#wall45)" stroke-width="11"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(-0.5 -1)" fill="none" stroke="url(#glint45)" stroke-width="10"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="8"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="url(#rubyFace45)" stroke="url(#cut45)" stroke-width="1.6"/></g></g></svg>`
 const files=[...new Set(markup.match(/aura-assets\/[\w.-]+(?:\?v=237)?/g))]
 await Promise.all(files.map(async file=>{
  const response=await fetch(file)
  if(!response.ok)throw Error('Case asset unavailable')
  const blob=await response.blob()
  const data=await new Promise((resolve,reject)=>{
   const reader=new FileReader()
   reader.onload=()=>resolve(reader.result)
   reader.onerror=reject
   reader.readAsDataURL(blob)
  })
  markup=markup.replaceAll(file,data)
 }))
 const url=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml'}))
 try{badge.src=url;await badge.decode()}finally{URL.revokeObjectURL(url)}
}

let state=0,busy=false,timer,angle=0,slide=0
const surface=document.createElement('canvas');surface.width=2244;surface.height=3444
const mid=document.createElement('canvas');mid.width=1122;mid.height=1722
const mc=mid.getContext('2d')
ctx.canvas.style.aspectRatio='1122 / 1722'
function present(){
 const W=Math.round(ctx.canvas.getBoundingClientRect().width*devicePixelRatio*1.6)||1122
 if(ctx.canvas.width!==W){ctx.canvas.width=W;ctx.canvas.height=Math.round(W*1722/1122)}
 mc.drawImage(surface,0,0,1122,1722)
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high"
 ctx.drawImage(W<=1122?mid:surface,0,0,ctx.canvas.width,ctx.canvas.height)
}
new ResizeObserver(present).observe(ctx.canvas)
const C=surface.getContext('2d'), poly=(pts,fill,edge)=>{C.beginPath();pts.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.closePath();C.fillStyle=fill;C.fill();if(edge){C.strokeStyle=edge;C.lineWidth=1.6;C.stroke()}},grad=(x,y,X,Y,...cs)=>{let g=C.createLinearGradient(x,y,X,Y);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
let texture=document.createElement('canvas');texture.width=1122;texture.height=660;let t=texture.getContext('2d')
for(let i=0;i<19000;i++){t.fillStyle=i%2?'#ffffff0b':'#00000024';t.fillRect(Math.random()*1250-160,Math.random()*660,Math.random()*240,.75)}
const finish=C.createPattern(texture,'repeat')
function innerLid(){
 const rim=[[120,435],[84,118],[94,45],[201,-62],[921,-62],[1028,45],[1038,118],[1002,435]]
 C.save();trace(rim)

 C.drawImage(front,0,0,1122,138,0,-86,1122,154)
 C.drawImage(front,0,138,1122,136,0,68,1122,136)
 C.drawImage(front,0,274,1122,90,0,204,1122,160)
 C.drawImage(front,0,364,1122,1038,0,364,1122,1038)
 C.restore()
 C.lineCap='round'
 hairline(rim,'#101011',9)
 hairline(rim,grad(0,-65,0,435,'#777676','#545355','#373638','#353434'),4)
 hairline([[85,118],[203,8],[919,8],[1037,118]],'#777575',2.7)
 C.save();C.textAlign='center';C.font='34px Georgia';C.shadowColor='#180900';C.shadowBlur=3;C.shadowOffsetY=2
 C.fillStyle=grad(0,260,0,294,'#ffe6bf','#e8c097','#bd8663');C.fillText('A  U  R  A',561,290)
 C.restore()
}
const shell=[[169,217],[507,217],[596,281],[608,417],[607,474],[539,546],[141,546],[68,474],[67,417],[79,281]]
function trace(points){C.beginPath();points.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.closePath();C.clip()}
function casePart(path){
 C.save();C.translate(561,930);C.scale(1.85,1.95);C.translate(-338,-546)
 trace(path);C.drawImage(badge,0,0,676,778);C.restore()
}
function hairline(points,colour,width=2){
 C.beginPath();points.forEach(([x,y],n)=>n?C.lineTo(x,y):C.moveTo(x,y))
 C.lineWidth=width;C.strokeStyle=colour;C.lineJoin='round';C.stroke()
}
const brushed=grad(60,0,1062,0,'#242325','#151416','#363432','#504d4a','#332f30','#1d1b1c','#242224','#161516')
function lid(a){
 const v=Math.cos(Math.PI*a/2)-.94*Math.sin(Math.PI*a/2)
 const edge=435+495*v, thickness=95.55*(1-.2*Math.sin(a*Math.PI/2))
 if(v<0){
  C.save();C.translate(0,435);C.scale(1,-v/.94);C.translate(0,-435)
  C.beginPath();C.rect(0,-100,1122,535);C.clip();innerLid();C.restore()
 }
 if(v<-.22)return
 const f=Math.max(0,-v/.22),k=Math.max(v,0),y=edge-thickness
 C.save()
 if(k>0){
  C.translate(0,y);C.scale(1,k);C.translate(0,-834.45)
  casePart([[169,217],[507,217],[596,281],[608,417],[539,499],[141,499],[67,417],[79,281]])
  const silver=grad(60,0,1060,0,'#9c9995','#ded9d2','#736e6a','#dfdbd7','#686564','#b2afaa')
  hairline([[60,679],[82,416],[248,290],[874,290],[1038,416],[1061,679]],silver,2.3)
 }
 C.restore()
 C.save()
 if(f)C.globalAlpha=1-f
 const top=[[60,y-156*k],[196.55,y],[932.85,y],[1061,y-156*k]]
 const bottom=[[62,edge-140*k],[196.55,edge],[932.85,edge],[1059,edge-140*k]]
 const contour=top.concat([...bottom].reverse())
 poly(contour,brushed)
 C.save();trace(contour);C.globalAlpha*=.58;C.fillStyle=finish;C.fillRect(55,y-160,1015,265);C.restore()
 for(const n of [0,2]){
  poly([top[n],top[n+1],bottom[n+1],bottom[n]],grad(top[n][0],0,top[n+1][0],0,'#1a191a','#323030','#222123'))
  C.save();trace([top[n],top[n+1],bottom[n+1],bottom[n]]);C.globalAlpha*=.42;C.translate(top[n][0],top[n][1]);C.rotate(n?-.72*k:.72*k);C.fillStyle=finish;C.fillRect(-200,-200,500,500);C.restore()
  hairline([top[n?2:1],bottom[n?2:1]],'#77716c',1.6)
 }
 hairline(top,grad(60,0,1061,0,'#716f6b','#e4dfd7','#827f7c','#c6c2bc','#7e7b76'),2.4)
 hairline(bottom,'#100d0e',5)
 hairline(bottom,'#dc6215',2.8)
 C.restore()
}

const dial=document.createElement('div')
dial.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1024\" height=\"1536\" viewBox=\"0 0 1024 1536\"><defs><linearGradient id=\"ruby\" x1=\".12\" x2=\".82\" y2=\"1\"><stop stop-color=\"#ff6969\"/><stop offset=\".23\" stop-color=\"#ff293c\"/><stop offset=\".61\" stop-color=\"#fc0a23\"/><stop offset=\"1\" stop-color=\"#ac0014\"/></linearGradient> <linearGradient id=\"steel\" x2=\".15\" y2=\"1\"><stop stop-color=\"#fafbff\"/><stop offset=\".23\" stop-color=\"#868d93\"/><stop offset=\".42\" stop-color=\"#fbfdff\"/><stop offset=\".58\" stop-color=\"#b0b3b7\"/><stop offset=\".9\" stop-color=\"#45494e\"/><stop offset=\"1\" stop-color=\"#d2d6da\"/></linearGradient> <linearGradient id=\"facet\" x2=\"0\" y2=\"1\"><stop stop-color=\"#555c62\"/><stop offset=\".13\" stop-color=\"#f6f7f9\"/><stop offset=\".48\" stop-color=\"#c1c7ca\"/><stop offset=\".5\" stop-color=\"#575c64\"/><stop offset=\".84\" stop-color=\"#979fa6\"/><stop offset=\"1\" stop-color=\"#30343b\"/></linearGradient> <linearGradient id=\"orange\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffcb81\"/><stop offset=\".15\" stop-color=\"#ff9c31\"/><stop offset=\".45\" stop-color=\"#ff7910\"/><stop offset=\".51\" stop-color=\"#e64a01\"/><stop offset=\".86\" stop-color=\"#ff7300\"/><stop offset=\"1\" stop-color=\"#8b3106\"/></linearGradient> <radialGradient id=\"cap\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#fff\"/><stop offset=\".4\" stop-color=\"#c7cbd0\"/><stop offset=\".8\" stop-color=\"#777e85\"/><stop offset=\"1\" stop-color=\"#24272b\"/></radialGradient> <radialGradient id=\"amber\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffbb5c\"/><stop offset=\".4\" stop-color=\"#ff8409\"/><stop offset=\".8\" stop-color=\"#ed5500\"/><stop offset=\"1\" stop-color=\"#922e00\"/></radialGradient> <linearGradient id=\"ground\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel0\" x2=\".15\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".23\" stop-color=\"#eae8df\"/><stop offset=\".42\" stop-color=\"#b9b8b1\"/><stop offset=\".58\" stop-color=\"#686863\"/><stop offset=\".9\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"facet0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".13\" stop-color=\"#eae8df\"/><stop offset=\".48\" stop-color=\"#b9b8b1\"/><stop offset=\".5\" stop-color=\"#686863\"/><stop offset=\".84\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"orange0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffb066\"/><stop offset=\".15\" stop-color=\"#e97929\"/><stop offset=\".45\" stop-color=\"#c94c0c\"/><stop offset=\".51\" stop-color=\"#982c04\"/><stop offset=\".86\" stop-color=\"#d9530c\"/><stop offset=\"1\" stop-color=\"#722200\"/></linearGradient> <radialGradient id=\"cap0\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#eae8df\"/><stop offset=\".4\" stop-color=\"#b9b8b1\"/><stop offset=\".8\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></radialGradient> <radialGradient id=\"amber0\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffb066\"/><stop offset=\".4\" stop-color=\"#e97929\"/><stop offset=\".8\" stop-color=\"#c94c0c\"/><stop offset=\"1\" stop-color=\"#722200\"/></radialGradient> <linearGradient id=\"ground0\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift0\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel1\" x2=\".15\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".23\" stop-color=\"#9099a4\"/><stop offset=\".42\" stop-color=\"#515963\"/><stop offset=\".58\" stop-color=\"#232831\"/><stop offset=\".9\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"facet1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".13\" stop-color=\"#9099a4\"/><stop offset=\".48\" stop-color=\"#515963\"/><stop offset=\".5\" stop-color=\"#232831\"/><stop offset=\".84\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"orange1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".15\" stop-color=\"#f7ad77\"/><stop offset=\".45\" stop-color=\"#d37b47\"/><stop offset=\".51\" stop-color=\"#954421\"/><stop offset=\".86\" stop-color=\"#df8950\"/><stop offset=\"1\" stop-color=\"#79311b\"/></linearGradient> <radialGradient id=\"cap1\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#9099a4\"/><stop offset=\".4\" stop-color=\"#515963\"/><stop offset=\".8\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></radialGradient> <radialGradient id=\"amber1\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".4\" stop-color=\"#f7ad77\"/><stop offset=\".8\" stop-color=\"#d37b47\"/><stop offset=\"1\" stop-color=\"#79311b\"/></radialGradient> <linearGradient id=\"ground1\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift1\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel2\" x2=\".15\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".23\" stop-color=\"#53565a\"/><stop offset=\".42\" stop-color=\"#202327\"/><stop offset=\".58\" stop-color=\"#050608\"/><stop offset=\".9\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"facet2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".13\" stop-color=\"#53565a\"/><stop offset=\".48\" stop-color=\"#202327\"/><stop offset=\".5\" stop-color=\"#050608\"/><stop offset=\".84\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"orange2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffce73\"/><stop offset=\".15\" stop-color=\"#ff9129\"/><stop offset=\".45\" stop-color=\"#ff6400\"/><stop offset=\".51\" stop-color=\"#f43b00\"/><stop offset=\".86\" stop-color=\"#ff6500\"/><stop offset=\"1\" stop-color=\"#c22c00\"/></linearGradient> <radialGradient id=\"cap2\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#53565a\"/><stop offset=\".4\" stop-color=\"#202327\"/><stop offset=\".8\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></radialGradient> <radialGradient id=\"amber2\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffce73\"/><stop offset=\".4\" stop-color=\"#ff9129\"/><stop offset=\".8\" stop-color=\"#ff6400\"/><stop offset=\"1\" stop-color=\"#c22c00\"/></radialGradient> <linearGradient id=\"ground2\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift2\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs> <defs><linearGradient id=\"edge\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#08090a\"/><stop offset=\".10\" stop-color=\"#393b3c\"/><stop offset=\".18\" stop-color=\"#727470\"/><stop offset=\".24\" stop-color=\"#292b2d\"/><stop offset=\".49\" stop-color=\"#17191b\"/><stop offset=\".5\" stop-color=\"#070809\"/><stop offset=\".78\" stop-color=\"#101112\"/><stop offset=\".88\" stop-color=\"#474948\"/><stop offset=\"1\" stop-color=\"#070707\"/></linearGradient><linearGradient id=\"cream\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b49f80\"/><stop offset=\".16\" stop-color=\"#f6e8ce\"/><stop offset=\".49\" stop-color=\"#efdfc3\"/><stop offset=\".52\" stop-color=\"#e9d8ba\"/><stop offset=\".87\" stop-color=\"#ebdabe\"/><stop offset=\"1\" stop-color=\"#b39b78\"/></linearGradient><linearGradient id=\"pearl\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8d9296\"/><stop offset=\".32\" stop-color=\"#ffffff\"/><stop offset=\".66\" stop-color=\"#f3f4f4\"/><stop offset=\"1\" stop-color=\"#95999a\"/></linearGradient> <filter id=\"shade\" x=\"-40%\" y=\"-110%\" width=\"180%\" height=\"340%\"><feDropShadow dx=\"1\" dy=\"2.4\" stdDeviation=\"1.65\" flood-opacity=\".78\"/></filter> <g id=\"base\"><image width=\"1024\" height=\"1536\" preserveAspectRatio=\"none\" href=\"aura-assets/orange-1d.webp\"/> <g transform=\"translate(662.7 824.5) rotate(42)\"><rect x=\"-24\" y=\"-20\" width=\"48\" height=\"40\" fill=\"url(#ground)\"/><text data-day=\"\" y=\"10\" fill=\"#fffaf2\" font-family=\"Arial\" font-size=\"28\" text-anchor=\"middle\">21</text></g></g> <filter id=\"s2\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s4\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s5\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s0\" filterUnits=\"userSpaceOnUse\" x=\"-265\" y=\"-265\" width=\"530\" height=\"530\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.8599999999999999\"/><feOffset dx=\"3.12\" dy=\"6\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s1\" filterUnits=\"userSpaceOnUse\" x=\"-340\" y=\"-340\" width=\"680\" height=\"680\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2.79\"/><feOffset dx=\"4.68\" dy=\"9\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s3\" filterUnits=\"userSpaceOnUse\" x=\"-366\" y=\"-366\" width=\"732\" height=\"732\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"3.7199999999999998\"/><feOffset dx=\"6.24\" dy=\"12\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter> <linearGradient id=\"rim\" x2=\".2\" y2=\"1\"><stop stop-color=\"#ccc8ba\"/><stop offset=\".23\" stop-color=\"#545350\"/><stop offset=\".52\" stop-color=\"#171818\"/><stop offset=\".85\" stop-color=\"#060607\"/><stop offset=\"1\" stop-color=\"#746f65\"/></linearGradient> <linearGradient id=\"lume\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b5b4b2\"/><stop offset=\".2\" stop-color=\"#ecebe7\"/><stop offset=\".8\" stop-color=\"#dedddb\"/><stop offset=\"1\" stop-color=\"#faf9f7\"/></linearGradient> <g id=\"marker\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171617\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#steel)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"#a8a8a6\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"#5d6064\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#facet)\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#413e3c\" stroke=\"#d1ccc3\" stroke-width=\".6\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#lume)\"/> <path d=\"M-34 -13.7H34M-34 -13V13\" stroke=\"#fff\" opacity=\".77\" stroke-width=\".65\" fill=\"none\"/></g><linearGradient id=\"cut\" x2=\"0.94\" y2=\"0.14\"><stop offset=\"0\" stop-color=\"#343336\"/><stop offset=\"0.1\" stop-color=\"#878584\"/><stop offset=\"0.2\" stop-color=\"#dedbd5\"/><stop offset=\"0.3\" stop-color=\"#fffffd\"/><stop offset=\"0.4\" stop-color=\"#b0aead\"/><stop offset=\"0.5\" stop-color=\"#606164\"/><stop offset=\"0.6\" stop-color=\"#333438\"/><stop offset=\"0.7\" stop-color=\"#777879\"/><stop offset=\"0.8\" stop-color=\"#edebe7\"/><stop offset=\"0.9\" stop-color=\"#bfbebb\"/><stop offset=\"1\" stop-color=\"#525253\"/></linearGradient><linearGradient id=\"wall\" x2=\"1\" y2=\"0.08\"><stop offset=\"0\" stop-color=\"#141619\"/><stop offset=\"0.14285714285714285\" stop-color=\"#48484a\"/><stop offset=\"0.2857142857142857\" stop-color=\"#969698\"/><stop offset=\"0.42857142857142855\" stop-color=\"#515254\"/><stop offset=\"0.5714285714285714\" stop-color=\"#252629\"/><stop offset=\"0.7142857142857143\" stop-color=\"#111215\"/><stop offset=\"0.8571428571428571\" stop-color=\"#454549\"/><stop offset=\"1\" stop-color=\"#858587\"/></linearGradient><linearGradient id=\"tip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fafafa\"/><stop offset=\"0.25\" stop-color=\"#98989a\"/><stop offset=\"0.5\" stop-color=\"#48484b\"/><stop offset=\"0.75\" stop-color=\"#1b1c1f\"/><stop offset=\"1\" stop-color=\"#737375\"/></linearGradient><linearGradient id=\"orangeCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9c3506\"/><stop offset=\"0.16666666666666666\" stop-color=\"#f17b12\"/><stop offset=\"0.3333333333333333\" stop-color=\"#ffad4a\"/><stop offset=\"0.5\" stop-color=\"#ff8206\"/><stop offset=\"0.6666666666666666\" stop-color=\"#ff7503\"/><stop offset=\"0.8333333333333334\" stop-color=\"#eb5901\"/><stop offset=\"1\" stop-color=\"#8b2b04\"/></linearGradient><linearGradient id=\"whiteCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#999b9e\"/><stop offset=\"0.2\" stop-color=\"#f1efec\"/><stop offset=\"0.4\" stop-color=\"#ffffff\"/><stop offset=\"0.6\" stop-color=\"#fcfbf8\"/><stop offset=\"0.8\" stop-color=\"#e0dfdd\"/><stop offset=\"1\" stop-color=\"#b1b2b4\"/></linearGradient><linearGradient id=\"recess\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#686666\"/><stop offset=\"0.16666666666666666\" stop-color=\"#c5c4c1\"/><stop offset=\"0.3333333333333333\" stop-color=\"#e1dfdb\"/><stop offset=\"0.5\" stop-color=\"#efede9\"/><stop offset=\"0.6666666666666666\" stop-color=\"#e9e9e6\"/><stop offset=\"0.8333333333333334\" stop-color=\"#dfdfdd\"/><stop offset=\"1\" stop-color=\"#d7d7d6\"/></linearGradient><linearGradient id=\"lathe\" x2=\"0.83\" y2=\"0.39\"><stop offset=\"0\" stop-color=\"#222429\"/><stop offset=\"0.125\" stop-color=\"#636569\"/><stop offset=\"0.25\" stop-color=\"#e9e6dd\"/><stop offset=\"0.375\" stop-color=\"#fffdf8\"/><stop offset=\"0.5\" stop-color=\"#9a9895\"/><stop offset=\"0.625\" stop-color=\"#414144\"/><stop offset=\"0.75\" stop-color=\"#17181a\"/><stop offset=\"0.875\" stop-color=\"#959594\"/><stop offset=\"1\" stop-color=\"#faf8f3\"/></linearGradient><g id=\"newmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#cut)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#tip)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#lathe)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#wall)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#fff\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#cut)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#242427\" stroke=\"url(#lathe)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><linearGradient id=\"grain\" x2=\"0.95\" y2=\"0.17\"><stop offset=\"0\" stop-color=\"#626160\"/><stop offset=\"0.125\" stop-color=\"#9d9c99\"/><stop offset=\"0.25\" stop-color=\"#b6b4af\"/><stop offset=\"0.375\" stop-color=\"#d0ceca\"/><stop offset=\"0.5\" stop-color=\"#a3a19e\"/><stop offset=\"0.625\" stop-color=\"#81817f\"/><stop offset=\"0.75\" stop-color=\"#747475\"/><stop offset=\"0.875\" stop-color=\"#939394\"/><stop offset=\"1\" stop-color=\"#babab8\"/></linearGradient><linearGradient id=\"turned\" x2=\"0.56\" y2=\"0.67\"><stop offset=\"0\" stop-color=\"#565759\"/><stop offset=\"0.14285714285714285\" stop-color=\"#9c9b99\"/><stop offset=\"0.2857142857142857\" stop-color=\"#c2c2bf\"/><stop offset=\"0.42857142857142855\" stop-color=\"#b5b5b3\"/><stop offset=\"0.5714285714285714\" stop-color=\"#858481\"/><stop offset=\"0.7142857142857143\" stop-color=\"#535354\"/><stop offset=\"0.8571428571428571\" stop-color=\"#737373\"/><stop offset=\"1\" stop-color=\"#a09f9c\"/></linearGradient><linearGradient id=\"low\" x2=\"1\" y2=\"0.21\"><stop offset=\"0\" stop-color=\"#292a2c\"/><stop offset=\"0.2\" stop-color=\"#595959\"/><stop offset=\"0.4\" stop-color=\"#7d7c7a\"/><stop offset=\"0.6\" stop-color=\"#535353\"/><stop offset=\"0.8\" stop-color=\"#303031\"/><stop offset=\"1\" stop-color=\"#474749\"/></linearGradient><linearGradient id=\"side\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bdbcba\"/><stop offset=\"0.3333333333333333\" stop-color=\"#888783\"/><stop offset=\"0.6666666666666666\" stop-color=\"#4c4b49\"/><stop offset=\"1\" stop-color=\"#666668\"/></linearGradient><linearGradient id=\"fire\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ad430c\"/><stop offset=\"0.2\" stop-color=\"#e26a16\"/><stop offset=\"0.4\" stop-color=\"#ff9432\"/><stop offset=\"0.6\" stop-color=\"#ff8417\"/><stop offset=\"0.8\" stop-color=\"#f5750a\"/><stop offset=\"1\" stop-color=\"#c35307\"/></linearGradient><linearGradient id=\"ivory\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a2a19f\"/><stop offset=\"0.25\" stop-color=\"#e4e2de\"/><stop offset=\"0.5\" stop-color=\"#f8f7f3\"/><stop offset=\"0.75\" stop-color=\"#ecebe8\"/><stop offset=\"1\" stop-color=\"#c4c4c1\"/></linearGradient><linearGradient id=\"hub\" x2=\"0.25\" y2=\"1\"><stop offset=\"0\" stop-color=\"#101114\"/><stop offset=\"0.3333333333333333\" stop-color=\"#222326\"/><stop offset=\"0.6666666666666666\" stop-color=\"#343436\"/><stop offset=\"1\" stop-color=\"#161618\"/></linearGradient><linearGradient id=\"collar\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#0e0e0f\"/><stop offset=\"0.14285714285714285\" stop-color=\"#4c4a49\"/><stop offset=\"0.2857142857142857\" stop-color=\"#9a9998\"/><stop offset=\"0.42857142857142855\" stop-color=\"#555456\"/><stop offset=\"0.5714285714285714\" stop-color=\"#28272a\"/><stop offset=\"0.7142857142857143\" stop-color=\"#39393b\"/><stop offset=\"0.8571428571428571\" stop-color=\"#101011\"/><stop offset=\"1\" stop-color=\"#050506\"/></linearGradient><linearGradient id=\"lip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#732704\"/><stop offset=\"0.14285714285714285\" stop-color=\"#d55908\"/><stop offset=\"0.2857142857142857\" stop-color=\"#ff8824\"/><stop offset=\"0.42857142857142855\" stop-color=\"#ffa34c\"/><stop offset=\"0.5714285714285714\" stop-color=\"#f67c13\"/><stop offset=\"0.7142857142857143\" stop-color=\"#e65f04\"/><stop offset=\"0.8571428571428571\" stop-color=\"#bc4503\"/><stop offset=\"1\" stop-color=\"#702506\"/></linearGradient><linearGradient id=\"ridge\" x2=\"0.02\" y2=\"1\"><stop offset=\"0\" stop-color=\"#141416\"/><stop offset=\"0.2\" stop-color=\"#3d3d40\"/><stop offset=\"0.4\" stop-color=\"#939395\"/><stop offset=\"0.6\" stop-color=\"#535354\"/><stop offset=\"0.8\" stop-color=\"#27272a\"/><stop offset=\"1\" stop-color=\"#101013\"/></linearGradient><clipPath id=\"zones\"><circle cx=\"502\" cy=\"540\" r=\"86\"/><circle cx=\"346\" cy=\"680\" r=\"86\"/><circle cx=\"503\" cy=\"823\" r=\"86\"/></clipPath><filter id=\"warm\" color-interpolation-filters=\"sRGB\"><feComponentTransfer><feFuncR type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".012\"/><feFuncG type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".009\"/><feFuncB type=\"gamma\" amplitude=\"1\" exponent=\".81\" offset=\".004\"/></feComponentTransfer></filter><clipPath id=\"sil\"><path d=\"M0 0H1024V584H942V592H925V781H942V790H1024V1536H0Z\"/></clipPath><g id=\"satmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#grain)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#side)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#turned)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#low)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#c8c6c3\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#grain)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#635f5a\" stroke=\"url(#turned)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><clipPath id=\"curve\"><path d=\"M0 0H1024V584H942Q942 592 925 596V778Q942 780 942 790H1024V1536H0Z\"/></clipPath><filter id=\"blend\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\" color-interpolation-filters=\"sRGB\"><feGaussianBlur stdDeviation=\".48\"/><feColorMatrix values=\".96 0 0 0 .012 0 .933 0 0 .008 0 0 .903 0 .005 0 0 0 1 0\"/></filter></defs><defs><linearGradient id=\"point\" x2=\"0.15\" y2=\"1\"><stop stop-color=\"#e55b06\"/><stop offset=\".32\" stop-color=\"#ff8c20\"/><stop offset=\".72\" stop-color=\"#ff7611\"/><stop offset=\"1\" stop-color=\"#da5006\"/></linearGradient></defs><g clip-path=\"url(#curve)\"><use href=\"#base\"/></g><g transform=\"scale(.7518355 .752941) translate(1160 692)\"><path d=\"M69 104Q69 97 79 98Q95 99 95 130V311Q95 343 79 343Q69 344 69 337Z\" fill=\"#060606\"/><path d=\"M70 102L78 99V341L70 338Z\" fill=\"url(#collar)\"/><path d=\"M78 100L83 101Q94 110 94 131V311Q94 329 83 340L78 341Z\" fill=\"url(#lip)\"/><path d=\"M79 102V339\" stroke=\"#ffbe74\" opacity=\".5\" stroke-width=\"1.2\"/><path d=\"M83 102Q92 111 92 131V311Q92 330 83 339\" stroke=\"#501b05\" opacity=\".45\" stroke-width=\"1.4\" fill=\"none\"/></g><g clip-path=\"url(#zones)\"><use href=\"#base\" filter=\"url(#warm)\"/></g><g transform=\"scale(.7518355 .752941)\"><use href=\"#satmark\" transform=\"translate(963 1064) rotate(30) scale(1.024 1.09)\"/><g filter=\"url(#blend)\"><use href=\"#satmark\" transform=\"translate(842 1187) rotate(57) scale(1.17 1.02)\"/></g></g><g transform=\"translate(346 680)\" filter=\"url(#s2)\"><g data-i=\"2\" transform=\"rotate(219342)\"><g transform=\"scale(0.425)\"><g><g transform=\"scale(2.3529411764705883)\"><path d=\"M0 -3.4L62 -2.4L70 0L62 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L62 1.55L70 0L62 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L62 -1.8L69 0L62 1.6L0 2.3Z\" fill=\"url(#ivory)\"/> <path d=\"M8 -2.55L62 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#ivory)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(502 540)\" filter=\"url(#s4)\"><g data-i=\"4\" transform=\"rotate(1620.4)\"><g transform=\"scale(0.44)\"><g><g transform=\"scale(2.272727272727273)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 823)\" filter=\"url(#s5)\"><g data-i=\"5\" transform=\"rotate(-18.733333333333334)\"><g transform=\"scale(0.5)\"><g><g transform=\"scale(2)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s0)\"><g data-i=\"0\" transform=\"rotate(214.76666666666665)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-35 -6H41V6H-35Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -12.76L193 -14.74L199 -22L247 0L199 22L193 14.74L33 12.76L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -7.7L195 -9.8L199 -13L232 0L199 13L195 9.8L22 7.7Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"19\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"16.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s1)\"><g data-i=\"1\" transform=\"rotate(3567.2)\"><g transform=\"scale(0.79)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-36 -6H41V6H-36Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -9.28L292 -10.72L298 -16L342 0L298 16L292 10.72L33 9.28L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -5.65L294 -7.25L298 -9L328 0L298 9L294 7.25L22 5.65Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"18\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"15.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s3)\"><g data-i=\"3\" transform=\"rotate(51222)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 0.732564)\"><path d=\"M-39 -3.2H347V3.2H-39Z\" fill=\"url(#orange)\" stroke=\"#ff6400\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M334 0L328 -13.55L366.55 0L328 13.55Z\" fill=\"url(#point)\"/></g><path d=\"M-40 0H-78.7\" stroke=\"#918a82\" stroke-width=\"1.45\"/><rect x=\"-46.5\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-45.419999999999995\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-44.519999999999996\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-42.599999999999994 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-71.05\" y=\"-6.5\" width=\"23.4\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-69.97\" y=\"-5.42\" width=\"21.24\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-69.07\" y=\"-4.52\" width=\"19.44\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-67.14999999999999 -1.8 q.8 -1.45 2.65 -1.45 h10.5\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-85.2\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-84.12\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-83.22\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-81.3 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#16191c\" stroke=\"#802500\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"13\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"8.969999999999999\" fill=\"url(#amber2)\" stroke=\"#802500\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"4.68\" fill=\"#08090a\" stroke=\"#ff6400\" stroke-width=\"1\"/></g></g></g></g><defs><filter id=\"soft\"><feGaussianBlur stdDeviation=\"2\"/></filter><g id=\"oct\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(1 5)\" fill=\"#130903\" filter=\"url(#soft)\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(0 2)\" fill=\"#191718\" stroke=\"#0a0908\" stroke-width=\"2\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" fill=\"url(#steel2)\" stroke=\"#272321\"/><path d=\"M-11 -24H11L9 -20H-9L-20 -9L-24 -11Z\" fill=\"#faf6ea\" opacity=\".74\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.81)\" fill=\"url(#grain)\" stroke=\"#45413e\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.65)\" fill=\"url(#cream)\" stroke=\"#473c31\" stroke-width=\"2.5\"/></g></defs><g transform=\"scale(.7518355 .752941) translate(240 470)\"><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(424 17) rotate(0)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(627 70) rotate(30)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(775 218) rotate(60)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(828 424) rotate(90)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(777 627) rotate(120)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(632 779) rotate(150)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(429 835) rotate(180)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(223 781) rotate(210)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(75 631) rotate(240)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(19 425) rotate(270)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(74 221) rotate(300)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(222 73) rotate(330)\"/><g transform=\"translate(427 15.00487213609955)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(626.7545566906374 70.2995652387734)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(771.4632787930768 220.63554127679745)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(825.9996882791806 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(772.9372869470469 622.8313060614771)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(637.3989773527951 771.5096449804352)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(429 836.9805584714786)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(218.7703495855906 778.7001292326356)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(74.27946203841121 628.0342051405978)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(18.000307125422978 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(72.80983383965112 219.5240624248894)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(223.50096137223596 69.5798721172307)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g></g></svg>"
dial.style.cssText='position:absolute;pointer-events:none;left:28.4314%;top:29.1726%;width:43.58%;height:40.81%;clip-path:ellipse(29.2% 19.46% at 49.12% 43.88%);display:none'
const svg=dial.firstElementChild
svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.setAttribute('preserveAspectRatio','none')
$('.box').append(dial)
const displays=[svg].map(s=>({day:s.querySelector('[data-day]'),hands:Array.from({length:6},(_,i)=>s.querySelector('[data-i="'+i+'"]'))}))
let phase=0,playing=false
function tickDial(t){
 const now=new Date(),sec=now.getSeconds()+now.getMilliseconds()/1000,min=now.getMinutes()+sec/60
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const blend=(start,end,x)=>start+((end-start+540)%360-180)*x
 const fast=reduce.matches
 const main=fast?1:ease((t-1.92)/1.36)

 const angles=[blend(305,(now.getHours()%12)*30+min/2,main),blend(54,min*6,main),now.getSeconds()*6,0,0,0]
 for(const {day,hands} of displays){
 if(day.textContent!==String(now.getDate()))day.textContent=now.getDate()
 hands.forEach((h,i)=>{const r='rotate('+(angles[i]-90)+')';if(h.getAttribute('transform')!==r)h.setAttribute('transform',r)})
 }
}
let quartzFrame=0,previousSecond=-1
function quartzTick(){
 const second=new Date().getSeconds()
 if(second!==previousSecond){
  previousSecond=second
  const hand=displays[0].hands[2],value='rotate('+(second*6-90)+')'
  if(hand.getAttribute('transform')!==value)hand.setAttribute('transform',value)
 }
 quartzFrame=requestAnimationFrame(quartzTick)
}
function visibility(a){
 const show=a>.46
 dial.style.display=show?'block':'none'

 if(show)tickDial(phase)
 if(show&&!quartzFrame)quartzTick()
 if(!show&&quartzFrame){cancelAnimationFrame(quartzFrame);quartzFrame=0}
}
setInterval(()=>{if(!playing&&angle===1&&!document.hidden&&this.getClientRects().length)tickDial(4)},100)

function draw(a,d){visibility(a);
C.fillStyle='#080808';C.setTransform(2,0,0,2,0,224);C.imageSmoothingQuality="high";C.fillRect(0,-112,1122,1722)
C.save();const zoom=1

C.save()
C.shadowColor='#000';C.shadowBlur=40;C.shadowOffsetY=18
poly([[64,802],[1058,802],[1048,1146],[923,1276],[201,1276],[73,1146]],'#0b0a0a')
C.restore()
casePart([[68,473],[141,545],[539,545],[607,473],[601,658],[536,726],[143,726],[75,659]])
if(a>0){
 const border=[[64,790],[114,518],[164,480],[164,435],[958,435],[958,480],[1008,518],[1058,790]]
 C.save();trace([...border,[933,929],[195,929]])
 C.drawImage(front,0,435,1122,495,0,435,1122,495)
 C.fillStyle='rgba(0,0,0,'+Math.max(0,.86-1.32*a)+')';C.fillRect(0,431,1122,501)
 C.restore()
 for(const side of [border.slice(0,3),border.slice(5)]){
 hairline(side,'#161617',9);hairline(side,'#4f4e50',4.2)
 }
}
lid(a)
hairline([[62,790],[196.55,930],[932.85,930],[1059,790]],'#2c1005',6)
hairline([[62,790],[196.55,930],[932.85,930],[1059,790]],'#dc6215',3)
hairline([[62,791],[74.5,1149],[200,1281],[927,1281],[1048,1149],[1059,791]],'#454343',3.5)
hairline([[197,933],[200,1280]],'#585552',3.1)
hairline([[933,933],[927,1280]],'#484546',3.1)
casePart([[277,511],[398,511],[400,570],[394,575],[282,575],[276,570]])
if(d>0){
const y=1154+238*d,w=45*d,L=245-w,R=877+w
C.fillStyle='#080607';C.fillRect(245,1154,632,80)
C.save();C.shadowColor='#000';C.shadowBlur=18+24*d;C.shadowOffsetY=16+20*d
poly([[245,1154],[877,1154],[R,y+76],[L,y+76]],'#09090a');C.restore()
C.save();C.beginPath();C.rect(185,1154,752,335);C.clip()
const bed=[[245,1154],[877,1154],[R,y],[L,y]]
poly(bed,grad(0,1154,0,y+1,'#070708','#151416','#252324','#151416'))
C.save();trace(bed)
const card=[[286,y-214],[836,y-214],[R-31,y-17],[L+31,y-17]]
C.beginPath()
card.forEach(([x,t],i)=>{let q=card[(i+1)%4];if(!i)C.moveTo(x+10,t);C.arcTo(q[0],q[1],...card[(i+2)%4],7)})
C.closePath();C.fillStyle=grad(0,y-214,0,y,'#100f11','#232122','#141314');C.fill()
C.lineWidth=4.3;C.strokeStyle='#ae481e';C.stroke()
C.textAlign='center';C.fillStyle='#f3e5d2';C.font='30px Georgia';C.fillText('T H E   S I G N A L',561,y-110);C.font='italic 25px Georgia';C.fillText('Some things don’t need to be said.',561,y-57)
C.fillStyle='#e52b27';C.beginPath();C.arc(526,y-166,5,0,7);C.moveTo(601,y-166);C.arc(596,y-166,5,0,7);C.fill();C.fillRect(544,y-170,34,8)
C.fillStyle=grad(0,1154,0,1182,'#000b','#0000');C.fillRect(240,1154,643,28);C.restore()
const edgeMetal=grad(L,0,R,0,'#645f5a','#a29c96','#484543','#78736e','#484444')
hairline([[L,y],[245,1154],[877,1154],[R,y]],edgeMetal,4.6)
C.drawImage(front,222,1245,678,82,L,y,R-L,80)
hairline([[L,y+78],[L,y],[R,y],[R,y+78]],edgeMetal,4)
hairline([[L,y+78],[R,y+78]],'#555252',3.8)
C.restore()
}
C.restore()
present();clasp.style.top=(925*zoom)/14.02+'%';tray.style.top=((1194+238*d)*zoom)/14.02+'%'
}
const copy=[['01 / The Signature Case','Press the Signal to begin.','Open the case'],['02 / Aura Orange','Press the lower Signal to discover the message.','Open the drawer'],['03 / The Signal','Some things don’t need to be said.','Close the drawer']]
const memoryKey='ravero.orange.revealed'
let opened=false
try{opened=sessionStorage.getItem(memoryKey)==='yes'}catch{}
function update(){
if(state && !opened){
 opened=true
 try{sessionStorage.setItem(memoryKey,'yes')}catch{}
}
$('#replay').disabled=false
$('#buy').hidden=!state
$('.invite').hidden=opened
$('#hint').hidden=state!==1
let [stage,line,label]=copy[state]
if(state===1)line='Your Aura awaits.'
if(!state && opened){line='Tap the Signal to open the case.';label='Open again'}
$('.step').textContent=stage;$('p').textContent=line;next.textContent=label;closeBtn.hidden=!state
clasp.setAttribute('aria-label',state?'Close case':'Open case');tray.setAttribute('aria-label',state===2?'Close Signal drawer':'Open Signal drawer')
tray.disabled=!state;next.disabled=clasp.disabled=closeBtn.disabled=false
root.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',i<=state))
guide.hidden=true;if(!state){clasp.append(guide);timer=setTimeout(()=>guide.hidden=false,250)}
}
function animate(from,to,ms,fn){return new Promise(resolve=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches){fn(to);resolve();return}
let start=performance.now()
function tick(now){let x=Math.min(1,Math.max(0,(now-start)/ms));fn(from+(to-from)*x*x*(3-2*x));if(x<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)
})}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sound=new Audio('aura-assets/pair-open.wav')
function cue(id){
 sound.pause()
 sound.src='aura-assets/pair-'+id+'.wav'
 sound.play().catch(e=>{if(e.name!=='AbortError')$('#sound').textContent='Audio unavailable'})
}
sound.preload='auto'
this.stopAudio=()=>sound.pause()
$('#sound').onclick=()=>{
 sound.muted=!sound.muted
 $('#sound').textContent=sound.muted?'Sound off':'Sound on'
 $('#sound').setAttribute('aria-pressed',String(!sound.muted))
}
$('#replay').onclick=()=>{if(!busy){angle=slide=state=0;go(1)}}
let seed=249
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const motes=Array.from({length:90},()=>[rnd(),rnd(),rnd(),rnd(),rnd()])
const vapor=document.createElement('canvas');vapor.width=480;vapor.height=320
let z=vapor.getContext('2d')
for(let i=0;i<170;i++){
let u=rnd(),x=73+330*u,y=165+43*Math.sin(u*6)+(rnd()-.5)*67,r=20+rnd()*56
let g=z.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#f2f6ff26');g.addColorStop(.52,'#f4f8ff09');g.addColorStop(1,'#ffffff00');z.fillStyle=g;z.fillRect(x-r,y-r,2*r,2*r)
}
function effects(t){
if(t<=.45||t>=3.5)return
let u=(t-.45)/3.05,env=Math.sin(Math.PI*u)**1.3
C.save();C.globalCompositeOperation='screen'
{
let light=C.createRadialGradient(561,646,30,561,646,480)
light.addColorStop(0,'#ff8c2918');light.addColorStop(.52,'#ff8225a8');light.addColorStop(1,'#fe581000');C.globalAlpha=env*.46;C.fillStyle=light;C.fillRect(40,125,1040,1040)
}
for(let j=0;j<6;j++){
C.save();C.globalAlpha=env*.19
C.translate(550+Math.sin(j*3.6+u*3)*260,815-u*(560+44*j)-j*25)
C.rotate(.36*Math.sin(j*5+u*5));C.scale((.7+u*.85)*(j%2?1:-1),.56+u*.56)
C.drawImage(vapor,-240,-160);C.restore()
}
for(let [a,b,c,d,e] of motes.slice(0,34)){
let v=(u-b*.32)/.68;if(v<=0||v>=1)continue
let x=560+(a-.5)*(500+v*415)+42*Math.sin(e*8+v*4),y=839-165*d-v*(390+c*410),r=1.1+3*d
C.globalAlpha=Math.sin(Math.PI*v)*(.68+.32*Math.cos(16*v+e*13))
let h=C.createRadialGradient(x,y,0,x,y,r*6);h.addColorStop(0,'#fffad9');h.addColorStop(.16,'#ffbe64');h.addColorStop(.4,'#ff8b303d');h.addColorStop(1,'#ff972200');C.fillStyle=h;C.fillRect(x-r*6,y-r*6,12*r,12*r)
if(e>.84){C.fillStyle='#fff4cc';poly([[x,y-5*r],[x+.43*r,y-.4*r],[x+3*r,y],[x+.43*r,y+.4*r],[x,y+5*r],[x-.43*r,y+.4*r],[x-3*r,y],[x-.43*r,y-.4*r]],'#fff5db')}
}
C.restore()
}
function reveal(){$('#hint').hidden=true;$('.invite').hidden=true;playing=true;phase=0;
$(".step").textContent="02 / Aura Orange";$("p").textContent='The Aura.';next.textContent="Opening…";next.disabled=true
cue('open')
return animate(0,1,3500,e=>{let t=(.5-Math.asin(1-2*e)/Math.PI)*3.5
phase=t;if(t>1.1)$("p").textContent="Your time begins now.";let k=Math.min(1,Math.max(0,(t-.15)/1.84));angle=k*k*(3-2*k);draw(angle,0);if(!reduce.matches)effects(t);present()})
}

$('#buy').onclick=e=>{
 e.preventDefault()
 const dest=document.getElementById('makeYours')
 dest.focus({preventScroll:true})
 dest.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
async function go(target){
if(busy||state===target)return
busy=true;$('#replay').disabled=true;if(!target)cue(slide?'both':'lock');else if(target===2)cue('slide');else if(slide)cue('return');clearTimeout(timer);guide.hidden=true
if(slide&&target<2)await animate(1,0,850,x=>draw(angle,slide=x))
if(target!==0&&!angle)await reveal()
if(target===2)await animate(0,1,1150,x=>draw(1,slide=x+.052*Math.sin(Math.PI*Math.min(1,x/.16))*(1-x)))
if(!target)await animate(1,0,1500,x=>draw(angle=x,0))
playing=false;state=target;busy=false;update()
}
clasp.disabled=true
Promise.all([front.decode(),loadCase()]).then(()=>{draw(0,0);update();clasp.onclick=()=>go(state?0:1);next.onclick=()=>go(state===2?1:state+1);tray.onclick=()=>go(state===2?1:2);closeBtn.onclick=()=>go(0);root.addEventListener('keydown',e=>{if(e.key==='Escape')go(0)})})

 }
})
;
(()=>{
 const bar=document.querySelector('#signatureBar')
 const trigger=bar.querySelector('.sigChoice'), list=bar.querySelector('.sigList')
 const options=[...list.querySelectorAll('button')]
 const buy=document.getElementById('addChrono')
 const modal=document.getElementById('panel')
 function toggle(open,restore=false){
  list.hidden=!open
  trigger.setAttribute('aria-expanded',open)
  if(open)options.find(b=>b.getAttribute('aria-pressed')==='true').focus({preventScroll:true})
  else if(restore)trigger.focus({preventScroll:true})
 }
 function sync(){
  const k=palette.findIndex(b=>b.getAttribute('aria-pressed')==='true')
  const prime=detail.classList.contains('prime')
  const mineral=detail.classList.contains('mineral')
  const meridian=detail.classList.contains('meridian')
  const kin=detail.classList.contains('kin')
  const forge=detail.classList.contains('forgePage')
  if(detail.hidden||k<0||!detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime'))return
  bar.toggleAttribute('data-prime',prime)
  bar.toggleAttribute('data-forge',forge)
  bar.toggleAttribute('data-kin',kin)
  bar.toggleAttribute('data-meridian',meridian)
  bar.toggleAttribute('data-true',mineral)
  const watch=data[prime?[28,27,29][k]:mineral?24+k:meridian?21+k:kin?[19,18,20][k]:forge?17-k:12+k]
  const image=bar.querySelector('image')
  image.setAttribute('height',prime?(k?1024:1536):mineral?935:kin?1024:887)
  image.setAttribute('width',prime?(k?1536:1024):mineral?1683:meridian?526:kin?512:forge?1774:592)
  image.setAttribute('href',prime?(k?'prime-refined.webp':'prime-ink-master.webp'):mineral?'true-trio.webp':meridian?'meridian-assets/'+watch.img+'-master.svg':kin?'kin-assets/angle'+k+'.webp':forge?'forge-assets/frontal.webp':'aura-assets/final-still-'+k+'.webp')
  bar.querySelector('svg').setAttribute('viewBox',prime?['85 -28 854 1570','516 -15 500 960','1017 -15 500 960'][k]:mineral?([808,308,1329][k]-234)+' 43 468 774':meridian?'0 0 526 887':kin?'0 70 512 884':forge?[1169,625,84][k]+' 0 532 887':'0 0 592 887')
  bar.setAttribute('aria-label',(prime?'Prime':mineral?'True':meridian?'Meridian':kin?'Kin':forge?'Forge':'Aura')+' quick purchase')
  bar.querySelector('.sigName').textContent=watch.name
  trigger.querySelector('small').textContent=meridian?'GMT':prime||mineral||kin||forge?'THREE-HAND':'CHRONO 01'
  trigger.setAttribute('aria-label',watch.name+(meridian?' GMT':prime||mineral||kin||forge?'':' Chrono 01')+', change colour')
  options.forEach((button,j)=>{
   button.textContent=palette[j].textContent
   button.style.setProperty('--chip',palette[j].style.getPropertyValue('--chip'))
  })
  bar.querySelector('.sigCost').textContent='£'+watch.price
  options.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 }
 trigger.onclick=()=>toggle(list.hidden)
 options.forEach((b,k)=>b.onclick=()=>{palette[k].click();toggle(false,true)})
 bar.querySelector('.sigAdd').onclick=()=>{toggle(false);buy.click()}
 document.addEventListener('pointerdown',e=>{if(!list.hidden&&!bar.contains(e.target))toggle(false)})
 bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget))toggle(false)})
 bar.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden)toggle(false,true)})
 const phone=matchMedia('(max-width:760px), (max-height:520px) and (pointer:coarse)')

 const kinControls=document.querySelector('#kinYours .forgeChoices')
 let openedAt=0
 trigger.addEventListener('click',()=>{openedAt=scrollY})
 const trueEnd=document.getElementById('trueYours')
 const primeEnd=document.getElementById('primeYours')
 const primeNav=primeEnd.shadowRoot.querySelector('nav')
 let trueControls
 function measure(){
  const prime=detail.classList.contains('prime')
  const mineral=detail.classList.contains('mineral')
  const meridian=detail.classList.contains('meridian')
  const kin=detail.classList.contains('kin')
  const closingBuy=prime||mineral?null:document.getElementById(kin?'kinBuy':'forgeBuy')
  const end=prime?primeEnd:mineral?trueEnd:document.getElementById(meridian?'meridianYours':kin?'kinYours':detail.classList.contains('forgePage')?'forgeYours':'makeYours')
  const mobilePurchase=phone.matches&&(prime||mineral||meridian||kin||detail.classList.contains('forgePage'))
  const margin=mobilePurchase&&!bar.classList.contains('visible')?(mineral||prime?24:12):0

  const show=!detail.hidden&&detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime')&&!modal.open&&
   buy.getBoundingClientRect().bottom<=-margin&&beforeClosingControls()
  function beforeClosingControls(){
   if(!mobilePurchase)return end.getBoundingClientRect().top>innerHeight
   if(mineral&&!trueControls?.isConnected)trueControls=end.shadowRoot?.querySelector('nav')
   const finalControls=mineral?trueControls:prime?primeNav:meridian?end.shadowRoot?.querySelector('nav'):null
   if(prime||meridian||mineral)return (finalControls||end).getBoundingClientRect().top>innerHeight+margin+(mineral||prime?52:32)
   if(kin&&kinControls.getBoundingClientRect().top<=innerHeight+margin)return false
   return closingBuy.getBoundingClientRect().top>innerHeight-bar.offsetHeight+margin
  }
  const closeMenu=!list.hidden&&(!show||((mobilePurchase||prime||meridian||mineral)&&Math.abs(scrollY-openedAt)>24))
  return ()=>{
   if(closeMenu)toggle(false)
   if(bar.inert===show)bar.inert=!show
   if(bar.classList.contains('visible')!==show)bar.classList.toggle('visible',show)
  }
 }
 function update(){measure()()}
 const observer=new MutationObserver(()=>{sync();update()})
 for(const el of [detail,modal,...palette])observer.observe(el,{attributes:true,attributeFilter:['class','hidden','open','aria-pressed']})
 new ResizeObserver(update).observe(detail)
 auraScroll.onMeasure(measure)
 sync();update()
})()

;
(()=>{
 const root=document.querySelector('main #signal'), $=s=>root.querySelector(s)
 const lines=[...root.querySelectorAll('.lines p')],marks=[...root.querySelectorAll('.pulse i')]
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:760px)')
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 const letters=[...$('.name span').textContent].map(c=>{const el=document.createElement('i');el.textContent=c;return el})
 $('.name span').replaceChildren(...letters)
 let pending=false
 function paint(){
  pending=false
  if(reduced.matches)return
  const rect=root.getBoundingClientRect(),h=$('.sequence').offsetHeight
  if(!h||rect.bottom<0||rect.top>innerHeight)return
  const progress=Math.max(-1,Math.min(7,-rect.top/(rect.height-h)*7))
  const t=progress-Math.min(1,Math.max(0,progress-1.1))
  const fade=(a,b)=>smooth((t-a)/(b-a))
  const smoothBeat=(a,b)=>smooth((progress-a)/(b-a))
  const beat=[-1,.82,1.82,2.88,3.92,5,6.05,9]
  lines.forEach((el,i)=>el.style.opacity=smoothBeat(beat[i]-.15,beat[i]+.12)*(1-smoothBeat(beat[i+1]-.17,beat[i+1]+.09)))
  const dark=fade(.49,1.06)-fade(2.68,3.36)+fade(4.88,5.53)
  const light=(.13+.87*fade(.35,.59))*(1-dark)
  $('.navy').style.opacity=light*(1-fade(4.17,4.63))
  $('.ivory').style.opacity=light*fade(4.17,4.63)
  $('.dialArt').style.transform='scale('+(1.08+.48*dark-.09*fade(3.2,4.2))+')'
  marks.forEach((el,i)=>el.style.opacity=fade(i*.21-.06,i*.21+.1)*(1-fade(2.72,3.22)+fade(4.95,5.39)))
  root.style.setProperty('--isolated',dark)
  letters.forEach((letter,i)=>{
   const shown=fade(2.04+i*.103,2.17+i*.103)
   letter.style.opacity=shown
   letter.style.maxWidth=shown*1.02+'em'
   letter.style.transform='translateY('+((1-shown)*.15)+'em)'
  })
  lines[4].querySelector('em').style.opacity=fade(3.21,3.52)
  $('.name small').style.opacity=fade(2.58,2.74)
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(paint)}}
 for(const e of ['scroll','resize','pageshow','load','hashchange'])addEventListener(e,queue,{passive:true})
 reduced.onchange=()=>{root.style.removeProperty('--isolated');root.querySelectorAll('[style]').forEach(el=>el.removeAttribute('style'));queue()}
 queue()
 const cards=[...document.querySelectorAll('.m-card')]
 let active,interval,chosen
 function visible(){
  if(document.hidden||reduced.matches)return []
  return cards.filter(c=>{const r=c.getBoundingClientRect();return r.height&&Math.min(r.bottom,innerHeight)-Math.max(0,r.top)>r.height*.42})
 }
 function play(card){
  if(card===active)return
  clearInterval(interval)
  active?.querySelectorAll('.teaser').forEach(el=>el.remove())
  active=card
  if(!card)return
  const frames=[...document.querySelector(card.hash).querySelectorAll('.stills span')]
  let i=0,previous
  function next(){
   const available=visible()
   if(!available.includes(card))return centre()
   if(!phone.matches&&!chosen&&i>=3&&available.length>1)return play(available[(available.indexOf(card)+1)%available.length])
   const f=getComputedStyle(frames[i++%frames.length])
   const layer=document.createElement('span')
   layer.className='m-pic teaser'
   Object.assign(layer.style,{backgroundImage:f.backgroundImage,backgroundPosition:f.backgroundPositionX+' 34%',backgroundSize:f.backgroundSize})
   ;(previous||card.firstChild).after(layer)
   const old=previous
   layer.animate([{opacity:0},{opacity:1}],{duration:650}).onfinish=()=>old?.remove()
   previous=layer
  }
  interval=setInterval(next,1750)
  next()
 }
 function centre(){
  const list=visible()
  if(!list.includes(chosen))chosen=null
  if(phone.matches){
   const distance=c=>Math.abs(c.getBoundingClientRect().top+c.offsetHeight/2-innerHeight/2)
   play(list.sort((a,b)=>distance(a)-distance(b))[0])
  }else play(chosen||(list.includes(active)?active:list[0]))
 }
 cards.forEach(c=>{
  c.onmouseenter=c.onfocus=()=>{if(!phone.matches){chosen=c;centre()}}
  c.onmouseleave=c.onblur=()=>{if(chosen===c){chosen=null;centre()}}
 })
 for(const e of ['scroll','resize','hashchange','load','pageshow'])addEventListener(e,centre,{passive:true})
 document.addEventListener('visibilitychange',centre)
 reduced.addEventListener('change',centre)
 centre()
})()

;(()=>{
 const life=document.querySelector('#auraLife')
 const track=document.createElement('div')
 track.className='wristTrack'
 life.before(track)
 track.append(life)
 const buttons=[...life.querySelectorAll('.lifeOptions button')]
 const pictures=[...life.querySelectorAll('.lifePhoto img')]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let last=-1
 function render(){
  if(reduce.matches||!track.offsetHeight)return
  const r=track.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight){last=-1;return}
  const progress=-r.top/(r.height-life.offsetHeight)
  const index=progress<.29?0:progress<.69?1:2
  if(index===last)return
  last=index
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  pictures.forEach((pic,i)=>{
   pic.classList.toggle('active',i===index)
   pic.setAttribute('aria-hidden',i!==index)
  })
  life.querySelector('.occasion').textContent=['01 / The Weekend','02 / After Hours','03 / Off Duty'][index]
 }
 for(const e of ['scroll','resize','pageshow','load','hashchange'])addEventListener(e,render,{passive:true})
 new ResizeObserver(render).observe(track)
 reduce.addEventListener('change',render)
 render()
})()

;
(()=>{
 const held=new Map()
 function warm(url){
  if(held.has(url))return
  const im=new Image()
  im.fetchPriority='low'
  im.src=url
  held.set(url,im)
  im.decode().catch(()=>held.delete(url))
  if(held.size>9)held.delete(held.keys().next().value)
 }
 function near(selector,fn,margin='110% 0px'){
 const el=document.querySelector(selector)
 if(!el)return
 const io=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){io.disconnect();fn(el)}
 },{rootMargin:margin})
 io.observe(el)
 }
 if(navigator.connection?.saveData)return
 near('#signal',()=>['midnight.webp','champagne.webp'].forEach(warm))
 near('#aura',()=>['final-1.webp','final-2.webp'].forEach(f=>warm('aura-assets/'+f)),'0px')
 near('#auraLife',el=>el.querySelectorAll('.lifePhoto img').forEach(i=>{i.loading='eager';i.decode().catch(()=>{})}))
 near('#unboxing',()=>{const box=document.querySelector('#unboxing');const colour=box.classList.contains('ritual-blue')?'blue':box.classList.contains('ritual-black')?'black':'orange';warm('aura-assets/'+colour+'-ritual.webp');warm('aura-assets/final-signature-case.webp')})
})()
;(()=>{
 const observer=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
 if(isIntersecting){target.classList.add('ready');observer.unobserve(target)}
 }),{rootMargin:'165% 0px'})
 for(const el of document.querySelectorAll('#moments,#behind,#products'))observer.observe(el)
 const reveal=()=>{if(document.querySelector('main').hidden)document.querySelectorAll('[data-late]').forEach(el=>{el.setAttribute('href',el.dataset.late);el.removeAttribute('data-late')})}
 addEventListener('hashchange',reveal)
 reveal()
})()
