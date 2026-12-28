const zoomWatch=document.getElementById("zoomWatch")
const auraViews=['Front','Three-quarter','Dial detail','On wrist']
const carousel=document.createElement('section')
carousel.className='auraGallery'
carousel.setAttribute('aria-label','Aura photographs')
carousel.innerHTML='<button class="prev" aria-label="Previous image">‹</button><button class="next" aria-label="Next image">›</button><div class="viewNav">'+auraViews.map((v,i)=>'<button aria-label="'+v+'" title="'+v+'"></button>').join('')+'<span aria-live="polite"></span></div>'
carousel.insertAdjacentHTML('beforeend','<time class="forgeDate"></time>')
let view=0,colour=0
function galleryFor(i){
 if((i<24||i>29)&&(i<12||i>20))liveWatch.stop(true)
 const meridian=i>=21&&i<=23
 const prime=i>=27&&i<=29
 const mineral=i>=24&&i<=26
 if(Math.floor((i-12)/3)!==Math.floor(colour/3))view=0
 const active=i>=12&&i<15
 detail.classList.toggle('auraPage',active)
 const kin=i>=18&&i<=20
 const forge=i>=15&&i<18
 detail.classList.toggle('forgePage',forge)
 carousel.setAttribute('aria-label',prime?'Prime photographs':mineral?'True photographs':meridian?'Meridian photographs':kin?'Kin photographs':forge?'Forge photographs':'Aura photographs')
 if(!active&&!forge&&!kin&&!meridian&&!mineral&&!prime){
  if(carousel.isConnected)carousel.replaceWith(zoomWatch)
  zoomWatch.setAttribute('aria-label','Zoom watch face')
  return
 }
 if(!carousel.isConnected){
  zoomWatch.replaceWith(carousel)
  carousel.prepend(zoomWatch)
  view=0
 }
 colour=i-12
 showAura(view)
}
function showAura(n){
 view=(n+4)%4
 carousel.classList.toggle("orangeDialA7",(colour===0 || colour===1 || colour===2) && view===2)
 zoom(false)
 const label=data[12+colour].name+' — '+auraViews[view]
 if(colour>=15)showPrime([1,0,2][colour-15],label,view)
 else if(colour>=12)showTrue(colour-12,label,view)
 else if(colour>=9)showMeridian(colour-9,label,view)
 else if(colour>=6){showKin([1,0,2][colour-6],label,view)}else if(colour>=3){
  liveWatch.stop()
  const k=colour-3
  const left=[84,625,1169][k]
  const front=view===0||view===2
  const file=front?'frontal':view===1?'angle':'wrist'
  const box=front?(view===0?[left,0,532,887]:[left+13,151,506,506]):[512*k+3,0,506,1024]
  const mark=front?inscription('FORGE',left+[260,259,262][k],485,10.5,k===1):''
  face.innerHTML='<svg role="img" aria-label="'+label+'" viewBox="'+box.join(' ')+'" style="aspect-ratio:'+box[2]+'/'+box[3]+'"><image width="'+(front?1774:1536)+'" height="'+(front?887:1024)+'" href="forge-assets/'+file+'.webp"/>'+mark+'</svg>'
  if(front)awakenForge(face.querySelector('svg'),k)
 }else{
 liveWatch.stop()
 if(view===0||view===2){
   const box=view===0?'0 0 1024 1536':'134 309 738 738'
   face.innerHTML='<svg role="img" aria-label="'+label+'" viewBox="'+box+'" style="aspect-ratio:'+(view===0?'2/3':'1')+'"></svg>'
   awakenAura(face.querySelector('svg'),colour)
   if((colour===0 || colour===1 || colour===2) && (view===0 || view===2)){
     const dial=face.querySelector('svg')
     dial.setAttribute('viewBox','0 0 1024 1536')
     if(view===0) dial.style.filter="contrast(1.045) brightness(1.045)"
     dial.insertAdjacentHTML('beforeend',orangeFinishMarkup())
   }
 }else{
 const front=[40,10,6][colour]
 const tile='front-'+colour
 const tileWidth=[600,580,594][colour]
 const [file,w,h,x,y,cw,ch]=[
 [tile,tileWidth,887,front,0,560,887],
 colour===0?['orange-angle-d',1024,1536,0,38,1024,1440]:colour===1?['black-angle-d',1024,1536,0,38,1024,1440]:['blue-angle-d',1024,1536,0,38,1024,1440],
 [tile,tileWidth,887,front+26,145,510,505],
 colour===0?['orange-wrist-final',887,1774,0,0,887,1774]:colour===1?['black-wrist-final',887,1774,0,0,887,1774]:['blue-wrist-final',887,1774,0,0,887,1774]
 ][view]
 face.innerHTML='<svg role="img" aria-label="'+label+'" viewBox="'+[x,y,cw,ch].join(' ')+'" style="aspect-ratio:'+cw+'/'+ch+'"><image width="'+w+'" height="'+h+'" href="aura-assets/'+file+'.webp"/></svg>'
 if(colour===0 && view===1) angleFinish(face.querySelector("svg"))
 if(colour===1 && view===1) blackAngleFinish(face.querySelector("svg"))
 if(colour===2 && view===1) blueAngleFinish(face.querySelector("svg"))
 }
 }
 carousel.dataset.view=view
 zoomWatch.setAttribute('aria-label','Zoom '+label)
 carousel.querySelectorAll('.viewNav button').forEach((b,j)=>b.setAttribute('aria-pressed',j===view))
 carousel.querySelector('.viewNav span').textContent=auraViews[view]
}
carousel.querySelector('.prev').onclick=()=>showAura(view-1)
carousel.querySelector('.next').onclick=()=>showAura(view+1)
carousel.querySelectorAll('.viewNav button').forEach((b,i)=>b.onclick=()=>showAura(i))
carousel.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showAura(view+(e.key==='ArrowRight'?1:-1))}
 if(e.key==='Escape')zoom(false)
}
let startPoint,swiped=false
carousel.addEventListener('pointerdown',e=>{startPoint=e;swiped=false})
carousel.addEventListener('pointerup',e=>{
 if(!startPoint||e.pointerId!==startPoint.pointerId)return
 const dx=e.clientX-startPoint.clientX
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(e.clientY-startPoint.clientY)){
  swiped=true;showAura(view+(dx<0?1:-1))
 }
 startPoint=null
})
carousel.addEventListener('click',e=>{if(swiped&&e.detail){e.stopPropagation();swiped=false}},true)

