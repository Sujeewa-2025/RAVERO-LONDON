// Native lazy loading does not cover SVG images or CSS backgrounds.
(()=>{
 const panels=document.querySelectorAll('#auraCloser,#auraLife,#auraRace,#forgeCloser,#kinCloser,#kinLife,#kinReunion,#kinDetail,#forgeLife,#forgeReturn,#auraDimensions,#ourWord,#forgeBox,#kinBox,#kinYours,#forgeYours,#unboxing,#makeYours')
 function prepare(panel){
  panel.querySelectorAll('img[data-art]').forEach(img=>{
   if(panel.id==='auraRace')img.addEventListener('load',()=>img.parentNode.classList.add('loaded'),{once:true})
   img.src=img.dataset.art
   img.removeAttribute('data-art')
  })
  panel.querySelectorAll('image[data-art]').forEach(image=>{
   // Kin uses only the icon strip of the shared commitments artwork.
   if(panel.id==='ourWord'&&detail.classList.contains('kin')&&image.dataset.art==='aura-assets/word-art.webp'){
    image.dataset.art='kin-assets/commitments.webp'
   }
   image.setAttribute('href',image.dataset.art)
   image.removeAttribute('data-art')
  })
  panel.classList.add('artReady')
  // Warm the closing photograph while the customer is unboxing.
  if(panel.id==='auraLife')prepare(document.getElementById('auraRace'))
  if(panel.id==='kinBox')prepare(document.getElementById('kinYours'))
  if(panel.id==='forgeBox')prepare(document.getElementById('forgeYours'))
 }
 if(!('IntersectionObserver' in window)){panels.forEach(prepare);return}
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting||!entry.target.getClientRects().length)continue
   prepare(entry.target)
   observer.unobserve(entry.target)
  }
 },{rootMargin:matchMedia('(max-width:760px)').matches?'1100px 0px':'1400px 0px'})
 const observePanels=()=>panels.forEach(panel=>observer.observe(panel))
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",observePanels,{once:true})
 else observePanels()
})()
