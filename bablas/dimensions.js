(()=>{
 for(const art of document.querySelectorAll('.dimDrawing')){
 if(!('IntersectionObserver' in window))return
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){
   art.classList.add('draw')
   observer.disconnect()
  }
 },{threshold:.2})
 observer.observe(art)
 }
})()

;(()=>{
 const root=document.getElementById('kinDetail')
 const tones={
  'kin-navy':['0 .038 .1 .36 1','0 .115 .27 .5 1','0 .22 .43 .65 1'],
  'kin-olive':['0 .185 .39 .65 1','0 .205 .43 .68 1','0 .095 .23 .52 1']
 }
 function update(){
  const key=root.dataset.finish||'kin-stone'
  const model=data.find(item=>item.img===key)
  const colour=key==='kin-stone'?'Stone grey':model.name.split(' ')[1]
  root.querySelector('#kinLabel span').textContent=model.name
  root.querySelector('svg').setAttribute('aria-label',model.name+' front and side views')
  root.querySelector('[data-dial]').textContent=colour
  root.querySelector('[data-strap]').textContent=colour+' woven nylon'
  if(tones[key])root.querySelectorAll('#kinBlueprint feComponentTransfer > *').forEach((el,i)=>el.setAttribute('tableValues',tones[key][i]))
 }
 new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['data-finish']})
 update()
})()
