(()=>{
 const bar=document.querySelector('#signatureBar')
 const trigger=bar.querySelector('.sigChoice'), list=bar.querySelector('.sigList')
 const options=[...list.querySelectorAll('button')]
 const buy=document.getElementById('addChrono')
 const modal=document.getElementById('panel')
 function toggle(open,restore=false){
  list.hidden=!open
  trigger.setAttribute('aria-expanded',open)
  if(open)options.find(b=>b.getAttribute('aria-pressed')==='true').focus({preventScroll:true})
  else if(restore)trigger.focus({preventScroll:true})
 }
 function sync(){
  const k=palette.findIndex(b=>b.getAttribute('aria-pressed')==='true')
  const prime=detail.classList.contains('prime')
  const mineral=detail.classList.contains('mineral')
  const meridian=detail.classList.contains('meridian')
  const kin=detail.classList.contains('kin')
  const forge=detail.classList.contains('forgePage')
  if(detail.hidden||k<0||!detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime'))return
  bar.toggleAttribute('data-prime',prime)
  bar.toggleAttribute('data-forge',forge)
  bar.toggleAttribute('data-kin',kin)
  bar.toggleAttribute('data-meridian',meridian)
  bar.toggleAttribute('data-true',mineral)
  const watch=data[prime?[28,27,29][k]:mineral?24+k:meridian?21+k:kin?[19,18,20][k]:forge?17-k:12+k]
  const image=bar.querySelector('image')
  image.setAttribute('height',prime?(k?1024:1536):mineral?935:kin?1024:887)
  image.setAttribute('width',prime?(k?1536:1024):mineral?1683:meridian?526:kin?512:forge?1774:592)
  image.setAttribute('href',prime?(k?'prime-refined.webp':'prime-ink-master.webp'):mineral?'true-trio.webp':meridian?'meridian-assets/'+watch.img+'-master.svg':kin?'kin-assets/angle'+k+'.webp':forge?'forge-assets/frontal.webp':'aura-assets/final-still-'+k+'.webp')
  bar.querySelector('svg').setAttribute('viewBox',prime?['85 -28 854 1570','516 -15 500 960','1017 -15 500 960'][k]:mineral?([808,308,1329][k]-234)+' 43 468 774':meridian?'0 0 526 887':kin?'0 70 512 884':forge?[1169,625,84][k]+' 0 532 887':'0 0 592 887')
  bar.setAttribute('aria-label',(prime?'Prime':mineral?'True':meridian?'Meridian':kin?'Kin':forge?'Forge':'Aura')+' quick purchase')
  bar.querySelector('.sigName').textContent=watch.name
  trigger.querySelector('small').textContent=meridian?'GMT':prime||mineral||kin||forge?'THREE-HAND':'CHRONO 01'
  trigger.setAttribute('aria-label',watch.name+(meridian?' GMT':prime||mineral||kin||forge?'':' Chrono 01')+', change colour')
  options.forEach((button,j)=>{
   button.textContent=palette[j].textContent
   button.style.setProperty('--chip',palette[j].style.getPropertyValue('--chip'))
  })
  bar.querySelector('.sigCost').textContent='£'+watch.price
  options.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 }
 trigger.onclick=()=>toggle(list.hidden)
 options.forEach((b,k)=>b.onclick=()=>{palette[k].click();toggle(false,true)})
 bar.querySelector('.sigAdd').onclick=()=>{toggle(false);buy.click()}
 document.addEventListener('pointerdown',e=>{if(!list.hidden&&!bar.contains(e.target))toggle(false)})
 bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget))toggle(false)})
 bar.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden)toggle(false,true)})
 const phone=matchMedia('(max-width:760px), (max-height:520px) and (pointer:coarse)')

 const kinControls=document.querySelector('#kinYours .forgeChoices')
 let openedAt=0
 trigger.addEventListener('click',()=>{openedAt=scrollY})
 const trueEnd=document.getElementById('trueYours')
 const primeEnd=document.getElementById('primeYours')
 const primeNav=primeEnd.shadowRoot.querySelector('nav')
 let trueControls
 function measure(){
  const prime=detail.classList.contains('prime')
  const mineral=detail.classList.contains('mineral')
  const meridian=detail.classList.contains('meridian')
  const kin=detail.classList.contains('kin')
  const closingBuy=prime||mineral?null:document.getElementById(kin?'kinBuy':'forgeBuy')
  const end=prime?primeEnd:mineral?trueEnd:document.getElementById(meridian?'meridianYours':kin?'kinYours':detail.classList.contains('forgePage')?'forgeYours':'makeYours')
  const mobilePurchase=phone.matches&&(prime||mineral||meridian||kin||detail.classList.contains('forgePage'))
  const margin=mobilePurchase&&!bar.classList.contains('visible')?(mineral||prime?24:12):0

  const show=!detail.hidden&&detail.matches('.auraPage,.forgePage,.kin,.meridian,.mineral,.prime')&&!modal.open&&
   buy.getBoundingClientRect().bottom<=-margin&&beforeClosingControls()
  function beforeClosingControls(){
   if(!mobilePurchase)return end.getBoundingClientRect().top>innerHeight
   if(mineral&&!trueControls?.isConnected)trueControls=end.shadowRoot?.querySelector('nav')
   const finalControls=mineral?trueControls:prime?primeNav:meridian?end.shadowRoot?.querySelector('nav'):null
   if(prime||meridian||mineral)return (finalControls||end).getBoundingClientRect().top>innerHeight+margin+(mineral||prime?52:32)
   if(kin&&kinControls.getBoundingClientRect().top<=innerHeight+margin)return false
   return closingBuy.getBoundingClientRect().top>innerHeight-bar.offsetHeight+margin
  }
  const closeMenu=!list.hidden&&(!show||((mobilePurchase||prime||meridian||mineral)&&Math.abs(scrollY-openedAt)>24))
  return ()=>{
   if(closeMenu)toggle(false)
   if(bar.inert===show)bar.inert=!show
   if(bar.classList.contains('visible')!==show)bar.classList.toggle('visible',show)
  }
 }
 function update(){measure()()}
 const observer=new MutationObserver(()=>{sync();update()})
 for(const el of [detail,modal,...palette])observer.observe(el,{attributes:true,attributeFilter:['class','hidden','open','aria-pressed']})
 new ResizeObserver(update).observe(detail)
 auraScroll.onMeasure(measure)
 sync();update()
})()