function showKin(k,label,v){
 liveWatch.stop()
 const city=v===0||v===2
 const box=['0 0 1774 887','3 0 506 1024','633 156 490 490','3 80 506 850'][v]
 const photo=city?'london':(v===1?'angle':'wrist')+k
 const tint=city?kinTint(k):""
 const light=v===0?`<g class="kinLight" fill="none" stroke="#ffe0a5" stroke-width="2.6" stroke-linecap="round">
 <path pathLength="100" d="M662 393 L535 408 L345 338"/>
 <path pathLength="100" d="M1108 412 L1313 447 L1514 400"/></g>`:''
 face.innerHTML=`<svg role="img" aria-label="${label}" viewBox="${box}" preserveAspectRatio="xMidYMid ${v===0?'slice':'meet'}" style="aspect-ratio:${box.split(' ').slice(2).join('/')}">
 <image id="kinPhoto" width="${city?1774:512}" height="${city?887:1024}" href="kin-assets/${photo}.webp"/>${tint}${light}</svg>`
 if(city)awakenKin(face.querySelector("svg"),k)
}

function kinTones(k){
 return k===1?['0 .038 .1 .36 1','0 .115 .27 .5 1','0 .22 .43 .65 1']:['0 .185 .39 .65 1','0 .205 .43 .68 1','0 .095 .23 .52 1']
}
function kinTint(k){
 const tones=kinTones(k)
 return k?`<defs>
 <clipPath id="kinFinish">
 <path d="M872 224 C927 224 974 227 1002 255 C1031 284 1046 336 1046 394 C1046 452 1035 505 1002 537 C973 566 928 571 873 571 C816 571 770 565 741 535 C712 505 698 451 698 394 C698 334 714 285 744 255 C773 227 816 224 872 224Z"/>
 <path d="M767 202 Q765 30 799 24 H987 Q1011 24 1020 177 L983 167 L981 202 Q876 176 767 202Z M765 592 Q874 622 984 592 L986 635 L1004 627 L1016 586 Q1011 813 990 838 H800 Q764 837 765 592Z"/>
 </clipPath>
 <filter id="kinTone" color-interpolation-filters="sRGB"><feComponentTransfer>
 ${tones.map((t,i)=>'<feFunc'+'RGB'[i]+' type="table" tableValues="'+t+'"/>').join('')}
 </feComponentTransfer></filter></defs>
 <use href="#kinPhoto" clip-path="url(#kinFinish)" filter="url(#kinTone)"/>`:''
}
function showMeridian(k,label,v){
 if(v===0 && window.meridianAwake)return window.meridianAwake(face,k,label)
 const x=[340,865,1389][k]
 const original=gmtWatch(21+k,true)
 const box=(coords,content)=>`<svg role="img" aria-label="${label}" viewBox="${coords.join(' ')}" style="aspect-ratio:${coords[2]}/${coords[3]}">${content}</svg>`
 if(v===0){
  face.innerHTML=box([[91,614,1139][k],0,526,887],'<defs>'+merClipMarkup()+'</defs>'+original)
  return
 }
 if(v===2){face.innerHTML=box([x-242,150,484,484],original);return}
 const wrist=v===3
 const cx=wrist?[256,766,1278][k]:[746,255,1239][k]
 const cy=wrist?465:450
 const [rx,ry]=wrist?[163,163]:[144,151]
 const dial=`<defs><clipPath id="merDial"><circle cx="${x}" cy="392" r="181"/></clipPath></defs>
 <g transform="translate(${cx} ${cy}) ${wrist?'':'skewX(-6)'} scale(${rx/181} ${ry/181}) translate(${-x} -392)" clip-path="url(#merDial)">${original}</g>`
 face.innerHTML=box(wrist?[512*k+3,0,506,1024]:[cx-219,84,465,800],
 `<image width="1536" height="1024" href="meridian-assets/${wrist?'wrist':'trio'}.webp"/>${dial}`)
}

