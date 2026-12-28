const kinClosingClock=createLiveWatch('kin')
function awakenKin(svg,k,closing=false){
 const clock=closing?kinClosingClock:liveWatch
 const id=closing?'kinStandLive':'kinFrontLive'
 const [x,y,s]=closing?[595,387,.97]:[875,393,1]
 const [dx,dy]=closing?[126,3.5]:[130,4.5]
 const tint=k?'filter="url(#'+(closing?'standTone'+k:'kinTone')+')"':''
 svg.querySelector('[data-kin-clock]')?.remove()
 // Shared handless surface and neutral steel, aligned to the live pivot.
 const hand=(name,len,w)=>`<g data-hand="${name}">
 <path d="M-5 3L-${w} -30L-5 -${len-10}L0 -${len}L5 -${len-10}L${w} -30L5 3Z" fill="#aaa8a8" stroke="#eee" stroke-width="1"/>
 <path d="M0 2V-${len}L5 -${len-10}L${w} -30L5 2Z" fill="#f4f2f1"/></g>`
 svg.insertAdjacentHTML('beforeend',`<g data-kin-clock="" transform="translate(${x} ${y})">
 <defs>
 <radialGradient id="${id}Hub" cx=".33" cy=".25" r=".72"><stop stop-color="#fff"/><stop offset="1" stop-color="#848283"/></radialGradient>
 </defs>
 <g transform="scale(${s})">
 <image href="kin-assets/kin-dial.png" x="-210" y="-233" width="420" height="470" ${tint}/>
 <image href="kin-assets/kin-satin.png" x="-210" y="-233" width="420" height="470"/>
 </g>
 <g transform="translate(${dx} ${dy})" ${tint}>
 <rect x="-17.5" y="-12.5" width="35" height="25" fill="#1a191b"/>
 <text data-day="" y="8.8" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" fill="#faf9f6"></text>
 </g>
 <g transform="scale(${s})">
 <circle r="15" cy="1" fill="#373433" stroke="#100e0c"/>
 <g style="filter:drop-shadow(1px 3px 2px #000b)">${hand('hour',100,7)}${hand('minute',155,5)}
 <path data-hand="second" d="M0 29V-158" stroke="#fff" stroke-width="3"/></g>
 <circle r="11" fill="url(#${id}Hub)" stroke="#666"/><circle r="3.6" fill="#272526" stroke="#fff"/>
 </g></g>`)
 const hands=svg.querySelectorAll('[data-hand]'),day=svg.querySelector('[data-day]')
 function draw(angles,now){
  hands.forEach((el,i)=>el.setAttribute('transform','rotate('+angles[i]+')'))
  if(day.textContent!==String(now.getDate()))day.textContent=now.getDate()
 }
 draw([304.5,54,216],new Date())
 clock.mount(svg,'kin',draw)
}
