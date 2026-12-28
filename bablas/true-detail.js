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
 <g clip-path="url(#outline)"><image href="true-trio.webp" width="1683" height="935" y="-381"/></g>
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
  nearby=true
  observer.disconnect()
  sync()
 },{rootMargin:'1200px 0px'}).observe(host)
 new MutationObserver(sync).observe(source,{attributes:true,attributeFilter:['data-finish']})
 sync()
 new IntersectionObserver(([e],observer)=>{if(e.isIntersecting){q("article").classList.add("shown");observer.disconnect()}}).observe(host)
})()
