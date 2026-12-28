function signatureWatch(variant=0){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 1024 1536')
 svg.setAttribute('aria-hidden','true')
 svg.innerHTML=auraArtwork(variant)
 svg.querySelector('[data-day]').textContent='21'
 const opening=[304.766667,57.2,192,192,270.4,71.266667]
 opening.forEach((a,i)=>svg.querySelector('[data-i="'+i+'"]').setAttribute('transform','rotate('+(a-90)+')'))
 return svg
}
function inspectSignature(variant=0){
 const dialog=document.getElementById('orangeDetail'),view=document.getElementById('orangeView')
 dialog.setAttribute('aria-label',variant===2?'Aura Blue enlarged watch':variant===1?'Aura Black enlarged watch':'Aura Orange enlarged watch')
 const svg=signatureWatch(variant)
 view.replaceChildren(svg)
 dialog.onclose=()=>view.replaceChildren()
 dialog.showModal()
}
function arrangeSignature(active){
 const section=document.getElementById('aura'),choices=section.querySelector('.choices'),story=section.querySelector('[aria-live]')
 const price=section.querySelector('#cost'),bag=section.querySelector('#addAura'),feeling=section.querySelector('#feeling')
 if(section.classList.contains('signature')===active)return
 section.classList.toggle('signature',active)
 if(active){
  const group=document.createElement('div')
  group.className='purchase'
  story.after(choices)
  bag.before(group)
  group.append(price,bag,...section.querySelectorAll('a'))
  section.querySelector('.wideOnly').hidden=true
  feeling.firstChild.textContent='For the ones who'
  feeling.firstChild.after(document.createElement('br'))
  feeling.querySelector('span').textContent='don’t need to'
 }else{
  story.before(choices)
  story.append(price)
  const group=section.querySelector('.purchase'),br=section.querySelector('.wideOnly')
  group.replaceWith(...group.children)
  section.querySelector('.exploreAura').before(br)
  br.hidden=false
  feeling.querySelector('br').remove()
  feeling.firstChild.textContent='For the ones who '
  feeling.querySelector('span').textContent="don't need to"
 }
}
