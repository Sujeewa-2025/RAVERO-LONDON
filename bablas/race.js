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
