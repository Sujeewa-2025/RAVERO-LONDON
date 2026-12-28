(()=>{
 const root=document.querySelector('main #signal'), $=s=>root.querySelector(s)
 const lines=[...root.querySelectorAll('.lines p')],marks=[...root.querySelectorAll('.pulse i')]
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:760px)')
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 const letters=[...$('.name span').textContent].map(c=>{const el=document.createElement('i');el.textContent=c;return el})
 $('.name span').replaceChildren(...letters)
 let pending=false
 function paint(){
  pending=false
  if(reduced.matches)return
  const rect=root.getBoundingClientRect(),h=$('.sequence').offsetHeight
  if(!h||rect.bottom<0||rect.top>innerHeight)return
  const progress=Math.max(-1,Math.min(7,-rect.top/(rect.height-h)*7))
  const t=progress-Math.min(1,Math.max(0,progress-1.1))
  const fade=(a,b)=>smooth((t-a)/(b-a))
  const smoothBeat=(a,b)=>smooth((progress-a)/(b-a))
  const beat=[-1,.82,1.82,2.88,3.92,5,6.05,9]
  lines.forEach((el,i)=>el.style.opacity=smoothBeat(beat[i]-.15,beat[i]+.12)*(1-smoothBeat(beat[i+1]-.17,beat[i+1]+.09)))
  const dark=fade(.49,1.06)-fade(2.68,3.36)+fade(4.88,5.53)
  const light=(.13+.87*fade(.35,.59))*(1-dark)
  $('.navy').style.opacity=light*(1-fade(4.17,4.63))
  $('.ivory').style.opacity=light*fade(4.17,4.63)
  $('.dialArt').style.transform='scale('+(1.08+.48*dark-.09*fade(3.2,4.2))+')'
  marks.forEach((el,i)=>el.style.opacity=fade(i*.21-.06,i*.21+.1)*(1-fade(2.72,3.22)+fade(4.95,5.39)))
  root.style.setProperty('--isolated',dark)
  letters.forEach((letter,i)=>{
   const shown=fade(2.04+i*.103,2.17+i*.103)
   letter.style.opacity=shown
   letter.style.maxWidth=shown*1.02+'em'
   letter.style.transform='translateY('+((1-shown)*.15)+'em)'
  })
  lines[4].querySelector('em').style.opacity=fade(3.21,3.52)
  $('.name small').style.opacity=fade(2.58,2.74)
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(paint)}}
 for(const e of ['scroll','resize','pageshow','load','hashchange'])addEventListener(e,queue,{passive:true})
 reduced.onchange=()=>{root.style.removeProperty('--isolated');root.querySelectorAll('[style]').forEach(el=>el.removeAttribute('style'));queue()}
 queue()
 const cards=[...document.querySelectorAll('.m-card')]
 let active,interval,chosen
 function visible(){
  if(document.hidden||reduced.matches)return []
  return cards.filter(c=>{const r=c.getBoundingClientRect();return r.height&&Math.min(r.bottom,innerHeight)-Math.max(0,r.top)>r.height*.42})
 }
 function play(card){
  if(card===active)return
  clearInterval(interval)
  active?.querySelectorAll('.teaser').forEach(el=>el.remove())
  active=card
  if(!card)return
  const frames=[...document.querySelector(card.hash).querySelectorAll('.stills span')]
  let i=0,previous
  function next(){
   const available=visible()
   if(!available.includes(card))return centre()
   if(!phone.matches&&!chosen&&i>=3&&available.length>1)return play(available[(available.indexOf(card)+1)%available.length])
   const f=getComputedStyle(frames[i++%frames.length])
   const layer=document.createElement('span')
   layer.className='m-pic teaser'
   Object.assign(layer.style,{backgroundImage:f.backgroundImage,backgroundPosition:f.backgroundPositionX+' 34%',backgroundSize:f.backgroundSize})
   ;(previous||card.firstChild).after(layer)
   const old=previous
   layer.animate([{opacity:0},{opacity:1}],{duration:650}).onfinish=()=>old?.remove()
   previous=layer
  }
  interval=setInterval(next,1750)
  next()
 }
 function centre(){
  const list=visible()
  if(!list.includes(chosen))chosen=null
  if(phone.matches){
   const distance=c=>Math.abs(c.getBoundingClientRect().top+c.offsetHeight/2-innerHeight/2)
   play(list.sort((a,b)=>distance(a)-distance(b))[0])
  }else play(chosen||(list.includes(active)?active:list[0]))
 }
 cards.forEach(c=>{
  c.onmouseenter=c.onfocus=()=>{if(!phone.matches){chosen=c;centre()}}
  c.onmouseleave=c.onblur=()=>{if(chosen===c){chosen=null;centre()}}
 })
 for(const e of ['scroll','resize','hashchange','load','pageshow'])addEventListener(e,centre,{passive:true})
 document.addEventListener('visibilitychange',centre)
 reduced.addEventListener('change',centre)
 centre()
})()

;(()=>{
 const life=document.querySelector('#auraLife')
 const track=document.createElement('div')
 track.className='wristTrack'
 life.before(track)
 track.append(life)
 const buttons=[...life.querySelectorAll('.lifeOptions button')]
 const pictures=[...life.querySelectorAll('.lifePhoto img')]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let last=-1
 function render(){
  if(reduce.matches||!track.offsetHeight)return
  const r=track.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight){last=-1;return}
  const progress=-r.top/(r.height-life.offsetHeight)
  const index=progress<.29?0:progress<.69?1:2
  if(index===last)return
  last=index
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
  pictures.forEach((pic,i)=>{
   pic.classList.toggle('active',i===index)
   pic.setAttribute('aria-hidden',i!==index)
  })
  life.querySelector('.occasion').textContent=['01 / The Weekend','02 / After Hours','03 / Off Duty'][index]
 }
 for(const e of ['scroll','resize','pageshow','load','hashchange'])addEventListener(e,render,{passive:true})
 new ResizeObserver(render).observe(track)
 reduce.addEventListener('change',render)
 render()
})()
