const finishAura=document.querySelector('#makeYours')
const finishes=[...finishAura.querySelectorAll('.yoursOptions button')]
const finishPhotos=[...finishAura.querySelectorAll('.yoursWatch')]
const originalOrangeChoice=finishes[0].querySelector('svg')
// Reproduce the approved B4 grain once, when Orange is first displayed.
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
function setOrangeFinish(active){
 const box=finishAura.querySelector('.yoursBox')
 const layer=box.querySelector('.orangeFinish')
 if(!active){
  if(layer){
   layer.remove()
   for(const key of ['maskImage','maskComposite','transformOrigin','transform'])box.style[key]=''
   finishes[0].querySelector('svg').replaceWith(originalOrangeChoice)
  }
  return
 }
 if(!layer)box.insertAdjacentHTML('beforeend',`<g class="orangeFinish"><defs>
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
<defs><linearGradient id="face45" x2="0.74" y2="0.85"><stop offset="0" stop-color="#403e3d"/><stop offset="0.1" stop-color="#625d5a"/><stop offset="0.2" stop-color="#938c88"/><stop offset="0.3" stop-color="#605c5b"/><stop offset="0.4" stop-color="#42403e"/><stop offset="0.5" stop-color="#373534"/><stop offset="0.6" stop-color="#514d4c"/><stop offset="0.7" stop-color="#817a78"/><stop offset="0.8" stop-color="#605c5b"/><stop offset="0.9" stop-color="#3b3937"/><stop offset="1" stop-color="#514d4c"/></linearGradient><linearGradient id="wall45" x2="1" y2="0.18"><stop offset="0" stop-color="#151414"/><stop offset="0.16666666666666666" stop-color="#494644"/><stop offset="0.3333333333333333" stop-color="#1b1918"/><stop offset="0.5" stop-color="#302e2d"/><stop offset="0.6666666666666666" stop-color="#121111"/><stop offset="0.8333333333333334" stop-color="#403d3b"/><stop offset="1" stop-color="#181715"/></linearGradient><linearGradient id="cut45" x2="0.85" y2="0.65"><stop offset="0" stop-color="#d3cfcb"/><stop offset="0.16666666666666666" stop-color="#736e69"/><stop offset="0.3333333333333333" stop-color="#b9b4ae"/><stop offset="0.5" stop-color="#44413e"/><stop offset="0.6666666666666666" stop-color="#918b86"/><stop offset="0.8333333333333334" stop-color="#302e2d"/><stop offset="1" stop-color="#c6c1bc"/></linearGradient><linearGradient id="glint45" x2="0.72" y2="0.91"><stop offset="0" stop-color="#817b77"/><stop offset="0.16666666666666666" stop-color="#eae6e1"/><stop offset="0.3333333333333333" stop-color="#918b87"/><stop offset="0.5" stop-color="#655f5d"/><stop offset="0.6666666666666666" stop-color="#e6dfd9"/><stop offset="0.8333333333333334" stop-color="#928a85"/><stop offset="1" stop-color="#676361"/></linearGradient></defs><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 9)" fill="none" stroke="#08090c" stroke-width="31"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 7)" fill="none" stroke="url(#wall45)" stroke-width="29"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 4)" fill="none" stroke="url(#wall45)" stroke-width="28"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#cut45)" stroke-width="27"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 1)" fill="none" stroke="#292726" stroke-width="24"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(-1 -1)" fill="none" stroke="url(#glint45)" stroke-width="22"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="19"/><path d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" fill-rule="evenodd" stroke="#030408" fill="#030408" transform="translate(1 7)" stroke-width="10" filter="url(#sealDrop45)"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 4)" fill="none" stroke="#100f0f" stroke-width="12"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 2)" fill="none" stroke="url(#wall45)" stroke-width="11"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(-0.5 -1)" fill="none" stroke="url(#glint45)" stroke-width="10"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="8"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="url(#rubyFace45)" stroke="url(#cut45)" stroke-width="1.6"/></g></g></g>`)
 box.style.maskImage='radial-gradient(ellipse 58% 50% at 50% 60%,blue 70%,transparent 98%),linear-gradient(transparent 15%,blue 27%)'
 box.style.maskComposite='intersect'
 box.style.transformOrigin='50% 93.3%'
 box.style.transform='translateX(1%) scale(1.11,1.17)'
 renderFinishWatch(0)
}
const originalBlackChoice=finishes[1].querySelector('svg')
// Match Aura Orange's brushing pattern with the approved black finish.
let cachedBlackGrain
function blackLidGrain(){
 return cachedBlackGrain ||= orangeLidGrain().replaceAll('#ffcb89','#aba9a6').replaceAll('#190a02','#08090a')
}
function setBlackFinish(active){
 const box=finishAura.querySelector('.yoursBox')
 const layer=box.querySelector('.blackFinish')
 if(!active){
  if(layer){
   layer.remove()
   for(const key of ['maskImage','maskComposite','transformOrigin','transform'])box.style[key]=''
   finishes[1].querySelector('svg').replaceWith(originalBlackChoice)
  }
  return
 }
 if(!layer)box.insertAdjacentHTML('beforeend',`<g class="blackFinish"><defs>
<linearGradient id="blackFinishSatin">
<stop stop-color="#0a0d10" stop-opacity=".36"/><stop offset=".23" stop-color="#97a1ab" stop-opacity=".13"/><stop offset=".54" stop-color="#41474f" stop-opacity=".12"/><stop offset=".85" stop-color="#899099" stop-opacity=".09"/><stop offset="1" stop-color="#030408" stop-opacity=".38"/>
</linearGradient>


</defs>
<path fill="url(#blackFinishSatin)" fill-rule="evenodd" d="M142 498H538L535 724H144Z M287 509H389Q401 509 401 522V565Q401 576 389 576H287Q275 576 275 565V521Q275 509 287 509Z"/>
<path fill="#536071" opacity=".075" d="M69 428L141 499 143 723 75 660Z M540 499L606 425 601 658 537 723Z"/>
<svg x="167" y="661" width="342" height="41" viewBox="222 1245 678 82" preserveAspectRatio="none" overflow="hidden"><image width="1122" height="1402" href="aura-assets/black-ritual.png?v=236"/></svg><g class="lidTint"><defs><clipPath id="steelBadge45"><path clip-rule="evenodd" d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z"/></clipPath>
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
<defs><linearGradient id="face45" x2="0.74" y2="0.85"><stop offset="0" stop-color="#403e3d"/><stop offset="0.1" stop-color="#625d5a"/><stop offset="0.2" stop-color="#938c88"/><stop offset="0.3" stop-color="#605c5b"/><stop offset="0.4" stop-color="#42403e"/><stop offset="0.5" stop-color="#373534"/><stop offset="0.6" stop-color="#514d4c"/><stop offset="0.7" stop-color="#817a78"/><stop offset="0.8" stop-color="#605c5b"/><stop offset="0.9" stop-color="#3b3937"/><stop offset="1" stop-color="#514d4c"/></linearGradient><linearGradient id="wall45" x2="1" y2="0.18"><stop offset="0" stop-color="#151414"/><stop offset="0.16666666666666666" stop-color="#494644"/><stop offset="0.3333333333333333" stop-color="#1b1918"/><stop offset="0.5" stop-color="#302e2d"/><stop offset="0.6666666666666666" stop-color="#121111"/><stop offset="0.8333333333333334" stop-color="#403d3b"/><stop offset="1" stop-color="#181715"/></linearGradient><linearGradient id="cut45" x2="0.85" y2="0.65"><stop offset="0" stop-color="#d3cfcb"/><stop offset="0.16666666666666666" stop-color="#736e69"/><stop offset="0.3333333333333333" stop-color="#b9b4ae"/><stop offset="0.5" stop-color="#44413e"/><stop offset="0.6666666666666666" stop-color="#918b86"/><stop offset="0.8333333333333334" stop-color="#302e2d"/><stop offset="1" stop-color="#c6c1bc"/></linearGradient><linearGradient id="glint45" x2="0.72" y2="0.91"><stop offset="0" stop-color="#817b77"/><stop offset="0.16666666666666666" stop-color="#eae6e1"/><stop offset="0.3333333333333333" stop-color="#918b87"/><stop offset="0.5" stop-color="#655f5d"/><stop offset="0.6666666666666666" stop-color="#e6dfd9"/><stop offset="0.8333333333333334" stop-color="#928a85"/><stop offset="1" stop-color="#676361"/></linearGradient></defs><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 9)" fill="none" stroke="#08090c" stroke-width="31"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 7)" fill="none" stroke="url(#wall45)" stroke-width="29"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 4)" fill="none" stroke="url(#wall45)" stroke-width="28"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#cut45)" stroke-width="27"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 1)" fill="none" stroke="#292726" stroke-width="24"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(-1 -1)" fill="none" stroke="url(#glint45)" stroke-width="22"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="19"/><path d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" fill-rule="evenodd" stroke="#030408" fill="#030408" transform="translate(1 7)" stroke-width="10" filter="url(#sealDrop45)"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 4)" fill="none" stroke="#100f0f" stroke-width="12"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 2)" fill="none" stroke="url(#wall45)" stroke-width="11"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(-0.5 -1)" fill="none" stroke="url(#glint45)" stroke-width="10"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="8"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="url(#rubyFace45)" stroke="url(#cut45)" stroke-width="1.6"/></g></g></g>`)
 box.style.maskImage='radial-gradient(ellipse 58% 50% at 50% 60%,black 70%,transparent 98%),linear-gradient(transparent 15%,black 27%)'
 box.style.maskComposite='intersect'
 box.style.transformOrigin='50% 93.3%'
 box.style.transform='translateX(1%) scale(1.11,1.17)'
 renderFinishWatch(1)
}
const originalBlueChoice=finishes[2].querySelector('svg')
function blueLidGrain(){
 return orangeLidGrain().replaceAll('#ffcb89','#527dab').replaceAll('#190a02','#010610')
}
function setBlueFinish(active){
 const box=finishAura.querySelector('.yoursBox')
 const layer=box.querySelector('.blueFinish')
 if(!active){
  if(layer){
   layer.remove()
   for(const key of ['maskImage','maskComposite','transformOrigin','transform'])box.style[key]=''
   finishes[2].querySelector('svg').replaceWith(originalBlueChoice)
  }
  return
 }
 if(!layer)box.insertAdjacentHTML('beforeend',`<g class="blueFinish"><defs>
<linearGradient id="blueFinishSatin">
<stop stop-color="#0a0d10" stop-opacity=".36"/><stop offset=".23" stop-color="#97a1ab" stop-opacity=".13"/><stop offset=".54" stop-color="#41474f" stop-opacity=".12"/><stop offset=".85" stop-color="#899099" stop-opacity=".09"/><stop offset="1" stop-color="#030408" stop-opacity=".38"/>
</linearGradient>


</defs>
<path fill="url(#blueFinishSatin)" fill-rule="evenodd" d="M142 498H538L535 724H144Z M287 509H389Q401 509 401 522V565Q401 576 389 576H287Q275 576 275 565V521Q275 509 287 509Z"/>
<path fill="#536071" opacity=".075" d="M69 428L141 499 143 723 75 660Z M540 499L606 425 601 658 537 723Z"/>
<path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#081322" stroke-width="6" fill="none"/><path d="M70 475L142 546H276 M400 546H538L606 475" stroke="#2862a7" stroke-width="2.5" fill="none"/><svg x="167" y="661" width="342" height="41" viewBox="222 1245 678 82" preserveAspectRatio="none" overflow="hidden"><image width="1122" height="1402" href="aura-assets/blue-ritual.png?v=237"/></svg><g class="lidTint"><defs><clipPath id="steelBadge45"><path clip-rule="evenodd" d="M109 280L173 227H502L568 280L577 392L517 455H161L100 392Z"/></clipPath>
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
<defs><linearGradient id="face45" x2="0.74" y2="0.85"><stop offset="0" stop-color="#403e3d"/><stop offset="0.1" stop-color="#625d5a"/><stop offset="0.2" stop-color="#938c88"/><stop offset="0.3" stop-color="#605c5b"/><stop offset="0.4" stop-color="#42403e"/><stop offset="0.5" stop-color="#373534"/><stop offset="0.6" stop-color="#514d4c"/><stop offset="0.7" stop-color="#817a78"/><stop offset="0.8" stop-color="#605c5b"/><stop offset="0.9" stop-color="#3b3937"/><stop offset="1" stop-color="#514d4c"/></linearGradient><linearGradient id="wall45" x2="1" y2="0.18"><stop offset="0" stop-color="#151414"/><stop offset="0.16666666666666666" stop-color="#494644"/><stop offset="0.3333333333333333" stop-color="#1b1918"/><stop offset="0.5" stop-color="#302e2d"/><stop offset="0.6666666666666666" stop-color="#121111"/><stop offset="0.8333333333333334" stop-color="#403d3b"/><stop offset="1" stop-color="#181715"/></linearGradient><linearGradient id="cut45" x2="0.85" y2="0.65"><stop offset="0" stop-color="#d3cfcb"/><stop offset="0.16666666666666666" stop-color="#736e69"/><stop offset="0.3333333333333333" stop-color="#b9b4ae"/><stop offset="0.5" stop-color="#44413e"/><stop offset="0.6666666666666666" stop-color="#918b86"/><stop offset="0.8333333333333334" stop-color="#302e2d"/><stop offset="1" stop-color="#c6c1bc"/></linearGradient><linearGradient id="glint45" x2="0.72" y2="0.91"><stop offset="0" stop-color="#817b77"/><stop offset="0.16666666666666666" stop-color="#eae6e1"/><stop offset="0.3333333333333333" stop-color="#918b87"/><stop offset="0.5" stop-color="#655f5d"/><stop offset="0.6666666666666666" stop-color="#e6dfd9"/><stop offset="0.8333333333333334" stop-color="#928a85"/><stop offset="1" stop-color="#676361"/></linearGradient></defs><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 9)" fill="none" stroke="#08090c" stroke-width="31"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(2 7)" fill="none" stroke="url(#wall45)" stroke-width="29"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 4)" fill="none" stroke="url(#wall45)" stroke-width="28"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#cut45)" stroke-width="27"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(1 1)" fill="none" stroke="#292726" stroke-width="24"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(-1 -1)" fill="none" stroke="url(#glint45)" stroke-width="22"/><path fill-rule="evenodd" d="M274 42 Q203 86 56 105 L56 264 C56 353 116 406 275 482 C425 411 489 357 489 265 L489 105 Q352 91 274 42Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="19"/><path d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" fill-rule="evenodd" stroke="#030408" fill="#030408" transform="translate(1 7)" stroke-width="10" filter="url(#sealDrop45)"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 4)" fill="none" stroke="#100f0f" stroke-width="12"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(1 2)" fill="none" stroke="url(#wall45)" stroke-width="11"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(-0.5 -1)" fill="none" stroke="url(#glint45)" stroke-width="10"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="none" stroke="url(#face45)" stroke-width="8"/><path fill-rule="evenodd" d="M156 154H282C338 154 366 172 366 204C366 232 341 246 307 254L367 319Q384 337 406 339V346H356Q338 346 327 333L263 260H228V321Q228 337 258 339V346H156V339Q187 337 187 321V178Q187 162 156 161Z M228 169V246H267Q322 246 322 205Q322 169 272 169Z" transform="translate(0 0)" fill="url(#rubyFace45)" stroke="url(#cut45)" stroke-width="1.6"/></g></g></g>`)
 box.style.maskImage='radial-gradient(ellipse 58% 50% at 50% 60%,blue 70%,transparent 98%),linear-gradient(transparent 15%,blue 27%)'
 box.style.maskComposite='intersect'
 box.style.transformOrigin='50% 93.3%'
 box.style.transform='translateX(1%) scale(1.11,1.17)'
 renderFinishWatch(2)
}
function renderFinishWatch(k){
 const w=finishPhotos[k]
 w.style.right='1%'
 w.innerHTML=auraArtwork(k,false)
 const outline='M164 20H341L368 116L398 186L423 185L464 245L453 272L474 288L492 308V383L472 411L458 418L465 438L426 500L404 496L367 574L331 746H158L127 578L92 498L48 415Q38 340 47 262L87 207L132 114Z'
 w.insertAdjacentHTML('afterbegin','<defs><clipPath id="auraSil'+k+'"><path transform="scale(2)" d="'+outline+'"/></clipPath></defs>')
 w.querySelector('image').setAttribute('clip-path','url(#auraSil'+k+')')
 // The initial selection can detach its thumbnail before the lazy loader runs.
 const still=finishes[k].querySelector('image[data-art]')
 if(still){
  still.setAttribute('href',still.dataset.art)
  still.removeAttribute('data-art')
 }
 const mini=finishes[k].querySelector('svg').cloneNode(false)
 mini.setAttribute('viewBox','0 0 1024 1536')
 mini.innerHTML=auraArtwork(k,false)
 mini.querySelector('image').setAttribute('clip-path','url(#auraSil'+k+')')
 finishes[k].querySelector('svg').replaceWith(mini)
 const paint=auraPainter(w),thumb=auraPainter(mini)
 const update=(angles,now)=>{paint(angles,now,0);thumb([305,54,192],now,0)}
 update([305,54,192],new Date())
 auraEndClock.mount(w,'aura',update)
}
function syncFinish(i){
 if(i>=18&&i<=20)syncKinBuy(i)
 if(i>=15 && i<=17)syncForgeBuy(i)
 if(i<12||i>14)return
 finishes.forEach((button,k)=>{
  const on=k===i-12
  button.setAttribute('aria-pressed',on)
  finishPhotos[k].classList.toggle('active',on)
  finishPhotos[k].setAttribute('aria-hidden',!on)
 })
 if(i!==12)setOrangeFinish(false)
 if(i!==13)setBlackFinish(false)
 if(i!==14)setBlueFinish(false)
 if(i===12)setOrangeFinish(true)
 if(i===13)setBlackFinish(true)
 if(i===14)setBlueFinish(true)
 finishAura.querySelector('.yoursPrice span').textContent='£'+data[i].price
}
finishes.forEach((button,k)=>button.onclick=()=>palette[k].click())
document.querySelector('#yoursBuy').onclick=()=>addChrono.click()
document.querySelectorAll('.yoursLinks button').forEach(button=>{
 button.onclick=()=>{
  const label=[...document.querySelectorAll('#ourWord summary strong')].find(el=>el.textContent===button.textContent)
  label.closest('details').open=true
  label.closest('summary').focus({preventScroll:true})
  label.closest('details').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
})
const forgeEnd=document.querySelector('#forgeYours')
const forgeChoices=[...forgeEnd.querySelectorAll('.forgeChoices button')]
forgeChoices.forEach((button,k)=>button.onclick=()=>palette[k].click())
document.querySelector('#forgeBuy').onclick=()=>addChrono.click()
const plinth=forgeEnd.querySelector('.plinth')
const baseArtwork=plinth.querySelector('image')
function showComposition(){
 if(baseArtwork.dataset.ready && !plinth.querySelector('.finishLayer image:not([data-ready])')){
  plinth.style.removeProperty('visibility')
 }
}
baseArtwork.addEventListener('load',()=>{
 baseArtwork.dataset.ready='true'
 showComposition()
},{once:true})
function syncForgeBuy(i){
 const model=data[i]
 forgeEnd.querySelector('h3').textContent=model.name
 forgeEnd.querySelector('.yoursPrice').textContent='£'+model.price
 forgeChoices.forEach((button,k)=>button.setAttribute('aria-pressed',17-k===i))
 forgeEnd.querySelector('.plinth').setAttribute('aria-label',model.name+' on graphite with the Signature Case')
 const layer=forgeEnd.querySelector('.finishLayer')
 // Keep the original Obsidian photograph. Align the other gallery finishes at the pinion.
 const steel=i===16
 layer.innerHTML=i===17?'':'<g transform="translate(578 364) scale(1.89 1.855)"><image x="'+(steel?-443:-171)+'" y="-201" width="887" height="443.5"/>'+inscription('FORGE',0,56,5.6,steel)+'</g>'
 const overlay=layer.querySelector('image')
 if(overlay){
  overlay.addEventListener('load',()=>{
   overlay.dataset.ready='true'
   showComposition()
  },{once:true})
  overlay.setAttribute('href','forge-assets/frontal.webp')
 }else showComposition()
 awakenForge(plinth,i-15,true)
}

const kinEnd=document.getElementById('kinYours')
const kinChoices=[...kinEnd.querySelectorAll('.forgeChoices button')]
kinChoices.forEach((button,k)=>button.onclick=()=>palette[k].click())
document.getElementById('kinBuy').onclick=()=>addChrono.click()
function syncKinBuy(i){
 const model=data[i]
 const layers=kinEnd.querySelector('.kinFinishes')
 if(!layers.childElementCount){
  layers.innerHTML=[1,2].map(k=>{
   const channels=kinTones(k).map((t,j)=>'<feFunc'+'RGB'[j]+' type="table" tableValues="'+t+'"/>').join('')
   return '<filter id="standTone'+k+'" color-interpolation-filters="sRGB"><feComponentTransfer>'+channels+'</feComponentTransfer></filter><use href="#kinStandPhoto" filter="url(#standTone'+k+')"/>'
  }).join('')
 }
 kinEnd.querySelector('h3').textContent=model.name
 kinEnd.querySelector('.yoursPrice').textContent='£'+model.price
 kinEnd.querySelector('.plinth').setAttribute('aria-label',model.name+' on an engraved graphite plinth beside the Signature Case and Signal card')
 const k=kinChoices.findIndex(b=>b.textContent===model.name.split(' ')[1])
 kinChoices.forEach((button,n)=>button.setAttribute('aria-pressed',n===k))
 layers.querySelectorAll('use').forEach((layer,n)=>layer.classList.toggle('active',n+1===k))
 awakenKin(kinEnd.querySelector(".plinth"),k,true)
}
