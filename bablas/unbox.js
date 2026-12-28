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