function merClipMarkup(){return `<clipPath id="merShape" clipPathUnits="objectBoundingBox"><path transform="scale(.00190114 .0011274)" d="M153 150 Q164 65 181 46 Q195 22 280 23 Q365 22 378 44 Q394 71 399 151 Q415 153 413 212 L403 218 Q449 292 456 364 Q489 350 489 399 Q489 445 456 435 Q447 510 409 565 Q396 823 369 829 Q350 847 191 836 Q155 832 140 656 L118 648 L85 535 Q-9 395 84 249 Q116 197 131 157Z"/></clipPath>`}

function showTrue(k,label,v,target=face,clock=liveWatch){
 clock.stop()
 const x=[808,308,1329][k]
 const panel=[1,0,2][k]
 let art,box
 if(v===1||v===3){
  box=[512*panel+3,64,506,896]
  art='<image href="true-assets/'+(v===1?'angle':'wrist')+'.webp" width="1536" height="1024"/>'
 }else{
  box=v===0?[x-275,28,550,830]:[x-221,166,442,442]
  const mark=inscription(data[24+k].name.toUpperCase(),x,446,9.5,k===0)
  art=`<defs><clipPath id="trueOutline"><path transform="translate(${x-808} 0)" clip-rule="evenodd" d="M731 154 Q745 74 789 72 L940 74 Q979 74 995 198 L1007 202 L1012 254 L1009 260 L1013 279 L1019 282 L1022 329 L1014 332 L1017 359 L1030 360 Q1049 374 1034 425 L1016 430 L1013 489 L1002 497 Q976 786 926 788 L762 788 Q717 789 699 616 L675 603 L638 471 Q597 370 638 291 L704 168 Z M918 157 Q952 19 983 209 L959 211 L945 169 Z M702 556 L702 576 L743 572 Z"/></clipPath></defs><image clip-path="url(#trueOutline)" href="true-trio.webp" width="1683" height="935"/>${mark}`
 }
 target.innerHTML=`<svg role="img" aria-label="${label}" viewBox="${box.join(' ')}" style="aspect-ratio:${box[2]}/${box[3]}">${art}</svg>`
 if(v===0)awakenTrue(target.querySelector("svg"),k,x,clock)
}

