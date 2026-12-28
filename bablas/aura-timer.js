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
