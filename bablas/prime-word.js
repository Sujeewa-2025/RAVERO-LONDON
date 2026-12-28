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
