// Forge has no calendar aperture. Keep the local date outside the dial.
const forgeClosingClock=createLiveWatch('forge')
const forgeCalendar=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric'})
function awakenForge(svg,k,closing=false){
 const id=closing?'forgeEndDial':'forgeFrontDial'
 const clock=closing?forgeClosingClock:liveWatch
 const steel=k===1, stand=closing&&k===2
 const base=closing&&!stand?svg.querySelector('.finishLayer image'):svg.querySelector('image')
 svg.querySelector("[id="+id+"Source]")?.removeAttribute("id")
 base.id=id+'Source'
 const x=stand?579:[343,885,1429][k], y=stand?368:[402,404,403][k]
 const position=stand?'translate(579 368) scale(.936 .916)':closing?
  'translate(578 364) scale(.945 .9275) translate('+(x-(steel?886:342))+' '+(y-402)+')':'translate('+x+' '+y+')'
 const date=closing?document.querySelector('#forgeYours time'):document.querySelector('.forgeDate')
 const bright=steel?'#585859':'#fffdfa', shade=steel?'#131315':'#959598'
 svg.querySelector('[data-forge-clock]')?.remove()
 const hand=(name,length,width)=>`<g data-hand="${name}" stroke-linejoin="round">
  <path d="M-5 2 L-${width} -${length*.42} L-2 -${length-5} L0 -${length} L2 -${length-5} L${width} -${length*.42} L5 2Z" fill="${shade}" stroke="${steel?'#101012':'#dfdddc'}" stroke-width="1.3"/>
  <path d="M0 1V-${length}L2 -${length-5} L${width} -${length*.42}L5 1Z" fill="${bright}"/></g>`
 svg.insertAdjacentHTML('beforeend',`<g data-forge-clock="" transform="${position}">
 <defs>
 <radialGradient id="${id}Pin"><stop stop-color="${bright}"/><stop offset=".72" stop-color="${shade}"/><stop offset="1" stop-color="${bright}"/></radialGradient>
 </defs>
 <image href="forge-assets/${k===2?"obsidian-surface-v2":steel?"steel-surface":"ember-surface"}.png" ${k===2?'x="-179" y="-172" width="358" height="358"':'x="-180" y="-175" width="360" height="360"'}/>
 <circle r="15" fill="url(#${id}Pin)" stroke="#242120"/>
 <g style="filter:drop-shadow(1px 3px 2px #0009)">${hand('hour',112,10)}${hand('minute',172,6)}</g>
 <path data-hand="second" d="M0 0V-177" stroke="#ff883b" stroke-width="3" style="filter:drop-shadow(1px 1px 1px #251200)"/>
 <circle r="7" fill="#ff903f" stroke="#ffc799"/><circle r="3" fill="#30201a"/>
 </g>`)
 const mark=closing?svg.querySelector(".finishLayer text"):svg.querySelector("text")
 if(mark){
  mark.setAttribute("transform","translate("+(-x)+" "+(-y)+")"+(closing?" translate("+(steel?886:342)+" 402) scale(2)":""))
  const group=svg.querySelector("[data-forge-clock]")
  group.insertBefore(mark,group.querySelector("circle"))
 }
 const hands=svg.querySelectorAll('[data-hand]')
 let day
 function draw(angles,now){
  hands.forEach((h,i)=>h.setAttribute('transform','rotate('+angles[i]+')'))
  if(day!==now.toDateString()){day=now.toDateString();date.textContent=forgeCalendar.format(now)}
 }
 draw([304.5,54,216],new Date())
 clock.mount(svg,'forge',draw)
}
