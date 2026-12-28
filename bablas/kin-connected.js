(()=>{
 const host=document.getElementById('kinConnected')
 const root=host.attachShadow({mode:'open'})
 const template=document.getElementById('kinExperience')
 root.append(template.content.cloneNode(true))

const $=s=>root.querySelector(s), stage=$('section'),svg=$('svg'),title=$('h2'),hint=$('span'),again=$('footer button'),slow=!matchMedia('(prefers-reduced-motion:reduce)').matches
host.setFinish=(k,name)=>{
 $('#finish').innerHTML=kinTint(k)
 $('footer b').textContent=name.toUpperCase()+'　 /　 CONNECTED'
 host.setAttribute('aria-label','Connected — '+name)
 stage.setAttribute('aria-label','Connect the three points on '+name)
}
const initialHint=hint.textContent
let count=0
const lines=[['Stone','#fff7e8',737,370,'790 380 824 430 883 432 906 430'],['Navy','#83c5ff',956,304,'960 366 960 397 923 441 906 430'],['Olive','#e1df81',955,498,'907 462 906 430']]
lines.forEach(([name,color,x,y,route])=>{
 const btn=document.createElement('button')
 btn.style.cssText='left:'+x/17.74+'%;top:'+y/8.87+'%;--tone:'+color
 btn.setAttribute('aria-label','Connect '+name)
 stage.append(btn)
 const g=document.createElementNS(svg.namespaceURI,'g')
 g.style.color=color
 g.innerHTML='<path d="M'+x+' '+y+'L'+route+'"/>'
 svg.insertBefore(g,$('#city'))
 btn.onclick=()=>{
 btn.disabled=true;g.classList.add('lit');count++
 title.textContent=['','Different beginnings.','Different journeys.','Different lives.'][count]
 hint.textContent=count===1?'Touch two more points':count===2?'Touch the last point':'Stone　·　Navy　·　Olive'
 if(count===3){
 setTimeout(()=>$('#city').classList.add('lit'),slow?1080:0)
 setTimeout(()=>{$('#signal').classList.add('lit');title.textContent='One connection.';hint.hidden=true;again.hidden=false},slow?2450:250)
 }
 }
})
svg.querySelectorAll('path').forEach(p=>p.setAttribute('pathLength',1))
again.onclick=()=>{
 count=0;root.querySelectorAll('.lit').forEach(g=>g.classList.remove('lit'))
 stage.querySelectorAll('button').forEach(b=>b.disabled=false)
 title.textContent='Every connection begins somewhere.';hint.textContent=initialHint;hint.hidden=false;again.hidden=true
}

})()
