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
