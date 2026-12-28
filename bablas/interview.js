document.querySelectorAll('.campaign').forEach(story=>{
 const frames=[...story.querySelectorAll('.stills span')], bars=story.querySelectorAll('.beats i')
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let scheduled=false
 function draw(){
   scheduled=false
   if(still.matches)return
   const rect=story.getBoundingClientRect(), distance=rect.height-story.firstElementChild.offsetHeight
   if(distance<=0)return
   const clamp=x=>Math.max(0,Math.min(1,x))
   const time=frames.length*clamp(-rect.top/distance)
   frames.forEach((frame,i)=>{
     const t=clamp((time-i+.32)/.64)
     frame.style.opacity=i?t*t*(3-2*t):1
     frame.style.transform='scale('+(1.006+.042*clamp((time-i+.32)/1.64))+')'
     bars[i].style.setProperty('--fill',clamp(time-i))
   })
 }
 function schedule(){if(story.closest("main[hidden]"))return;if(!scheduled){scheduled=true;requestAnimationFrame(draw)}}
 for(const event of ['scroll','resize','load','hashchange','pageshow'])addEventListener(event,schedule,{passive:true})
 still.addEventListener('change',schedule)
 draw()
})

{
 const stories=Array.from(document.querySelectorAll('#moments .campaign'))
 const grid=document.getElementById('moment-cards')
 const symbol=document.querySelector('#moment-menu .moment-symbol')
 const titles=stories.map(el=>el.querySelector('h2').textContent.replace(/\.$/,''))
 const covers=[[1,25],[3,29],[1,32],[2,12],[3,50],[0,27]]
 const number=i=>String(i+1).padStart(2,'0')
 stories.forEach((story,i)=>{
   const [index,y]=covers[i]
   const frame=story.querySelectorAll('.stills span')[index]
   const style=getComputedStyle(frame)
   const card=document.createElement('a')
   card.className='m-card'
   card.href='#'+story.id
   const model=story.querySelector('.btn').textContent.replace(/^Discover /,'')
   card.innerHTML='<span class="m-pic"></span><span class="m-no" aria-hidden="true">'+number(i)+'</span><span class="m-text">'+titles[i]+'<small>'+model+'</small></span><span class="m-arrow" aria-hidden="true">↗</span>'
   Object.assign(card.firstChild.style,{backgroundImage:style.backgroundImage,backgroundSize:style.backgroundSize,backgroundPosition:style.backgroundPositionX+' '+y+'%'})
   grid.append(card)
   const prev=(i+stories.length-1)%stories.length,next=(i+1)%stories.length
   const film=story.querySelector('.film')
   film.insertAdjacentHTML('afterbegin','<div class="m-nav m-top"><a href="#moments">← All Moments</a>'+symbol.outerHTML+'<span>'+number(i)+' / 06</span></div>')
   film.insertAdjacentHTML('beforeend','<div class="m-nav m-bottom"><a href="#'+stories[prev].id+'" aria-label="Previous story, '+titles[prev]+'"><span>←</span> '+titles[prev]+'</a><a href="#'+stories[next].id+'" aria-label="Next story, '+titles[next]+'">'+titles[next]+' <span>→</span></a></div>')
 })
 const current=()=>stories.findIndex(s=>s.matches(':target'))
 let last=-1
 function present(){
   const i=current()
   if(i>=0){
     last=i
     document.title=titles[i]+' | RAVERO London'
     const s=stories[i]
     s.querySelector('.stills').scrollLeft=0
     window.scrollTo(0,0)
     s.querySelector('.m-top a').focus({preventScroll:true})
   }else if(last>=0&&!document.querySelector('main').hidden){
     document.title='RAVERO London | Watches'
     if(location.hash==='#moments'){
       grid.children[last].focus({preventScroll:true})
       document.getElementById('moments').scrollIntoView()
     }
   }
 }
 addEventListener('hashchange',present)
 addEventListener('keydown',e=>{
   const i=current()
   if(i<0||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('dialog'))return
   if(e.key==='Escape')location.hash='moments'
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault()
     location.hash=stories[(i+(e.key==='ArrowRight'?1:-1)+stories.length)%stories.length].id
   }
 })
 present()
}
