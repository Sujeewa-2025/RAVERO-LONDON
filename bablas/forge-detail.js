function forgeDetail(i){
 const root=document.getElementById('forgeDetail')
 const n=i-15, left=[84,625,1169][n], model=data[i]
 const svg=root.querySelector('svg')
 svg.setAttribute('aria-label',model.name+' front and illustrative profile')
 root.querySelector('figcaption').textContent=model.name+' · Illustrative views, not to scale'
 const front=svg.querySelector('svg')
 front.setAttribute('viewBox',left+' 0 532 887')
 front.innerHTML='<image width="1774" height="887" href="forge-assets/frontal.webp"/>'+inscription('FORGE',left+[260,259,262][n],485,10.5,n===1)
 root.querySelector('[data-dial]').textContent=model.desc.split(' · ')[0]
 root.querySelector('[data-band]').textContent=model.desc.split(' · ')[1]
 root.dataset.finish=model.img
}

function revealForge(i){
 const layer=document.getElementById('forgeReveal')
 layer.parentNode.setAttribute('aria-label',data[i].name+' on graphite suede')
 layer.closest('.unboxFrame').querySelector('small').textContent='Unboxing · '+data[i].name
 if(i===17){layer.replaceChildren();return}
 // Register the approved front artwork to the cushion, clipping behind the case lip.
 const steel=i===16
 const cx=steel?443:171
 const top=steel?'M-55 -154H62L76 -125H-68Z':'M-61 -154H61L71 -125H-68Z'
 const outline='M-68 -125H72Q98 -87 108 -40Q96 0 108 46L72 128H-71L-110 46Q-98 0 -110 -40Q-94 -91 -68 -125Z'
 layer.innerHTML='<g transform="translate(1600 421)"><defs><clipPath id="forgeFit"><path d="'+top+outline+' M-71 127H72L62 153H-63Z M101 -13H120V19H101Z"/></clipPath></defs><g clip-path="url(#forgeFit)"><image x="'+(-cx)+'" y="-201" width="887" height="443.5" href="forge-assets/frontal.webp"/>'+inscription('FORGE',0,54,5.6,steel)+'</g></g>'
}

function syncForgeMacros(i){
 const root=document.getElementById('forgeCloser')
 const {name,desc}=data[i]
 root.setAttribute('aria-label','Look Closer at '+name)
 root.querySelector('small').textContent=name+' · Three-hand'
 // The macro scenes are built by the deferred closer script on first load.
 const cx=[344,884,1431][i-15]
 const crops=[[-107,99,214],[-260,162,208],[-163,323,191],[-131,510,217]]
 const labels=['Morse R at twelve','Inward curve of the case',desc.split(' · ')[0],desc.split(' · ')[1]]
 root.querySelectorAll('.macroPhoto').forEach((photo,k)=>{
  photo.setAttribute('aria-label',name+' — '+labels[k])
  if(i===17){photo.replaceChildren();return}
  const [dx,y,w]=crops[k]
  photo.innerHTML='<svg aria-hidden="true" viewBox="'+[cx+dx,y,w,w*1.6].join(' ')+'" preserveAspectRatio="xMidYMid slice"><image width="1774" height="887" href="forge-assets/frontal.webp"/>'+inscription('FORGE',cx,485,10.5,i===16)+'</svg>'
 })
}
