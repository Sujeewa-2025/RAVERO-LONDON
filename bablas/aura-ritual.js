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
front.src='aura-assets/orange-ritual.png';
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
<path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#2c1005" stroke-width="6" fill="none"/><path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#dc6215" stroke-width="2.5" fill="none"/><svg x="167" y="661" width="342" height="41" viewBox="222 1245 678 82" preserveAspectRatio="none" overflow="hidden"><image width="1122" height="1402" href="aura-assets/orange-ritual.png?v=237"/></svg><g class="lidTint"><defs><clipPath id="steelBadge45"><path clip-rule="evenodd" d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z"/></clipPath>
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
dial.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1024\" height=\"1536\" viewBox=\"0 0 1024 1536\"><defs><linearGradient id=\"ruby\" x1=\".12\" x2=\".82\" y2=\"1\"><stop stop-color=\"#ff6969\"/><stop offset=\".23\" stop-color=\"#ff293c\"/><stop offset=\".61\" stop-color=\"#fc0a23\"/><stop offset=\"1\" stop-color=\"#ac0014\"/></linearGradient> <linearGradient id=\"steel\" x2=\".15\" y2=\"1\"><stop stop-color=\"#fafbff\"/><stop offset=\".23\" stop-color=\"#868d93\"/><stop offset=\".42\" stop-color=\"#fbfdff\"/><stop offset=\".58\" stop-color=\"#b0b3b7\"/><stop offset=\".9\" stop-color=\"#45494e\"/><stop offset=\"1\" stop-color=\"#d2d6da\"/></linearGradient> <linearGradient id=\"facet\" x2=\"0\" y2=\"1\"><stop stop-color=\"#555c62\"/><stop offset=\".13\" stop-color=\"#f6f7f9\"/><stop offset=\".48\" stop-color=\"#c1c7ca\"/><stop offset=\".5\" stop-color=\"#575c64\"/><stop offset=\".84\" stop-color=\"#979fa6\"/><stop offset=\"1\" stop-color=\"#30343b\"/></linearGradient> <linearGradient id=\"orange\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffcb81\"/><stop offset=\".15\" stop-color=\"#ff9c31\"/><stop offset=\".45\" stop-color=\"#ff7910\"/><stop offset=\".51\" stop-color=\"#e64a01\"/><stop offset=\".86\" stop-color=\"#ff7300\"/><stop offset=\"1\" stop-color=\"#8b3106\"/></linearGradient> <radialGradient id=\"cap\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#fff\"/><stop offset=\".4\" stop-color=\"#c7cbd0\"/><stop offset=\".8\" stop-color=\"#777e85\"/><stop offset=\"1\" stop-color=\"#24272b\"/></radialGradient> <radialGradient id=\"amber\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffbb5c\"/><stop offset=\".4\" stop-color=\"#ff8409\"/><stop offset=\".8\" stop-color=\"#ed5500\"/><stop offset=\"1\" stop-color=\"#922e00\"/></radialGradient> <linearGradient id=\"ground\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel0\" x2=\".15\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".23\" stop-color=\"#eae8df\"/><stop offset=\".42\" stop-color=\"#b9b8b1\"/><stop offset=\".58\" stop-color=\"#686863\"/><stop offset=\".9\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"facet0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#797873\"/><stop offset=\".13\" stop-color=\"#eae8df\"/><stop offset=\".48\" stop-color=\"#b9b8b1\"/><stop offset=\".5\" stop-color=\"#686863\"/><stop offset=\".84\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></linearGradient> <linearGradient id=\"orange0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffb066\"/><stop offset=\".15\" stop-color=\"#e97929\"/><stop offset=\".45\" stop-color=\"#c94c0c\"/><stop offset=\".51\" stop-color=\"#982c04\"/><stop offset=\".86\" stop-color=\"#d9530c\"/><stop offset=\"1\" stop-color=\"#722200\"/></linearGradient> <radialGradient id=\"cap0\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#eae8df\"/><stop offset=\".4\" stop-color=\"#b9b8b1\"/><stop offset=\".8\" stop-color=\"#aaa99f\"/><stop offset=\"1\" stop-color=\"#43433f\"/></radialGradient> <radialGradient id=\"amber0\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffb066\"/><stop offset=\".4\" stop-color=\"#e97929\"/><stop offset=\".8\" stop-color=\"#c94c0c\"/><stop offset=\"1\" stop-color=\"#722200\"/></radialGradient> <linearGradient id=\"ground0\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift0\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel1\" x2=\".15\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".23\" stop-color=\"#9099a4\"/><stop offset=\".42\" stop-color=\"#515963\"/><stop offset=\".58\" stop-color=\"#232831\"/><stop offset=\".9\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"facet1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#444951\"/><stop offset=\".13\" stop-color=\"#9099a4\"/><stop offset=\".48\" stop-color=\"#515963\"/><stop offset=\".5\" stop-color=\"#232831\"/><stop offset=\".84\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></linearGradient> <linearGradient id=\"orange1\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".15\" stop-color=\"#f7ad77\"/><stop offset=\".45\" stop-color=\"#d37b47\"/><stop offset=\".51\" stop-color=\"#954421\"/><stop offset=\".86\" stop-color=\"#df8950\"/><stop offset=\"1\" stop-color=\"#79311b\"/></linearGradient> <radialGradient id=\"cap1\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#9099a4\"/><stop offset=\".4\" stop-color=\"#515963\"/><stop offset=\".8\" stop-color=\"#414751\"/><stop offset=\"1\" stop-color=\"#11141c\"/></radialGradient> <radialGradient id=\"amber1\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffe0ac\"/><stop offset=\".4\" stop-color=\"#f7ad77\"/><stop offset=\".8\" stop-color=\"#d37b47\"/><stop offset=\"1\" stop-color=\"#79311b\"/></radialGradient> <linearGradient id=\"ground1\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift1\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs><defs> <linearGradient id=\"steel2\" x2=\".15\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".23\" stop-color=\"#53565a\"/><stop offset=\".42\" stop-color=\"#202327\"/><stop offset=\".58\" stop-color=\"#050608\"/><stop offset=\".9\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"facet2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#191b1e\"/><stop offset=\".13\" stop-color=\"#53565a\"/><stop offset=\".48\" stop-color=\"#202327\"/><stop offset=\".5\" stop-color=\"#050608\"/><stop offset=\".84\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></linearGradient> <linearGradient id=\"orange2\" x2=\"0\" y2=\"1\"><stop stop-color=\"#ffce73\"/><stop offset=\".15\" stop-color=\"#ff9129\"/><stop offset=\".45\" stop-color=\"#ff6400\"/><stop offset=\".51\" stop-color=\"#f43b00\"/><stop offset=\".86\" stop-color=\"#ff6500\"/><stop offset=\"1\" stop-color=\"#c22c00\"/></linearGradient> <radialGradient id=\"cap2\" cx=\".32\" cy=\".21\" r=\".86\"><stop stop-color=\"#53565a\"/><stop offset=\".4\" stop-color=\"#202327\"/><stop offset=\".8\" stop-color=\"#151618\"/><stop offset=\"1\" stop-color=\"#000000\"/></radialGradient> <radialGradient id=\"amber2\" cx=\".33\" cy=\".21\" r=\".86\"><stop stop-color=\"#ffce73\"/><stop offset=\".4\" stop-color=\"#ff9129\"/><stop offset=\".8\" stop-color=\"#ff6400\"/><stop offset=\"1\" stop-color=\"#c22c00\"/></radialGradient> <linearGradient id=\"ground2\" x2=\".2\" y2=\"1\"><stop stop-color=\"#161a20\"/><stop offset=\"1\" stop-color=\"#090b0f\"/></linearGradient> <filter id=\"lift2\" x=\"-20%\" y=\"-70%\" width=\"140%\" height=\"255%\"><feDropShadow dx=\"0\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#000\" flood-opacity=\".9\"/></filter> </defs> <defs><linearGradient id=\"edge\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#08090a\"/><stop offset=\".10\" stop-color=\"#393b3c\"/><stop offset=\".18\" stop-color=\"#727470\"/><stop offset=\".24\" stop-color=\"#292b2d\"/><stop offset=\".49\" stop-color=\"#17191b\"/><stop offset=\".5\" stop-color=\"#070809\"/><stop offset=\".78\" stop-color=\"#101112\"/><stop offset=\".88\" stop-color=\"#474948\"/><stop offset=\"1\" stop-color=\"#070707\"/></linearGradient><linearGradient id=\"cream\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b49f80\"/><stop offset=\".16\" stop-color=\"#f6e8ce\"/><stop offset=\".49\" stop-color=\"#efdfc3\"/><stop offset=\".52\" stop-color=\"#e9d8ba\"/><stop offset=\".87\" stop-color=\"#ebdabe\"/><stop offset=\"1\" stop-color=\"#b39b78\"/></linearGradient><linearGradient id=\"pearl\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#8d9296\"/><stop offset=\".32\" stop-color=\"#ffffff\"/><stop offset=\".66\" stop-color=\"#f3f4f4\"/><stop offset=\"1\" stop-color=\"#95999a\"/></linearGradient> <filter id=\"shade\" x=\"-40%\" y=\"-110%\" width=\"180%\" height=\"340%\"><feDropShadow dx=\"1\" dy=\"2.4\" stdDeviation=\"1.65\" flood-opacity=\".78\"/></filter> <g id=\"base\"><image width=\"1024\" height=\"1536\" preserveAspectRatio=\"none\" href=\"aura-assets/orange-1d.png\"/> <g transform=\"translate(662.7 824.5) rotate(42)\"><rect x=\"-24\" y=\"-20\" width=\"48\" height=\"40\" fill=\"url(#ground)\"/><text data-day=\"\" y=\"10\" fill=\"#fffaf2\" font-family=\"Arial\" font-size=\"28\" text-anchor=\"middle\">21</text></g></g> <filter id=\"s2\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s4\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s5\" filterUnits=\"userSpaceOnUse\" x=\"-106\" y=\"-106\" width=\"212\" height=\"212\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.24\"/><feOffset dx=\"2.08\" dy=\"4\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s0\" filterUnits=\"userSpaceOnUse\" x=\"-265\" y=\"-265\" width=\"530\" height=\"530\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.8599999999999999\"/><feOffset dx=\"3.12\" dy=\"6\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s1\" filterUnits=\"userSpaceOnUse\" x=\"-340\" y=\"-340\" width=\"680\" height=\"680\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2.79\"/><feOffset dx=\"4.68\" dy=\"9\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter><filter id=\"s3\" filterUnits=\"userSpaceOnUse\" x=\"-366\" y=\"-366\" width=\"732\" height=\"732\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"3.7199999999999998\"/><feOffset dx=\"6.24\" dy=\"12\"/><feComponentTransfer><feFuncA type=\"linear\" slope=\".84\"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter> <linearGradient id=\"rim\" x2=\".2\" y2=\"1\"><stop stop-color=\"#ccc8ba\"/><stop offset=\".23\" stop-color=\"#545350\"/><stop offset=\".52\" stop-color=\"#171818\"/><stop offset=\".85\" stop-color=\"#060607\"/><stop offset=\"1\" stop-color=\"#746f65\"/></linearGradient> <linearGradient id=\"lume\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b5b4b2\"/><stop offset=\".2\" stop-color=\"#ecebe7\"/><stop offset=\".8\" stop-color=\"#dedddb\"/><stop offset=\"1\" stop-color=\"#faf9f7\"/></linearGradient> <g id=\"marker\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171617\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#steel)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"#a8a8a6\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"#5d6064\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#facet)\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#413e3c\" stroke=\"#d1ccc3\" stroke-width=\".6\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#lume)\"/> <path d=\"M-34 -13.7H34M-34 -13V13\" stroke=\"#fff\" opacity=\".77\" stroke-width=\".65\" fill=\"none\"/></g><linearGradient id=\"cut\" x2=\"0.94\" y2=\"0.14\"><stop offset=\"0\" stop-color=\"#343336\"/><stop offset=\"0.1\" stop-color=\"#878584\"/><stop offset=\"0.2\" stop-color=\"#dedbd5\"/><stop offset=\"0.3\" stop-color=\"#fffffd\"/><stop offset=\"0.4\" stop-color=\"#b0aead\"/><stop offset=\"0.5\" stop-color=\"#606164\"/><stop offset=\"0.6\" stop-color=\"#333438\"/><stop offset=\"0.7\" stop-color=\"#777879\"/><stop offset=\"0.8\" stop-color=\"#edebe7\"/><stop offset=\"0.9\" stop-color=\"#bfbebb\"/><stop offset=\"1\" stop-color=\"#525253\"/></linearGradient><linearGradient id=\"wall\" x2=\"1\" y2=\"0.08\"><stop offset=\"0\" stop-color=\"#141619\"/><stop offset=\"0.14285714285714285\" stop-color=\"#48484a\"/><stop offset=\"0.2857142857142857\" stop-color=\"#969698\"/><stop offset=\"0.42857142857142855\" stop-color=\"#515254\"/><stop offset=\"0.5714285714285714\" stop-color=\"#252629\"/><stop offset=\"0.7142857142857143\" stop-color=\"#111215\"/><stop offset=\"0.8571428571428571\" stop-color=\"#454549\"/><stop offset=\"1\" stop-color=\"#858587\"/></linearGradient><linearGradient id=\"tip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fafafa\"/><stop offset=\"0.25\" stop-color=\"#98989a\"/><stop offset=\"0.5\" stop-color=\"#48484b\"/><stop offset=\"0.75\" stop-color=\"#1b1c1f\"/><stop offset=\"1\" stop-color=\"#737375\"/></linearGradient><linearGradient id=\"orangeCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9c3506\"/><stop offset=\"0.16666666666666666\" stop-color=\"#f17b12\"/><stop offset=\"0.3333333333333333\" stop-color=\"#ffad4a\"/><stop offset=\"0.5\" stop-color=\"#ff8206\"/><stop offset=\"0.6666666666666666\" stop-color=\"#ff7503\"/><stop offset=\"0.8333333333333334\" stop-color=\"#eb5901\"/><stop offset=\"1\" stop-color=\"#8b2b04\"/></linearGradient><linearGradient id=\"whiteCoat\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#999b9e\"/><stop offset=\"0.2\" stop-color=\"#f1efec\"/><stop offset=\"0.4\" stop-color=\"#ffffff\"/><stop offset=\"0.6\" stop-color=\"#fcfbf8\"/><stop offset=\"0.8\" stop-color=\"#e0dfdd\"/><stop offset=\"1\" stop-color=\"#b1b2b4\"/></linearGradient><linearGradient id=\"recess\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#686666\"/><stop offset=\"0.16666666666666666\" stop-color=\"#c5c4c1\"/><stop offset=\"0.3333333333333333\" stop-color=\"#e1dfdb\"/><stop offset=\"0.5\" stop-color=\"#efede9\"/><stop offset=\"0.6666666666666666\" stop-color=\"#e9e9e6\"/><stop offset=\"0.8333333333333334\" stop-color=\"#dfdfdd\"/><stop offset=\"1\" stop-color=\"#d7d7d6\"/></linearGradient><linearGradient id=\"lathe\" x2=\"0.83\" y2=\"0.39\"><stop offset=\"0\" stop-color=\"#222429\"/><stop offset=\"0.125\" stop-color=\"#636569\"/><stop offset=\"0.25\" stop-color=\"#e9e6dd\"/><stop offset=\"0.375\" stop-color=\"#fffdf8\"/><stop offset=\"0.5\" stop-color=\"#9a9895\"/><stop offset=\"0.625\" stop-color=\"#414144\"/><stop offset=\"0.75\" stop-color=\"#17181a\"/><stop offset=\"0.875\" stop-color=\"#959594\"/><stop offset=\"1\" stop-color=\"#faf8f3\"/></linearGradient><g id=\"newmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#cut)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#tip)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#lathe)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#wall)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#fff\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#cut)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#242427\" stroke=\"url(#lathe)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><linearGradient id=\"grain\" x2=\"0.95\" y2=\"0.17\"><stop offset=\"0\" stop-color=\"#626160\"/><stop offset=\"0.125\" stop-color=\"#9d9c99\"/><stop offset=\"0.25\" stop-color=\"#b6b4af\"/><stop offset=\"0.375\" stop-color=\"#d0ceca\"/><stop offset=\"0.5\" stop-color=\"#a3a19e\"/><stop offset=\"0.625\" stop-color=\"#81817f\"/><stop offset=\"0.75\" stop-color=\"#747475\"/><stop offset=\"0.875\" stop-color=\"#939394\"/><stop offset=\"1\" stop-color=\"#babab8\"/></linearGradient><linearGradient id=\"turned\" x2=\"0.56\" y2=\"0.67\"><stop offset=\"0\" stop-color=\"#565759\"/><stop offset=\"0.14285714285714285\" stop-color=\"#9c9b99\"/><stop offset=\"0.2857142857142857\" stop-color=\"#c2c2bf\"/><stop offset=\"0.42857142857142855\" stop-color=\"#b5b5b3\"/><stop offset=\"0.5714285714285714\" stop-color=\"#858481\"/><stop offset=\"0.7142857142857143\" stop-color=\"#535354\"/><stop offset=\"0.8571428571428571\" stop-color=\"#737373\"/><stop offset=\"1\" stop-color=\"#a09f9c\"/></linearGradient><linearGradient id=\"low\" x2=\"1\" y2=\"0.21\"><stop offset=\"0\" stop-color=\"#292a2c\"/><stop offset=\"0.2\" stop-color=\"#595959\"/><stop offset=\"0.4\" stop-color=\"#7d7c7a\"/><stop offset=\"0.6\" stop-color=\"#535353\"/><stop offset=\"0.8\" stop-color=\"#303031\"/><stop offset=\"1\" stop-color=\"#474749\"/></linearGradient><linearGradient id=\"side\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bdbcba\"/><stop offset=\"0.3333333333333333\" stop-color=\"#888783\"/><stop offset=\"0.6666666666666666\" stop-color=\"#4c4b49\"/><stop offset=\"1\" stop-color=\"#666668\"/></linearGradient><linearGradient id=\"fire\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ad430c\"/><stop offset=\"0.2\" stop-color=\"#e26a16\"/><stop offset=\"0.4\" stop-color=\"#ff9432\"/><stop offset=\"0.6\" stop-color=\"#ff8417\"/><stop offset=\"0.8\" stop-color=\"#f5750a\"/><stop offset=\"1\" stop-color=\"#c35307\"/></linearGradient><linearGradient id=\"ivory\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a2a19f\"/><stop offset=\"0.25\" stop-color=\"#e4e2de\"/><stop offset=\"0.5\" stop-color=\"#f8f7f3\"/><stop offset=\"0.75\" stop-color=\"#ecebe8\"/><stop offset=\"1\" stop-color=\"#c4c4c1\"/></linearGradient><linearGradient id=\"hub\" x2=\"0.25\" y2=\"1\"><stop offset=\"0\" stop-color=\"#101114\"/><stop offset=\"0.3333333333333333\" stop-color=\"#222326\"/><stop offset=\"0.6666666666666666\" stop-color=\"#343436\"/><stop offset=\"1\" stop-color=\"#161618\"/></linearGradient><linearGradient id=\"collar\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#0e0e0f\"/><stop offset=\"0.14285714285714285\" stop-color=\"#4c4a49\"/><stop offset=\"0.2857142857142857\" stop-color=\"#9a9998\"/><stop offset=\"0.42857142857142855\" stop-color=\"#555456\"/><stop offset=\"0.5714285714285714\" stop-color=\"#28272a\"/><stop offset=\"0.7142857142857143\" stop-color=\"#39393b\"/><stop offset=\"0.8571428571428571\" stop-color=\"#101011\"/><stop offset=\"1\" stop-color=\"#050506\"/></linearGradient><linearGradient id=\"lip\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#732704\"/><stop offset=\"0.14285714285714285\" stop-color=\"#d55908\"/><stop offset=\"0.2857142857142857\" stop-color=\"#ff8824\"/><stop offset=\"0.42857142857142855\" stop-color=\"#ffa34c\"/><stop offset=\"0.5714285714285714\" stop-color=\"#f67c13\"/><stop offset=\"0.7142857142857143\" stop-color=\"#e65f04\"/><stop offset=\"0.8571428571428571\" stop-color=\"#bc4503\"/><stop offset=\"1\" stop-color=\"#702506\"/></linearGradient><linearGradient id=\"ridge\" x2=\"0.02\" y2=\"1\"><stop offset=\"0\" stop-color=\"#141416\"/><stop offset=\"0.2\" stop-color=\"#3d3d40\"/><stop offset=\"0.4\" stop-color=\"#939395\"/><stop offset=\"0.6\" stop-color=\"#535354\"/><stop offset=\"0.8\" stop-color=\"#27272a\"/><stop offset=\"1\" stop-color=\"#101013\"/></linearGradient><clipPath id=\"zones\"><circle cx=\"502\" cy=\"540\" r=\"86\"/><circle cx=\"346\" cy=\"680\" r=\"86\"/><circle cx=\"503\" cy=\"823\" r=\"86\"/></clipPath><filter id=\"warm\" color-interpolation-filters=\"sRGB\"><feComponentTransfer><feFuncR type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".012\"/><feFuncG type=\"gamma\" amplitude=\"1\" exponent=\".79\" offset=\".009\"/><feFuncB type=\"gamma\" amplitude=\"1\" exponent=\".81\" offset=\".004\"/></feComponentTransfer></filter><clipPath id=\"sil\"><path d=\"M0 0H1024V584H942V592H925V781H942V790H1024V1536H0Z\"/></clipPath><g id=\"satmark\" filter=\"url(#shade)\"> <rect x=\"-36\" y=\"-15\" width=\"72\" height=\"30\" rx=\"1.6\" fill=\"#171619\"/> <path d=\"M-35 -14H35L30 -8H-30Z\" fill=\"url(#grain)\"/> <path d=\"M-35 -14L-30 -8V8L-35 14Z\" fill=\"url(#side)\"/> <path d=\"M35 -14L30 -8V8L35 14Z\" fill=\"url(#turned)\"/> <path d=\"M-35 14H35L30 8H-30Z\" fill=\"url(#low)\"/> <path d=\"M-30 8.2h60M-30 -13.85h60\" stroke=\"#000\" opacity=\"0.04\" stroke-width=\".12\"/><path d=\"M-30 8.36h60M-30 -13.69h60\" stroke=\"#c8c6c3\" opacity=\"0.09179576690752997\" stroke-width=\".12\"/><path d=\"M-30 8.52h60M-30 -13.53h60\" stroke=\"#000\" opacity=\"0.15775635197881402\" stroke-width=\".12\"/><path d=\"M-30 8.68h60M-30 -13.37h60\" stroke=\"#fff\" opacity=\"0.1239991188993011\" stroke-width=\".12\"/><path d=\"M-30 8.84h60M-30 -13.209999999999999h60\" stroke=\"#000\" opacity=\"0.04880679353664495\" stroke-width=\".12\"/><path d=\"M-30 9h60M-30 -13.049999999999999h60\" stroke=\"#fff\" opacity=\"0.06200084781482201\" stroke-width=\".12\"/><path d=\"M-30 9.16h60M-30 -12.89h60\" stroke=\"#000\" opacity=\"0.14080140973524033\" stroke-width=\".12\"/><path d=\"M-30 9.32h60M-30 -12.73h60\" stroke=\"#fff\" opacity=\"0.14915729471748757\" stroke-width=\".12\"/><path d=\"M-30 9.479999999999999h60M-30 -12.57h60\" stroke=\"#000\" opacity=\"0.07264185373334342\" stroke-width=\".12\"/><path d=\"M-30 9.639999999999999h60M-30 -12.41h60\" stroke=\"#fff\" opacity=\"0.04336095165086115\" stroke-width=\".12\"/><path d=\"M-30 9.799999999999999h60M-30 -12.25h60\" stroke=\"#000\" opacity=\"0.11186881444025609\" stroke-width=\".12\"/><path d=\"M-30 9.959999999999999h60M-30 -12.09h60\" stroke=\"#fff\" opacity=\"0.15988486568911\" stroke-width=\".12\"/><path d=\"M-30 10.12h60M-30 -11.93h60\" stroke=\"#000\" opacity=\"0.10450816545390121\" stroke-width=\".12\"/><path d=\"M-30 10.28h60M-30 -11.77h60\" stroke=\"#fff\" opacity=\"0.041348002317664195\" stroke-width=\".12\"/><path d=\"M-30 10.44h60M-30 -11.61h60\" stroke=\"#000\" opacity=\"0.07945201253526901\" stroke-width=\".12\"/><path d=\"M-30 10.6h60M-30 -11.45h60\" stroke=\"#fff\" opacity=\"0.1530326483909423\" stroke-width=\".12\"/><path d=\"M-30 10.76h60M-30 -11.29h60\" stroke=\"#000\" opacity=\"0.1350510610950742\" stroke-width=\".12\"/><path d=\"M-30 10.92h60M-30 -11.129999999999999h60\" stroke=\"#fff\" opacity=\"0.05655292078780423\" stroke-width=\".12\"/><path d=\"M-30 11.079999999999998h60M-30 -10.969999999999999h60\" stroke=\"#000\" opacity=\"0.053067273403463726\" stroke-width=\".12\"/><path d=\"M-30 11.239999999999998h60M-30 -10.809999999999999h60\" stroke=\"#fff\" opacity=\"0.13061217825675742\" stroke-width=\".12\"/><path d=\"M-30 11.399999999999999h60M-30 -10.649999999999999h60\" stroke=\"#000\" opacity=\"0.15530437479275896\" stroke-width=\".12\"/><path d=\"M-30 11.559999999999999h60M-30 -10.49h60\" stroke=\"#fff\" opacity=\"0.08451215447101317\" stroke-width=\".12\"/><path d=\"M-30 11.719999999999999h60M-30 -10.33h60\" stroke=\"#000\" opacity=\"0.04046009537990847\" stroke-width=\".12\"/><path d=\"M-30 11.879999999999999h60M-30 -10.17h60\" stroke=\"#fff\" opacity=\"0.09920520366876473\" stroke-width=\".12\"/><path d=\"M-30 12.04h60M-30 -10.01h60\" stroke=\"#000\" opacity=\"0.15932254814134172\" stroke-width=\".12\"/><path d=\"M-30 12.2h60M-30 -9.85h60\" stroke=\"#fff\" opacity=\"0.11701799675093\" stroke-width=\".12\"/><path d=\"M-30 12.36h60M-30 -9.69h60\" stroke=\"#000\" opacity=\"0.045331438929042504\" stroke-width=\".12\"/><path d=\"M-30 12.52h60M-30 -9.53h60\" stroke=\"#fff\" opacity=\"0.06803154932053443\" stroke-width=\".12\"/><path d=\"M-30 12.68h60M-30 -9.37h60\" stroke=\"#000\" opacity=\"0.14592600703830858\" stroke-width=\".12\"/><path d=\"M-30 12.84h60M-30 -9.21h60\" stroke=\"#fff\" opacity=\"0.14452803957108898\" stroke-width=\".12\"/><path d=\"M-30 13h60M-30 -9.05h60\" stroke=\"#000\" opacity=\"0.06625127348808948\" stroke-width=\".12\"/><path d=\"M-30 13.16h60M-30 -8.89h60\" stroke=\"#fff\" opacity=\"0.04624254646631981\" stroke-width=\".12\"/><path d=\"M-30 13.32h60M-30 -8.73h60\" stroke=\"#000\" opacity=\"0.11904743720364588\" stroke-width=\".12\"/><path d=\"M-30 13.48h60M-30 -8.57h60\" stroke=\"#fff\" opacity=\"0.15896644068811006\" stroke-width=\".12\"/><path d=\"M-30 13.64h60M-30 -8.41h60\" stroke=\"#000\" opacity=\"0.09707837693097288\" stroke-width=\".12\"/><path d=\"M-30 13.8h60M-30 -8.25h60\" stroke=\"#fff\" opacity=\"0.04023457008966873\" stroke-width=\".12\"/> <path d=\"M-35 13.6H35M-35 -13.7H35M-35 -14L-30 -8H30L35 -14\" stroke=\"url(#grain)\" stroke-width=\".8\" fill=\"none\"/> <rect x=\"-30\" y=\"-8.5\" width=\"60\" height=\"17\" fill=\"#635f5a\" stroke=\"url(#turned)\" stroke-width=\".7\"/> <rect x=\"-28.9\" y=\"-7.1\" width=\"57.8\" height=\"14.2\" rx=\".7\" fill=\"url(#recess)\"/> <path d=\"M-29 7.6H29\" stroke=\"#fff\" stroke-width=\".45\"/></g><clipPath id=\"curve\"><path d=\"M0 0H1024V584H942Q942 592 925 596V778Q942 780 942 790H1024V1536H0Z\"/></clipPath><filter id=\"blend\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\" color-interpolation-filters=\"sRGB\"><feGaussianBlur stdDeviation=\".48\"/><feColorMatrix values=\".96 0 0 0 .012 0 .933 0 0 .008 0 0 .903 0 .005 0 0 0 1 0\"/></filter></defs><defs><linearGradient id=\"point\" x2=\"0.15\" y2=\"1\"><stop stop-color=\"#e55b06\"/><stop offset=\".32\" stop-color=\"#ff8c20\"/><stop offset=\".72\" stop-color=\"#ff7611\"/><stop offset=\"1\" stop-color=\"#da5006\"/></linearGradient></defs><g clip-path=\"url(#curve)\"><use href=\"#base\"/></g><g transform=\"scale(.7518355 .752941) translate(1160 692)\"><path d=\"M69 104Q69 97 79 98Q95 99 95 130V311Q95 343 79 343Q69 344 69 337Z\" fill=\"#060606\"/><path d=\"M70 102L78 99V341L70 338Z\" fill=\"url(#collar)\"/><path d=\"M78 100L83 101Q94 110 94 131V311Q94 329 83 340L78 341Z\" fill=\"url(#lip)\"/><path d=\"M79 102V339\" stroke=\"#ffbe74\" opacity=\".5\" stroke-width=\"1.2\"/><path d=\"M83 102Q92 111 92 131V311Q92 330 83 339\" stroke=\"#501b05\" opacity=\".45\" stroke-width=\"1.4\" fill=\"none\"/></g><g clip-path=\"url(#zones)\"><use href=\"#base\" filter=\"url(#warm)\"/></g><g transform=\"scale(.7518355 .752941)\"><use href=\"#satmark\" transform=\"translate(963 1064) rotate(30) scale(1.024 1.09)\"/><g filter=\"url(#blend)\"><use href=\"#satmark\" transform=\"translate(842 1187) rotate(57) scale(1.17 1.02)\"/></g></g><g transform=\"translate(346 680)\" filter=\"url(#s2)\"><g data-i=\"2\" transform=\"rotate(219342)\"><g transform=\"scale(0.425)\"><g><g transform=\"scale(2.3529411764705883)\"><path d=\"M0 -3.4L62 -2.4L70 0L62 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L62 1.55L70 0L62 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L62 -1.8L69 0L62 1.6L0 2.3Z\" fill=\"url(#ivory)\"/> <path d=\"M8 -2.55L62 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#ivory)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(502 540)\" filter=\"url(#s4)\"><g data-i=\"4\" transform=\"rotate(1620.4)\"><g transform=\"scale(0.44)\"><g><g transform=\"scale(2.272727272727273)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 823)\" filter=\"url(#s5)\"><g data-i=\"5\" transform=\"rotate(-18.733333333333334)\"><g transform=\"scale(0.5)\"><g><g transform=\"scale(2)\"><path d=\"M0 -3.4L66 -2.4L74 0L66 2.4L0 3.4Z\" fill=\"url(#grain)\" stroke=\"#161618\" stroke-width=\".5\"/> <path d=\"M0 2L66 1.55L74 0L66 2.4L0 3.4Z\" fill=\"url(#low)\"/> <path d=\"M0 -2.5L66 -1.8L73 0L66 1.6L0 2.3Z\" fill=\"url(#fire)\"/> <path d=\"M8 -2.55L66 -1.8\" stroke=\"url(#grain)\" stroke-width=\".54\"/> <circle r=\"12\" fill=\"url(#turned)\" stroke=\"#161616\"/><circle r=\"11.5\" fill=\"none\" stroke=\"url(#grain)\" stroke-width=\".63\"/> <circle r=\"9.6\" fill=\"url(#fire)\" stroke=\"#313031\" stroke-width=\".42\"/> <circle r=\"5.45\" fill=\"url(#turned)\" stroke=\"#322b26\" stroke-width=\".45\"/> <circle r=\"9.8\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.010000000000002\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.22\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.430000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.64\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"10.850000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.06\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.270000000000001\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/><circle r=\"11.48\" fill=\"none\" stroke=\"#121316\" opacity=\".27\" stroke-width=\".085\"/> <circle r=\"4.6\" fill=\"#111113\" stroke=\"url(#side)\" stroke-width=\".72\"/><circle r=\"3.65\" fill=\"url(#hub)\" opacity=\".62\"/></g></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s0)\"><g data-i=\"0\" transform=\"rotate(214.76666666666665)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-35 -6H41V6H-35Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -12.76L193 -14.74L199 -22L247 0L199 22L193 14.74L33 12.76L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -7.7L195 -9.8L199 -13L232 0L199 13L195 9.8L22 7.7Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"19\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"16.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s1)\"><g data-i=\"1\" transform=\"rotate(3567.2)\"><g transform=\"scale(0.79)\"><g><g transform=\"scale(1 1.45)\"><path d=\"M-36 -6H41V6H-36Z\" fill=\"url(#facet2)\" stroke=\"#53565a\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M0 -9L33 -9.28L292 -10.72L298 -16L342 0L298 16L292 10.72L33 9.28L0 9Z\" fill=\"url(#edge)\" stroke=\"url(#rim)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path transform=\"scale(1 .91)\" fill=\"url(#cream)\" stroke=\"#191612\" stroke-width=\"1.6\" d=\"M22 -5.65L294 -7.25L298 -9L328 0L298 9L294 7.25L22 5.65Z\"/></g><circle cx=\"-52\" cy=\"0\" r=\"18\" fill=\"url(#cap2)\" stroke=\"#53565a\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"15.1\" fill=\"#101116\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"-52\" cy=\"0\" r=\"6.5\" fill=\"url(#cream)\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#16191c\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"10.35\" fill=\"url(#cap2)\" stroke=\"#484f56\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"5.3999999999999995\" fill=\"#08090a\" stroke=\"#53565a\" stroke-width=\"1\"/></g></g></g></g><g transform=\"translate(503 674)\" filter=\"url(#s3)\"><g data-i=\"3\" transform=\"rotate(51222)\"><g transform=\"scale(0.805)\"><g><g transform=\"scale(1 0.732564)\"><path d=\"M-39 -3.2H347V3.2H-39Z\" fill=\"url(#orange)\" stroke=\"#ff6400\" stroke-width=\"0.9\" stroke-linejoin=\"round\"/><path d=\"M334 0L328 -13.55L366.55 0L328 13.55Z\" fill=\"url(#point)\"/></g><path d=\"M-40 0H-78.7\" stroke=\"#918a82\" stroke-width=\"1.45\"/><rect x=\"-46.5\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-45.419999999999995\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-44.519999999999996\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-42.599999999999994 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-71.05\" y=\"-6.5\" width=\"23.4\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-69.97\" y=\"-5.42\" width=\"21.24\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-69.07\" y=\"-4.52\" width=\"19.44\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-67.14999999999999 -1.8 q.8 -1.45 2.65 -1.45 h10.5\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><rect x=\"-85.2\" y=\"-6.5\" width=\"13\" height=\"13\" rx=\"6.5\" fill=\"#08090b\"/><rect x=\"-84.12\" y=\"-5.42\" width=\"10.84\" height=\"10.84\" rx=\"5.42\" fill=\"url(#cream)\"/><rect x=\"-83.22\" y=\"-4.52\" width=\"9.04\" height=\"9.04\" rx=\"4.52\" fill=\"url(#ruby)\"/><path d=\"M-81.3 -1.8 q.8 -1.45 2.65 -1.45 h0.09999999999999964\" fill=\"none\" stroke=\"#fff4ec\" stroke-width=\".48\" stroke-linecap=\"round\" opacity=\".62\"/><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#16191c\" stroke=\"#802500\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"13\" fill=\"url(#steel2)\" stroke=\"#53565a\" stroke-width=\"0.8\"/><circle cx=\"0\" cy=\"0\" r=\"8.969999999999999\" fill=\"url(#amber2)\" stroke=\"#802500\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"4.68\" fill=\"#08090a\" stroke=\"#ff6400\" stroke-width=\"1\"/></g></g></g></g><defs><filter id=\"soft\"><feGaussianBlur stdDeviation=\"2\"/></filter><g id=\"oct\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(1 5)\" fill=\"#130903\" filter=\"url(#soft)\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"translate(0 2)\" fill=\"#191718\" stroke=\"#0a0908\" stroke-width=\"2\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" fill=\"url(#steel2)\" stroke=\"#272321\"/><path d=\"M-11 -24H11L9 -20H-9L-20 -9L-24 -11Z\" fill=\"#faf6ea\" opacity=\".74\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.81)\" fill=\"url(#grain)\" stroke=\"#45413e\"/><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.65)\" fill=\"url(#cream)\" stroke=\"#473c31\" stroke-width=\"2.5\"/></g></defs><g transform=\"scale(.7518355 .752941) translate(240 470)\"><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(424 17) rotate(0)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(627 70) rotate(30)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(775 218) rotate(60)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(828 424) rotate(90)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(777 627) rotate(120)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(632 779) rotate(150)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(429 835) rotate(180)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(223 781) rotate(210)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(75 631) rotate(240)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(19 425) rotate(270)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(74 221) rotate(300)\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"20\" rx=\"2\" fill=\"#100f10\" transform=\"translate(222 73) rotate(330)\"/><g transform=\"translate(427 15.00487213609955)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(626.7545566906374 70.2995652387734)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(771.4632787930768 220.63554127679745)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(825.9996882791806 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(772.9372869470469 622.8313060614771)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(637.3989773527951 771.5096449804352)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(429 836.9805584714786)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(218.7703495855906 778.7001292326356)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(74.27946203841121 628.0342051405978)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(18.000307125422978 425)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(72.80983383965112 219.5240624248894)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g><g transform=\"translate(223.50096137223596 69.5798721172307)\"><polygon points=\"-11,-24 11,-24 24,-11 24,11 11,24 -11,24 -24,11 -24,-11\" transform=\"scale(.69)\" fill=\"#09090a\" stroke=\"#242325\"/><use href=\"#oct\" transform=\"scale(.59)\"/></g></g></svg>"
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