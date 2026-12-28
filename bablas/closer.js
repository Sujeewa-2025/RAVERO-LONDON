(()=>{
 const steps=[
 ['The Signature.','Dot. Dash. Dot. The letter R, written in Morse code. R for RAVERO.','Red dot, dash and dot at twelve'],
 ['The Identity.','A detail reserved exclusively for Aura.','Octagonal RAVERO London Aura Chrono 01 window'],
 ['The Surface.','A dial that changes with the light.','Silver marker over the faceted orange dial'],
 ['The Final Touch.','Even the smallest detail carries our name.','Black shield and R on the orange crown between two pushers']
 ]
 const aura=document.querySelector('#auraCloser')
 setup(aura,steps)
 const refinedSteps=[
  steps[0],
  ['The Edge.','A fine line of light traces the brushed case.','Brushed case, bevel and recessed screw'],
  ['The Strap.','Deep ribs follow the curve of the wrist.','Ribbed orange strap meeting the case'],
  [steps[3][0],steps[3][1],'Engraved R shield on the satin orange crown']
 ]
 function updateAuraMacros(){
  const finish=['orange','black','blue'][aura.dataset.variant]
  const buttons=aura.querySelectorAll('.macroNav button')
  aura.querySelectorAll('.macroScene').forEach((scene,j)=>{
   const photo=scene.querySelector('.macroPhoto')
   const [title,copy,alt]=(finish?refinedSteps:steps)[j]
   scene.querySelector('h3').textContent=title
   scene.querySelector('p').textContent=copy
   buttons[j].setAttribute('aria-label',title)
   if(!finish){photo.replaceChildren();return}
   photo.setAttribute('aria-label',finish==='black'?alt.replace('orange strap','black strap').replace('orange crown','red crown'):alt.replace('orange',finish))
   const src='aura-assets/'+finish+'-macro-'+['signature','case','strap','crown'][j]+'.webp'
   if(photo.firstElementChild?.getAttribute('src')===src)return
   const img=new Image()
   img.alt=''
   img.style.cssText='display:block;width:100%;height:100%;object-fit:cover'
   img.src=src
   photo.replaceChildren(img)
  })
 }
 new MutationObserver(updateAuraMacros).observe(aura,{attributes:true,attributeFilter:['data-variant']})
 updateAuraMacros()
 setup(document.querySelector('#forgeCloser'),[
  steps[0],
  ['The Form.','Pressure leaves its mark.','The inward curve and polished edge of the Obsidian case'],
  ['The Surface.','Character reveals itself in the light.','Orange seconds hand above the sculpted charcoal dial'],
  ['The Connection.','Strength in every connection.','Brushed black steel bracelet meeting the case']
 ])
 setup(document.querySelector('#kinCloser'),[
  ['The Signal.','A single letter R, written in Morse code.','Red dot, dash and dot above RAVERO London at twelve'],
  ['The Connection.','Different lives. One connection.','Fine lines link circular nodes across the grey Kin Link dial'],
  ['The Weave.','Individual threads. Strength together.','Stone grey woven nylon meeting the brushed steel case'],
  ['The Signature.','A detail that brings us back to London.','Engraved R on the crown against the lights of London']
 ])
 const meridian=document.getElementById('meridianCloser')
 const sand=document.getElementById('trueCloser')
 const sandSteps=[
  steps[0],
  ['The Texture.','A limestone-inspired grain beneath the hands.','The round champagne bezel and raised markers on the textured Sand dial'],
  ['The Balance.','Raised numerals at twelve and six. A quiet signature in between.','Faceted hands above the True Sand inscription and raised six'],
  ['The Finishing Touch.','A fluted crown in a warm champagne finish.','The engraved R on the crown beside the date at three']
 ]
 setup(sand,sandSteps)
 const prime=document.getElementById('primeCloser')
 setup(prime,[
  ['The Strap.','Fine stitching follows the grain of the leather.','Stitched leather strap'],
  ['The Case.','A polished edge traces the curve of the lugs.','Side profile of the case and tapered lugs'],
  ['The Signature.','Dot. Dash. Dot. The letter R in Morse code.','Faceted hands beneath the red signal and RAVERO London lettering'],
  ['The Crown.','Our shield and initial, engraved on the crown.','Fluted crown with the engraved R shield']
 ])
 function updateTrue(){
  const finish=sand.dataset.finish
  const product=data.find(d=>d.img===finish)
  if(!product)return
  const name=product.name
  const captions=sand.querySelectorAll('.macroCopy p')
  const photos=sand.querySelectorAll('.macroPhoto')
  const stone=finish==='true-stone'
  const original=finish==='true-sand'
  sand.setAttribute('aria-label','Look Closer at '+name)
  sand.querySelector('small').textContent=name+' · Three-hand'
  captions[1].textContent=original?sandSteps[1][1]:stone?'A fine grain across the slate-grey dial.':'Fine veins run through the black dial.'
  captions[3].textContent=original?sandSteps[3][1]:stone?'A fluted crown in brushed steel.':'A fluted crown in a gunmetal finish.'
  photos[1].setAttribute('aria-label',original?sandSteps[1][2]:'Round bezel and raised silver markers on the '+name+' dial')
  photos[2].setAttribute('aria-label','Faceted hands above the '+name+' inscription and raised six')
 }
 new MutationObserver(updateTrue).observe(sand,{attributes:true,attributeFilter:['data-finish']})
 updateTrue()
 setup(meridian,[
  ['The Signal.','Dot. Dash. Dot. The letter R in Morse code.','Red Morse signature beneath the 24 marker'],
  ['The Second Time.','The red arrow reads a second time zone.','GMT arrow on the 24-hour scale'],
  ['The Coordinates.','Fine lines trace the midnight-blue dial.','Meridian lettering above the date at six'],
  ['The Finishing Touch.','The Ravero R, signed on the crown.','Signed crown beside the polished case']
 ])
 let nearMacros=false
 const preloadMacros=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return
  nearMacros=true
  preloadMacros.disconnect()
  updateMeridian()
 },{rootMargin:'0px 0px -15% 0px'})
 preloadMacros.observe(meridian)
 function updateMeridian(){
  const i=data.findIndex(d=>d.img===meridian.dataset.finish)
  if(i<21||i>23)return
  const k=i-21
  const finish=['midnight','polar','eclipse'][k]
  const [width,height]=k===0?[1042,1302]:[796,994]
  meridian.setAttribute('aria-label','Look Closer at '+data[i].name)
  meridian.querySelector('small').textContent=data[i].name+' · GMT'
  meridian.querySelectorAll('.macroScene p')[2].textContent='Fine lines trace the '+['midnight-blue','ivory','charcoal'][k]+' dial.'
  meridian.querySelectorAll('.macroPhoto').forEach((photo,n)=>{
   if(n&&!nearMacros)return
   if(photo.dataset.art===finish)return
   photo.dataset.art=finish
   // Each finish keeps both original rows, including the shared centre pixel.
   if(n===1||n===2){
    photo.innerHTML='<span style="display:block;width:100%;height:100%;background:url(meridian-assets/gmt-macros'+k+'.webp) 0% '+((n-1)*100)+'% / 100% 200% no-repeat"></span>'
    return
   }
   photo.innerHTML=`<img alt="" width="${width}" height="${height}" fetchpriority="low" decoding="async" src="meridian-${finish}-${n}.webp">`
  })
 }
 new MutationObserver(updateMeridian).observe(meridian,{attributes:true,attributeFilter:['data-finish']})
 updateMeridian()
 const selectedForge=data.findIndex((m,i)=>i>=15&&i<18&&modelHash(i)===location.hash)
 if(selectedForge>=15)syncForgeMacros(selectedForge)
 function setup(root,steps){
 const pin=root.querySelector('.macroPin')
 const nav=pin.querySelector('.macroNav')
 const still=matchMedia('(prefers-reduced-motion: reduce), (max-height:520px)')
 const scenes=steps.map(([title,copy,alt],i)=>{
  const scene=document.createElement('div')
  scene.className='macroScene'
  scene.innerHTML='<div class="macroPhoto" role="img" aria-label="'+alt+'" style="background-position:'+i*100/3+'% center"></div><div class="macroCopy"><h3>'+title+'</h3><p>'+copy+'</p></div>'
  pin.append(scene)
  const button=document.createElement('button')
  button.textContent='0'+(i+1)
  button.setAttribute('aria-label',title)
  nav.append(button)
  button.onclick=()=>scrollTo({top:scrollY+root.getBoundingClientRect().top+(root.offsetHeight-pin.offsetHeight)*i/3,behavior:'smooth'})
  return {scene,button,photo:scene.firstChild,caption:scene.lastChild}
 })
 auraScroll(root,still,(box,distance)=>{
  const pos=Math.max(0,Math.min(3,-box.top*3/distance))
  scenes.forEach((item,i)=>{
   const {scene,button,photo,caption}=item
   if(still.matches){item.delta=null;item.alpha=item.textAlpha=undefined;scene.removeAttribute("aria-hidden");button.removeAttribute("aria-pressed");caption.style.cssText="";return}
   const delta=Math.max(-1,Math.min(1,pos-i))
   if(item.delta===delta)return
   item.delta=delta
   const t=Math.min(1,Math.max(0,(Math.abs(delta)-.28)/.44))
   const opacity=root===sand?Number(Math.round(pos)===i):1-t*t*(3-2*t)
   const active=Math.round(pos)===i
   if((root!==meridian&&root!==sand&&root!==prime)||item.alpha!==opacity)scene.style.opacity=item.alpha=opacity
   if(button.getAttribute('aria-pressed')!==String(active)){
    scene.setAttribute('aria-hidden',!active)
    button.setAttribute('aria-pressed',active)
   }
   photo.style.transform='scale('+(1.045+.042*delta)+')'
   const textAlpha=root===sand?1:Math.max(0,2*opacity-1)
   if((root!==meridian&&root!==sand&&root!==prime)||item.textAlpha!==textAlpha)caption.style.opacity=item.textAlpha=textAlpha
   caption.style.transform='translateY('+(-delta*14)+'px)'
  })
 })
 }
})()