const primeMobile=matchMedia('(max-width:760px)')
primeMobile.addEventListener('change',()=>{
 if(carousel.isConnected&&detail.classList.contains('prime')&&view===0)showAura(0)
})
function showPrime(k,label,v,target=face,clock=liveWatch){
 const closing=target!==face
 clock.stop()
 const ink=k===0
 const x=[512,766,1267][k],y=ink?616:383
 const side=ink?824:494
 const box=v===2?[x-side/2,y-side/2,side,side]:ink?[85,-28,854,1570]:[x-250,-15,500,960]
 const source=ink?'prime-ink-master.webp':'prime-refined.webp'
 let art
 if(v===1||v===3){
  box.splice(0,4,k*512+2,v===1?35:70,508,v===1?924:865)
  art='<image href="prime-'+(v===1?'angle':'wrist')+'.webp" width="1536" height="1024"/>'
 }else{
  const scale=ink?1:0.606
  art=`<defs><clipPath id="primeCase" clipPathUnits="userSpaceOnUse"
   transform="translate(${x} ${y}) scale(${scale}) translate(-512 -616)">
    <ellipse cx="508" cy="619" rx="352" ry="350"/>
    <path d="M241 377 L283 235 L314 224 Q333 61 378 46 Q516 7 649 46 Q700 60 713 216 L740 235 L778 385 L763 866 L733 1012 L699 1039 Q680 1450 619 1490 Q512 1526 399 1490 Q341 1450 320 1035 L290 1013 L248 855Z"/>
    <rect x="849" y="571" width="62" height="103" rx="21"/>
   </clipPath></defs>
   <image clip-path="url(#primeCase)" href="${source}" width="${ink?1024:1536}" height="${ink?1536:1024}"/>`
 }
 if(v===0){
  if(closing||primeMobile.matches){
   target.innerHTML=`<svg role="img" aria-label="${label}" viewBox="0 0 1000 1000">
    ${closing?'':'<image href="prime-room-mobile.webp" width="1000" height="1000"/>'}
    <defs><radialGradient id="deskShadow"><stop stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="500" cy="905" rx="${closing?228:196}" ry="${closing?39:24}" fill="url(#deskShadow)"/>
    <g transform="translate(500 478) scale(${ink?.48:.785}) translate(${-x} ${-y})">${art}</g>
   </svg>`
   awakenPrime(target.querySelector("svg"),k,true,clock)
   return
  }
  // Preserve the approved room and its reflection at a common scale across finishes.
  const variant=ink?'':`<g transform="translate(932 370) scale(.715 .704) translate(${-x} -383)">${art}</g>`
  target.innerHTML=`<svg role="img" aria-label="${label}" viewBox="0 0 1860 845" preserveAspectRatio="xMidYMid slice"><image href="prime-boardroom.webp" width="1860" height="845"/>${variant}</svg>`
  awakenPrime(target.querySelector("svg"),k,false)
  return
 }
 target.innerHTML=`<svg role="img" aria-label="${label}" viewBox="${box.join(' ')}" style="aspect-ratio:${box[2]}/${box[3]}">${art}</svg>`
}

