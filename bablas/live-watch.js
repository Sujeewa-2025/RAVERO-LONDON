// Local civil time. Collection renderers own the artwork and hand geometry.
function createLiveWatch(family){
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let dispose
 function stop(reset=false){
  dispose?.()
  dispose=null
  if(reset)family=null
 }
 function mount(svg,key,draw){
  stop()
  let timer,frame,visible=false
  function cancel(){clearTimeout(timer);cancelAnimationFrame(frame)}
  function time(d){
   const seconds=d.getSeconds(), minutes=d.getMinutes()+seconds/60
   return [(d.getHours()%12+minutes/60)*30,minutes*6,seconds*6]
  }
  function update(){
   cancel()
   if(!svg.isConnected)return cleanup()
   if(document.hidden||!visible)return
   const now=new Date()
   if(key!==family&&!motion.matches){
    family=key
    const start=key==='aura'?[304.766667,57.2,192]:[304.5,54,216], begin=performance.now()+1500
    const end=time(new Date(now.getTime()+3400))
    const delta=end.map((a,i)=>(a-start[i]+540)%360-180)
    draw(start,now,0)
    function animate(t){
     if(!svg.isConnected)return cleanup()
     const p=Math.max(0,(t-begin)/1900)
     if(p>=1)return update()
     draw(start.map((a,i)=>a+delta[i]*p*p*p*(10+p*(6*p-15))),now,p*p*p*(10+p*(6*p-15)))
     frame=requestAnimationFrame(animate)
    }
    timer=setTimeout(()=>frame=requestAnimationFrame(animate),1500)
   }else{
    family=key
    draw(time(now),now)
    timer=setTimeout(update,1005-now.getMilliseconds())
   }
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
  function cleanup(){
   cancel();observer.disconnect()
   document.removeEventListener('visibilitychange',update)
   motion.removeEventListener('change',update)
  }
  dispose=cleanup
  document.addEventListener('visibilitychange',update)
  motion.addEventListener('change',update)
  observer.observe(svg)
 }
 return {mount,stop}
}
window.liveWatch=createLiveWatch()

function awakenTrue(svg,k,x,clock=liveWatch){
 const sand=k===0, y=381, dateX=[915,415,1442][k]
 const ink=sand?'#302114':'#181819', metal=sand?'#94734e':'#aaa9a7'
 const layer=document.createElementNS(svg.namespaceURI,'g')
 layer.innerHTML=`
 <defs><linearGradient id="trMetal"><stop stop-color="${ink}"/><stop offset=".26" stop-color="${metal}"/><stop offset=".51" stop-color="${sand?'#be9b70':'#eee'}"/><stop offset="1" stop-color="${ink}"/></linearGradient></defs>
 <image href="true-assets/clean-${["sand","stone","onyx"][k]}.png" x="${[808,308,1334][k]-152}" y="230" width="304" height="304"/>
 <rect x="${dateX-13}" y="375" width="26" height="22" fill="${['#e7c79f','#b2b1ae','#c7c7c7'][k]}"/>
 <text x="${dateX}" y="394" text-anchor="middle" style="font:600 19px Arial;letter-spacing:-.6px;fill:#141311"></text>
 <g transform="translate(${x} ${y})">
 ${[89,136].map((len,i)=>`<g data-hand=""><path d="M-6 3V-${len-12}L0 -${len} 6 -${len-12}V3Z" fill="url(#trMetal)" stroke="${ink}" stroke-width="1.4"/><path d="M-3 -14V-${len-13}L0 -${len-7} 3 -${len-13}V-14Z" fill="${sand?'#e5d1af':'#d8d7d3'}"/></g>`).join('')}
 <circle r="10" fill="url(#trMetal)" stroke="${ink}" stroke-width="2"/>
 <g data-hand=""><path d="${sand?"M0 -150L1.3 0 3 29H-3L-1.3 0Z":"M0 -150L1.3 -146 1.65 0 3 29H-3L-1.65 0 -1.3 -146Z"}" fill="${sand?ink:'#f4f3ef'}" stroke="${ink}" stroke-width="${sand ? .55 : .8}"/></g>
 <circle r="5" fill="${ink}" stroke="${metal}"/><circle r="2" fill="url(#trMetal)"/></g>`
 svg.append(layer)
 const hands=layer.querySelectorAll('[data-hand]'),date=layer.querySelector('text')
 clock.mount(svg,'true',(angles,d)=>{
  hands.forEach((el,i)=>el.setAttribute('transform','rotate('+angles[i]+')'))
  if(date.textContent!==String(d.getDate()))date.textContent=d.getDate()
 })
}

// Prime's artwork has a common 190-unit dial radius in local coordinates.
function awakenPrime(svg,k,mobile,clock=liveWatch){
 const light=k===2, ink=k===0
 const base=['#000','#000719','#f4ebdc'][k]
 const layer=document.createElementNS(svg.namespaceURI,'g')
 const transform=mobile
  ? ink?'translate(500 478) scale(.79)':`translate(${500-(light?1.57:.785)} 477.215) scale(.785)`
  : ink?'translate(931 369) scale(.699 .713)':`translate(${932-(light?1.43:.715)} 369.296) scale(.715 .704)`
 layer.setAttribute('transform',transform)
 const dx=ink?3:2.5,dy=ink?112:110
 layer.innerHTML=`<defs>
 <linearGradient id="primeSilver"><stop stop-color="#777"/><stop offset=".49" stop-color="#ddd"/><stop offset=".51" stop-color="#fff"/><stop offset="1" stop-color="#aaa"/></linearGradient>
 <filter id="primeBlend" color-interpolation-filters="sRGB" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
 </defs>
 <g fill="${base}" stroke="${base}" stroke-width="6" filter="url(#primeBlend)">
 <path d="M-96 -67L-6 -7 14 -35 23 -29 134 -103 140 -95 20 6 24 23 -7 26 -24 15 -92 -51Z M-8 -7L10 4 -90 151 -102 147Z"/>
 </g>
 <path fill="none" stroke="${base}" stroke-width="7" d="M-94 -64L0 -4 135 -99M-94 -65L0 -14M0 0L-96 148M0 0L17 -29"/>
 <rect x="-94" y="106" width="36" height="39" fill="${base}"/>
 <path d="M-86 108H-65V110L-78 139H-82L-68 112H-81Q-85 112 -87 117Z" fill="${light?'#171515':'url(#primeSilver)'}"/>
 <rect x="${dx-13.5}" y="${dy-13}" width="27" height="26" fill="${base}"/>
 <text x="${dx}" y="${dy+8}" text-anchor="middle" style="font:22px Georgia,serif;fill:${light?'#111':'white'};letter-spacing:-.6px"></text>
 ${[112,166].map(len=>`<g data-hand=""><path fill="url(#primeSilver)" stroke="#292727" stroke-width="1.3" d="M0 -${len}L10 3 0 24 -10 3Z"/></g>`).join('')}
 <circle r="11" fill="url(#primeSilver)" stroke="#555"/>
 <g data-hand=""><path d="M-1.5 -174H1.5L2 0 3 33H-3L-2 0Z" fill="#f5f5f5" stroke="#363536" stroke-width="1"/></g>
 <circle r="6" fill="url(#primeSilver)"/><circle r="2.5" fill="#272727"/>`
 svg.append(layer)
 const hands=layer.querySelectorAll('[data-hand]'),date=layer.querySelector('text')
 clock.mount(svg,'prime',(angles,d)=>{
  hands.forEach((hand,i)=>hand.setAttribute('transform','rotate('+angles[i]+')'))
  if(date.textContent!==String(d.getDate()))date.textContent=d.getDate()
 })
}