// Tint only the woven fabric and dial fields of the approved four-panel artwork.
;(()=>{
 const root=document.getElementById('kinCloser')
 const photos=[...root.querySelectorAll('.macroPhoto')]
 const labels=photos.map(p=>p.getAttribute('aria-label'))
 const masks=[
 'M34 0H462L471 131Q252 80 27 131Z M0 257Q250 158 505 257V778H0Z M120 281a20 20 0 1 0 40 0a20 20 0 1 0 -40 0 M348 281a20 20 0 1 0 40 0a20 20 0 1 0 -40 0 M179 281Q179 260 196 260H310Q329 260 329 281Q329 302 310 302H196Q179 302 179 281Z',
 'M505 0H1010V622Q758 702 505 618Z',
 'M1010 0H1428Q1310 119 1010 170Z M1010 368Q1125 319 1248 293Q1314 290 1468 778H1010Z',
 'M1516 0H1576Q1740 150 1663 480Q1621 658 1516 748Z M1580 340H1673V427H1574Z'
 ]
 function update(){
  const k=['kin-stone','kin-navy','kin-olive'].indexOf(root.dataset.finish)
  if(k<0)return
  const name=['Stone','Navy','Olive'][k]
  root.setAttribute('aria-label','Look Closer at Kin '+name)
  root.querySelector('small').textContent='Kin '+name+' · Three-hand'
  photos.forEach((photo,i)=>{
   photo.setAttribute('aria-label',labels[i].replace('Stone grey',k?name:'Stone grey').replace('the grey','the '+(k?name:'grey')))
   if(!k){photo.replaceChildren();return}
   const channels=kinTones(k).map(t=>t.split(' ').slice(0,2).join(' ')+' .46 .75 1').map((values,c)=>'<feFunc'+'RGB'[c]+' type="table" tableValues="'+values+'"/>').join('')
   photo.innerHTML=`<svg aria-hidden="true" viewBox="${i*505.25} 0 505.25 778" preserveAspectRatio="none">
    <defs><clipPath id="macroCut${i}"><path clip-rule="evenodd" d="${masks[i]}"/></clipPath>
    <filter id="macroTone${i}" color-interpolation-filters="sRGB"><feComponentTransfer>${channels}</feComponentTransfer></filter></defs>
    <g clip-path="url(#macroCut${i})"><image width="2021" height="778" href="kin-assets/macros.webp" filter="url(#macroTone${i})"/></g></svg>`
  })
 }
 new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['data-finish']})
 update()
})()