// Static metal finish over the live Aura Orange dial.
function orangeFinishMarkup(){return `<g id="orangeA7-studioLight">
<defs>

<linearGradient id="orangeA7-polish">
<stop offset="0" stop-color="#fafcff">
</stop>
<stop offset="0.2" stop-color="#303236">
</stop>
<stop offset="0.4" stop-color="#c1c4c7">
</stop>
<stop offset="0.6" stop-color="#383a3e">
</stop>
<stop offset="0.8" stop-color="#ffffff">
</stop>
<stop offset="1" stop-color="#36383b">
</stop>
</linearGradient>

<linearGradient id="orangeA7-glass" x2=".84" y2=".55">
<stop stop-color="#fff" stop-opacity=".18">
</stop>
<stop offset=".48" stop-color="#fff" stop-opacity="0">
</stop>
<stop offset="1" stop-color="#ffbd7c" stop-opacity=".032">
</stop>
</linearGradient>
<mask id="orangeA7-outer">
<path fill="white" d="M454 389H876L1149 697V1087L884 1388H436L168 1090Q143 900 169 698Z">
</path>
<ellipse cx="660" cy="892" rx="445" ry="454" fill="black">
</ellipse>
</mask>
</defs>
<g transform="scale(.7522)">
<defs>
<clipPath id="orangeA7-stud7">
<circle r="32">
</circle>
</clipPath>
<pattern id="orangeA7-metal7" patternUnits="userSpaceOnUse" width="262" height="82" patternTransform="translate(0 0) rotate(0)">
<g transform="translate(0 0) scale(1 1)">
<svg width="131.3" height="41.3" viewBox="12 83 207 62" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 82) scale(1 -1)">
<svg width="131.3" height="41.3" viewBox="12 83 207 62" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(262 0) scale(-1 1)">
<svg width="131.3" height="41.3" viewBox="12 83 207 62" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(262 82) scale(-1 -1)">
<svg width="131.3" height="41.3" viewBox="12 83 207 62" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
<pattern id="orangeA7-low7" patternUnits="userSpaceOnUse" width="700" height="64" patternTransform="translate(534 1388) rotate(0)">
<g transform="translate(0 0) scale(1 1)">
<svg width="350.3" height="32.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 64) scale(1 -1)">
<svg width="350.3" height="32.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(700 0) scale(-1 1)">
<svg width="350.3" height="32.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(700 64) scale(-1 -1)">
<svg width="350.3" height="32.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
<pattern id="orangeA7-top7" patternUnits="userSpaceOnUse" width="890" height="56" patternTransform="translate(440 364) rotate(0)">
<g transform="translate(0 0) scale(1 1)">
<svg width="445.3" height="28.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 56) scale(1 -1)">
<svg width="445.3" height="28.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(890 0) scale(-1 1)">
<svg width="445.3" height="28.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(890 56) scale(-1 -1)">
<svg width="445.3" height="28.3" viewBox="4 152 302 37" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
<pattern id="orangeA7-angle70" patternUnits="userSpaceOnUse" width="896" height="60" patternTransform="translate(884 1388) rotate(-48)">
<g transform="translate(0 0) scale(1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 60) scale(1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 0) scale(-1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 60) scale(-1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
<pattern id="orangeA7-angle71" patternUnits="userSpaceOnUse" width="896" height="60" patternTransform="translate(168 1090) rotate(48)">
<g transform="translate(0 0) scale(1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 60) scale(1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 0) scale(-1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 60) scale(-1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
<pattern id="orangeA7-angle72" patternUnits="userSpaceOnUse" width="896" height="60" patternTransform="translate(141 698) rotate(-48)">
<g transform="translate(0 0) scale(1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 60) scale(1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 0) scale(-1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 60) scale(-1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
<pattern id="orangeA7-angle73" patternUnits="userSpaceOnUse" width="896" height="60" patternTransform="translate(876 389) rotate(48)">
<g transform="translate(0 0) scale(1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(0 60) scale(1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 0) scale(-1 1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
<g transform="translate(896 60) scale(-1 -1)">
<svg width="448.3" height="30.3" viewBox="4 152 302 36" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</pattern>
</defs>
<defs>
<linearGradient id="orangeA7-flank6">
<stop offset="0" stop-color="#151516">
</stop>
<stop offset="0.14285714285714285" stop-color="#464647">
</stop>
<stop offset="0.2857142857142857" stop-color="#93928f">
</stop>
<stop offset="0.42857142857142855" stop-color="#464648">
</stop>
<stop offset="0.5714285714285714" stop-color="#232326">
</stop>
<stop offset="0.7142857142857143" stop-color="#313133">
</stop>
<stop offset="0.8571428571428571" stop-color="#5e5d5b">
</stop>
<stop offset="1" stop-color="#232324">
</stop>
</linearGradient>
<linearGradient id="orangeA7-shadow6" gradientUnits="userSpaceOnUse" x1="0" y1="1409" x2="0" y2="1462">
<stop stop-color="#000" stop-opacity=".92">
</stop>
<stop offset=".43" stop-color="#000" stop-opacity=".56">
</stop>
<stop offset="1" stop-color="#eee" stop-opacity=".15">
</stop>
</linearGradient>
<linearGradient id="orangeA7-top6" x2="0" y2="1">
<stop stop-color="#080808" stop-opacity=".48">
</stop>
<stop offset=".55" stop-color="#aaa" stop-opacity=".17">
</stop>
<stop offset=".99" stop-color="#090909" stop-opacity=".88">
</stop>
</linearGradient>
</defs>
<defs>
<linearGradient id="orangeA7-wash5">
<stop offset="0" stop-color="#26272a">
</stop>
<stop offset="0.16666666666666666" stop-color="#414143">
</stop>
<stop offset="0.3333333333333333" stop-color="#252527">
</stop>
<stop offset="0.5" stop-color="#363638">
</stop>
<stop offset="0.6666666666666666" stop-color="#232325">
</stop>
<stop offset="0.8333333333333334" stop-color="#414143">
</stop>
<stop offset="1" stop-color="#292a2c">
</stop>
</linearGradient>
</defs>
<defs>



</defs>
<defs>


</defs>
<path d="M371 311H436V331H895V309H961L994 399H922L889 366H440L406 399H337Z" fill="url(#orangeA7-metal7)">
</path>
<path d="M371 311H436V331H895V309H961L994 399H922L889 366H440L406 399H337Z" fill="url(#orangeA7-top6)" opacity="0.87">
</path>
<path d="M337 401H404L237 578Z M923 401H994L1054 533Z" fill="url(#orangeA7-metal7)">
</path>
<path d="M337 401H404L237 578Z M923 401H994L1054 533Z" fill="url(#orangeA7-shadow6)" opacity="0.62">
</path>
<path d="M224 1197L424 1418H897L1085 1202L982 1460H342Z" fill="url(#orangeA7-metal7)">
</path>
<path d="M224 1197L424 1418H897L1085 1202L982 1460H342Z" fill="url(#orangeA7-shadow6)" opacity="0.62">
</path>
<path d="M343 1463H981L953 1540H904V1489H405V1540H372Z" fill="url(#orangeA7-metal7)">
</path>
<path d="M343 1463H981L953 1540H904V1489H405V1540H372Z" fill="url(#orangeA7-top6)" opacity="0.87">
</path>
<path d="M1175 725L1238 758L1248 783L1179 797Q1157 802 1158 835L1150 698Z" fill="url(#orangeA7-metal7)">
</path>
<path d="M1175 725L1238 758L1248 783L1179 797Q1157 802 1158 835L1150 698Z" fill="url(#orangeA7-flank6)" opacity="0.47">
</path>
<rect width="1360" height="1550" fill="url(#orangeA7-metal7)" opacity="1" mask="url(#orangeA7-outer)">
</rect>
<rect width="1360" height="1550" fill="url(#orangeA7-wash5)" opacity=".34" mask="url(#orangeA7-outer)">
</rect>
<ellipse cx="660" cy="892" rx="444" ry="453" fill="url(#orangeA7-glass)" stroke="url(#orangeA7-polish)" stroke-width="2">
</ellipse>
<g transform="translate(479 432) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(859 432) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(212 706) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(1110 706) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(212 1087) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(1109 1087) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(460 1344) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<g transform="translate(862 1344) rotate(45)">
<g clip-path="url(#orangeA7-stud7)" transform="rotate(-45)">
<g transform="translate(-32 -32)">
<svg width="64" height="64" viewBox="229 27 100 100" overflow="hidden" preserveAspectRatio="none">
<image href="aura-assets/orange-macro-strap.webp" width="600" height="800">
</image>
</svg>
</g>
</g>
<circle r="32" fill="none" stroke="#8c8985" stroke-width=".7">
</circle>
</g>
<path d="M440 366H889L876 389H454Z" fill="url(#orangeA7-top7)" opacity="1">
</path>
<path d="M440 366H889L876 389H454Z" fill="url(#orangeA7-flank6)" stroke="none" stroke-opacity=".61" stroke-width="1" opacity=".16">
</path>
<path d="M436 1388H884L897 1418H424Z" fill="url(#orangeA7-low7)" opacity="1">
</path>
<path d="M436 1388H884L897 1418H424Z" fill="url(#orangeA7-flank6)" stroke="none" stroke-opacity=".61" stroke-width="1" opacity=".16">
</path>
<path d="M440 366L454 389L169 698H141Z" fill="url(#orangeA7-angle72)" opacity="1">
</path>
<path d="M440 366L454 389L169 698H141Z" fill="url(#orangeA7-flank6)" stroke="none" stroke-opacity=".61" stroke-width="1" opacity=".16">
</path>
<path d="M876 389L889 366L1173 697H1149Z" fill="url(#orangeA7-angle73)" opacity="1">
</path>
<path d="M876 389L889 366L1173 697H1149Z" fill="url(#orangeA7-flank6)" stroke="none" stroke-opacity=".61" stroke-width="1" opacity=".16">
</path>
<path d="M168 1090L436 1388L424 1418L141 1101Z" fill="url(#orangeA7-angle71)" opacity="1">
</path>
<path d="M168 1090L436 1388L424 1418L141 1101Z" fill="url(#orangeA7-flank6)" stroke="none" stroke-opacity=".61" stroke-width="1" opacity=".16">
</path>
<path d="M884 1388L1149 1087L1175 1094L897 1418Z" fill="url(#orangeA7-angle70)" opacity="1">
</path>
<path d="M884 1388L1149 1087L1175 1094L897 1418Z" fill="url(#orangeA7-flank6)" stroke="none" stroke-opacity=".61" stroke-width="1" opacity=".16">
</path>
<path d="M454 389H876L1149 697V1087L884 1388H436L168 1090Q143 900 169 698Z" stroke="#ebe8e4" stroke-opacity=".72" stroke-width="1.55" fill="none">
</path>
<path d="M1149 1087L1175 1094M884 1388L897 1418M436 1388L424 1418M168 1090L141 1101M169 698H141M454 389L440 366M876 389L889 366M1149 697H1173" fill="none" stroke="#aaa" stroke-width=".75">
</path>
<path d="M1175 1094L897 1418L897 1426L1175 1101Z" fill="#101010">
</path>
<defs>
<linearGradient id="orangeA7-guard3">
<stop stop-color="#19191b">
</stop>
<stop offset=".42" stop-color="#474749">
</stop>
<stop offset=".89" stop-color="#343436">
</stop>
<stop offset="1" stop-color="#777779">
</stop>
</linearGradient>
</defs>
<path id="orangeA7-shoulder3" d="M1159 995Q1162 1009 1179 1014L1238 1030L1246 1042V1063L1238 1062L1175 1094L1150 1087Z" fill="url(#orangeA7-guard3)">
</path>
<path d="M1159 995Q1162 1009 1179 1014L1238 1030L1246 1042V1063L1238 1062L1175 1094L1150 1087Z" fill="url(#orangeA7-metal7)" opacity=".72">
</path>
<path d="M1175 1094L1238 1062L1246 1064" stroke="#929292" stroke-width="1" fill="none">
</path>
<path d="M440 366H889L1173 697M1175 1094L897 1418H424L141 1101M141 698L440 366" fill="none" stroke="#aaa" stroke-width="1.3" opacity=".55">
</path>
</g>
</g>`}
function angleFinish(s){
 const master=document.createElementNS(s.namespaceURI,'svg')
 master.innerHTML=orangeFinishMarkup()
 const grain=master.querySelector('#orangeA7-metal7')
 grain.setAttribute('patternTransform','scale(.69 .71) skewX(-1)')
 const screw=master.querySelector('g[clip-path="url(#orangeA7-stud7)"]').cloneNode(true)
 screw.removeAttribute('transform')
 const flat='M336 375L598 374Q696 487 754 581L752 828L584 1011L314 1006L160 815Q131 692 161 570Q243 466 336 375Z'
 const panels=[flat,'M314 317L360 316L355 338H635L642 315H685V378L634 379L612 355L335 357L305 382H269Z','M205 900L309 1033L596 1036L718 912L651 1049L266 1047Z','M266 1050L650 1052L647 1109L601 1108L596 1071L330 1069L332 1107L286 1105Z','M779 582L793 596L830 617V632Q786 640 786 661V754Q786 773 829 784V800L780 827Z']
 const studs=[[351,405],[586,405],[184,581],[729,584],[187,815],[725,828],[327,978],[572,982]]
 let base=s.querySelector('image').cloneNode(true)
 base.setAttribute('filter','url(#fineAngle)')
 s.insertAdjacentHTML('beforeend',`<g id="angleHD"><defs>${grain.outerHTML}${master.querySelector('#orangeA7-stud7').outerHTML}
 <filter id="fineAngle" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.3 1.4"/></filter>
 <mask id="planeAngle"><path d="${panels.join(' ')}" fill="white"/><path d="M456 409C314 409 186 548 186 696C186 854 311 982 455 982C604 982 724 855 724 696C724 538 610 409 456 409Z" fill="black"/>${studs.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="19" fill="black"/>`).join('')}</mask></defs>
 <g mask="url(#planeAngle)">${base.outerHTML}<rect width="1024" height="1536" fill="url(#orangeA7-metal7)" opacity=".54"/></g>
 <path d="${flat}" fill="none" stroke="#ece6de" stroke-width="1.2" opacity=".36"/>
 ${studs.map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.59 .625)">${screw.outerHTML}<circle r="32" fill="none" stroke="#aaa59d" stroke-width="1.1"/></g>`).join('')}</g>`)
}
function blackAngleFinish(s){
 const master=document.createElementNS(s.namespaceURI,'svg')
 master.innerHTML=orangeFinishMarkup()
 const grain=master.querySelector('#orangeA7-metal7')
 grain.setAttribute('patternTransform','scale(.69 .71) skewX(-1)')
 const screw=master.querySelector('g[clip-path="url(#orangeA7-stud7)"]').cloneNode(true)
 screw.removeAttribute('transform')
 const flat='M336 375L598 374Q696 487 754 581L753 827L587 1009L316 1005L160 814Q131 692 161 570Q243 466 336 375Z'
 const panels=[flat,'M314 317L360 316L355 338H635L642 315H685V378L634 379L612 355L335 357L305 382H269Z','M205 900L309 1033L596 1036L718 912L651 1048L266 1046Z','M266 1050L650 1052L647 1106L601 1105L596 1070L330 1069L332 1104L286 1105Z','M779 582L793 596L830 617V632Q786 640 786 661V754Q786 773 829 784V800L780 827Z']
 const studs=[[351,405],[586,405],[184,581],[729,584],[188,814],[726,826],[329,977],[575,980]]
 let base=s.querySelector('image').cloneNode(true)
 base.setAttribute('filter','url(#fineAngle)')
 s.insertAdjacentHTML('beforeend',`<g id="angleHD"><defs>${grain.outerHTML}${master.querySelector('#orangeA7-stud7').outerHTML}
 <filter id="fineAngle" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.3 1.4"/></filter>
 <mask id="planeAngle"><path d="${panels.join(' ')}" fill="white"/><path d="M456 410C314 410 186 548 186 696C186 854 311 980 456 980C604 980 724 855 724 696C724 538 610 410 456 410Z" fill="black"/>${studs.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="19" fill="black"/>`).join('')}</mask></defs>
 <g mask="url(#planeAngle)">${base.outerHTML}<rect width="1024" height="1536" fill="url(#orangeA7-metal7)" opacity=".54"/></g>
 <path d="${flat}" fill="none" stroke="#ece6de" stroke-width="1.2" opacity=".36"/>
 ${studs.map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.59 .625)">${screw.outerHTML}<circle r="32" fill="none" stroke="#aaa59d" stroke-width="1.1"/></g>`).join('')}</g>`)
}
function blueAngleFinish(s){
 const master=document.createElementNS(s.namespaceURI,'svg')
 master.innerHTML=orangeFinishMarkup()
 const grain=master.querySelector('#orangeA7-metal7')
 grain.setAttribute('patternTransform','scale(.69 .71) skewX(-1)')
 const screw=master.querySelector('g[clip-path="url(#orangeA7-stud7)"]').cloneNode(true)
 screw.removeAttribute('transform')
 const flat='M336 375L598 374Q696 487 754 581L753 827L587 1009L316 1005L160 814Q131 692 161 570Q243 466 336 375Z'
 const panels=[flat,'M314 317L360 316L354 337H634L642 315H685V378L634 379L612 355L335 357L305 382H269Z','M205 900L309 1033L596 1036L718 912L651 1048L266 1046Z','M266 1050L650 1052L647 1106L601 1105L596 1070L330 1069L332 1104L286 1105Z','M779 582L793 596L830 617V632Q786 640 786 661V754Q786 773 829 784V800L780 827Z']
 const studs=[[351,405],[586,405],[184,580],[729,584],[188,814],[726,826],[328,976],[575,980]]
 let base=s.querySelector('image').cloneNode(true)
 base.setAttribute('filter','url(#fineAngle)')
 s.insertAdjacentHTML('beforeend',`<g id="angleHD"><defs>${grain.outerHTML}${master.querySelector('#orangeA7-stud7').outerHTML}
 <filter id="fineAngle" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.3 1.4"/></filter>
 <mask id="planeAngle"><path d="${panels.join(' ')}" fill="white"/><path d="M456 410C314 410 186 548 186 696C186 854 311 980 456 980C604 980 724 855 724 696C724 538 610 410 456 410Z" fill="black"/>${studs.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="19" fill="black"/>`).join('')}</mask></defs>
 <g mask="url(#planeAngle)">${base.outerHTML}<rect width="1024" height="1536" fill="url(#orangeA7-metal7)" opacity=".54"/></g>
 <path d="${flat}" fill="none" stroke="#ece6de" stroke-width="1.2" opacity=".36"/>
 ${studs.map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.59 .625)">${screw.outerHTML}<circle r="32" fill="none" stroke="#aaa59d" stroke-width="1.1"/></g>`).join('')}</g>`)
}
