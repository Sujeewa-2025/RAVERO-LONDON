// Measure all pinned sections before committing any frame styles.
const auraScroll=(()=>{
 const scenes=[]
 const measurements=[]
 // Keep a lead-in for fast swipes. Recheck all scenes on large jumps and layout changes.
 const distant=new WeakSet()
 const proximity=window.IntersectionObserver&&new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(isIntersecting)distant.delete(target)
   else distant.add(target)
  }
  schedule()
 },{rootMargin:'600px 0px'})
 let lastY,refresh=true
 function invalidate(){refresh=true;schedule()}
 let queued=false
 function flush(){
  queued=false
  if(detail.hidden||!detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime'))return
  const writes=[]
  const mineral=detail.classList.contains('mineral')
  const prime=detail.classList.contains('prime')
  const cached=prime||mineral||detail.classList.contains('meridian')
  const kin=detail.classList.contains('kin')
  const forge=detail.classList.contains('forgePage')
  const y=scrollY
  const nearbyOnly=(kin||cached)&&!refresh&&Math.abs(y-lastY)<500
  lastY=(kin||cached)?y:undefined
  refresh=false
  for(const measure of measurements)writes.push(measure())
  for(const s of scenes){
   if(s.prime!==prime||s.mineral!==mineral||s.cached!==cached||s.kin!==kin||s.forge!==forge)continue
   const staticMode=s.still.matches
   if(staticMode&&s.mode===true)continue
   if(nearbyOnly&&s.mode===staticMode&&distant.has(s.root))continue
   const box=s.root.getBoundingClientRect()
   if(!box.height)continue
   const outside=box.bottom<0||box.top>innerHeight
   if(s.mode===staticMode&&outside)continue
   if(cached&&(!s.pinHeight||!nearbyOnly||s.mode!==staticMode))s.pinHeight=s.pin.offsetHeight
   const distance=Math.max(1,box.height-(cached?s.pinHeight:s.pin.offsetHeight))
   const progress=Math.max(0,Math.min(1,-box.top/distance))
   if(s.mode===staticMode&&s.progress===progress)continue
   s.mode=staticMode
   s.progress=progress
   writes.push(()=>s.draw(box,distance))
  }
  for(const write of writes)write()
 }
 function schedule(){
  if(!queued&&!detail.hidden&&detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime')){
   queued=true
   requestAnimationFrame(flush)
  }
 }
 addEventListener('scroll',schedule,{passive:true})
 for(const ev of ['resize','pageshow','hashchange'])addEventListener(ev,invalidate)
 const sizes=new ResizeObserver(invalidate)
 if(window.IntersectionObserver){
  const effects=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)
    target.style.setProperty('--kin-play',isIntersecting?'running':'paused')
  },{rootMargin:'120px 0px'})
  effects.observe(document.getElementById('zoomWatch'))
  effects.observe(document.getElementById('kinConnected'))
 }
 const hero=document.querySelector('.wordHero')
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  hero.style.setProperty('--light-state',entry.isIntersecting?'running':'paused')
 },{rootMargin:'100px'}).observe(hero)
 function register(root,still,draw){
  const prime=root.id.startsWith('prime')
  const cached=prime||root.id.startsWith('meridian')||root.id.startsWith('true')
  scenes.push({prime,root,still,draw,pin:root.firstElementChild,cached,mineral:root.id.startsWith('true'),kin:root.id.startsWith('kin'),forge:root.id.startsWith('forge')})
  if(root.id.startsWith('kin')||cached)proximity?.observe(root)
  sizes.observe(root)
  if(cached)sizes.observe(root.firstElementChild)
  still.addEventListener('change',schedule)
  schedule()
 }
 register.onMeasure=measure=>{measurements.push(measure);schedule()}
 return register
})()
