(()=>{
 const host=document.getElementById('trueImperfect')
 const root=host.attachShadow({mode:'open'})
 root.innerHTML="<style>\n*{box-sizing:border-box}:host{letter-spacing:normal;text-align:left;margin:0;background:#0c0b09;color:#fff9f0;font:15px Arial;--gold:#e1bf91}main{max-width:1840px;margin:auto;padding:0 5vw;display:grid;grid-template-rows:90px 1fr 178px;height:calc(100svh - var(--true-clear,0px));min-height:660px}header,footer,nav,.row{display:flex;align-items:center;justify-content:space-between}small,button,.tag{font:11px Arial;letter-spacing:.19em;text-transform:uppercase;color:var(--gold)}strong{font:24px Georgia;letter-spacing:.22em;text-align:center}strong small{display:block;font-size:10px;letter-spacing:.45em;margin-top:4px}header{border-bottom:1px solid #ffffff21}section{position:relative;isolation:isolate;overflow:hidden;background:#0c0b09;display:flex;align-items:center}canvas{width:71%;height:100%;position:absolute;right:0;top:0;touch-action:pan-y;cursor:crosshair;mask-image:linear-gradient(90deg,transparent,#000 34%);z-index:-1}article{pointer-events:none;padding-left:3%}h1{font:normal clamp(54px,min(6.3vw,10svh),112px)/.99 Georgia;letter-spacing:-.06em;margin:24px 0 42px}i{color:var(--gold)}h2{font:italic clamp(22px,2vw,37px) Georgia;margin:0 0 14px}#step{display:inline-block;min-width:32px}#hint{color:#d4c9ba;font-size:14px}footer{flex-direction:column;justify-content:center;gap:16px}nav,.row,.track{width:min(920px,90%)}button{border:none;cursor:pointer;background:none;color:#c3b8ab;padding:10px 0;font-size:10px;letter-spacing:.14em}button[aria-current=true],button:hover{color:#f2cb94}.track{position:relative;height:44px;--x:0%}.track:before{content:\"\";position:absolute;top:21px;height:1px;background:linear-gradient(to right,var(--gold) var(--x),#635440 var(--x));width:100%}input{appearance:none;position:absolute;inset:0 -22px;margin:0;width:calc(100% + 44px);height:44px;background:transparent;cursor:grab;touch-action:none;z-index:2;opacity:.001}input::-webkit-slider-thumb{appearance:none;width:44px;height:44px}input::-moz-range-thumb{width:44px;height:44px;border:0}.track:focus-within b{outline:1px solid #d4bb94;outline-offset:5px}b{position:absolute;left:var(--x);width:44px;height:44px;translate:-50% 0;border-radius:50%;background:linear-gradient(125deg,#a37642,#ffeccc 45%,#c1935e 88%);box-shadow:0 0 28px #ffc47544,inset 0 0 0 1px #ffe9c1;display:grid;place-items:center}b:before{content:\"\";width:12px;height:4px;border-radius:5px;background:#ba1022}b:after{content:\"\";position:absolute;width:5px;height:5px;border-radius:50%;background:#ba1022;box-shadow:22px 0 #ba1022;left:8.5px}nav{margin-top:-14px}nav button{position:relative;flex:1}nav button:first-child{text-align:left}nav button:last-child{text-align:right}.row button{font:14px Arial;letter-spacing:0;text-transform:none}.track span{position:absolute;top:18px;left:var(--p);translate:-50% 0;width:7px;height:7px;background:#ae916b;border-radius:50%}\n@media(max-width:800px){main{grid-template-rows:64px 1fr 154px;min-height:620px}strong{font-size:17px}strong small{font-size:8px}small,.tag{font-size:9px}section{align-items:start}article{padding:0;display:contents}canvas{width:100%;height:calc(100% - 126px);top:55px;mask-image:linear-gradient(transparent,#000 10% 94%,transparent)}h1{position:absolute;top:12px;font-size:clamp(26px,8.6vw,48px);margin:0;white-space:nowrap;width:100%;text-align:center}br{display:none}.tag,h2,#hint{position:absolute;text-align:center;width:100%;bottom:61px}h2{font-size:22px;margin:0;bottom:27px}#hint{bottom:4px;font-size:12px}nav button{font-size:8px;letter-spacing:.04em}footer{gap:12px}.row button{font-size:12px}#step{min-width:23px}}\n</style>\n<main aria-label=\"Perfectly Imperfect\"><header><strong>RAVERO<small>LONDON</small></strong><small>True Sand\u3000 /\u3000 Real Over Perfect</small></header>\n<section><canvas tabindex=\"0\" aria-label=\"True Sand. Move light with your pointer or arrow keys.\"></canvas><article><div class=\"tag\"><span id=\"step\">01</span> /\u3000<span id=\"name\">The surface</span></div><h1>Perfectly <br><i>Imperfect.</i></h1><h2>Look closer.</h2><div id=\"hint\">Slide to explore the dial texture.</div></article></section>\n<footer><div class=\"row\"><small id=\"prompt\">Slide to discover</small><button id=\"reset\">\u21ba\u3000Explore again</button></div><div class=\"track\"><input type=\"range\" min=\"0\" max=\"1000\" value=\"0\" aria-label=\"Slide to discover\"><b></b></div><nav></nav></footer></main>\n"
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return
  observer.disconnect()
  mount()
 },{rootMargin:'900px 0px'})
 observer.observe(host)
 function mount(){

const $=s=>root.querySelector(s), c=$('canvas'),ctx=c.getContext('2d'),bar=$('input'),track=$('.track')
const names=['Surface','Difference','Character','Revelation','Whole'],copy=['Look closer.','Notice the differences.','Each mark adds character.','Just like you.','Real Over Perfect.']
const closer=document.getElementById('trueCloser')
const finishes={
 'true-sand':{name:'True Sand',offset:0,grain:'grain',macro:'texture'},
 'true-stone':{name:'True Stone',offset:-500,grain:'stone-grain',macro:'stone',light:'218,231,248',exposure:1.24},
 'true-onyx':{name:'True Onyx',offset:521,grain:'onyx-grain',macro:'onyx',light:'225,234,255',exposure:.69}
}
let images,finish,request=0
let w,h,p=0,target=0,frame=0,ready=false,stage=-1,lx=.42,ly=.4,x=lx,y=ly,last=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let near=false,dirty=false,trackPosition=-1
function scheduleRender(){
 if(near&&ready&&dirty&&!frame&&!document.hidden)frame=requestAnimationFrame(render)
}
function queue(){dirty=true;scheduleRender()}
new IntersectionObserver(([entry])=>{
 near=entry.isIntersecting
 if(!near&&frame){cancelAnimationFrame(frame);frame=0}
 scheduleRender()
},{rootMargin:'240px 0px'}).observe(c)
document.addEventListener('visibilitychange',scheduleRender)
function go(t){target=t;bar.value=t*1000;queue()}
names.forEach((s,i)=>{let a=document.createElement('button');a.textContent=s;a.onclick=()=>go(i/4);$('nav').append(a);track.insertAdjacentHTML('afterbegin','<span style="--p:'+i*25+'%"></span>')})
bar.oninput=()=>go(+bar.value/1000)
const replay=()=>{lx=.42;ly=.4;go(0)}
function light(e){let r=c.getBoundingClientRect();lx=(e.clientX-r.left)/r.width;ly=(e.clientY-r.top)/r.height;queue()}
c.onpointerdown=light;c.onpointermove=light
c.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();lx=clamp(lx+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.07);ly=clamp(ly+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.07);queue()}
function resize(){if(!c.clientWidth||!c.clientHeight)return;let r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);const width=Math.round(r.width*d),height=Math.round(r.height*d)
 if(w!==width)w=c.width=width
 if(h!==height)h=c.height=height
 queue()}
new ResizeObserver(resize).observe(c)
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=(a,b)=>{let t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
const feather=document.createElement('canvas')
function soften(){
 const image=images[1],W=feather.width=1086,H=feather.height=1448,brush=feather.getContext('2d')
 if(finish.offset)brush.drawImage(image,543,0,543,724,0,0,W,H)
 else brush.drawImage(image,0,0)
 brush.globalCompositeOperation='destination-in'
 for(const grad of [brush.createLinearGradient(0,0,W,0),brush.createLinearGradient(0,0,0,H)]){
 grad.addColorStop(0,'transparent');grad.addColorStop(.15,'black');grad.addColorStop(.79,'black');grad.addColorStop(1,'transparent')
 brush.fillStyle=grad;brush.fillRect(0,0,W,H)
 }
}
const outline=new Path2D('M731 154 Q745 74 789 72 L940 74 Q979 74 995 198 L1007 202 L1012 254 L1009 260 L1013 279 L1019 282 L1022 329 L1014 332 L1017 359 L1030 360 Q1049 374 1034 425 L1016 430 L1013 489 L1002 497 Q976 786 926 788 L762 788 Q717 789 699 616 L675 603 L638 471 Q597 370 638 291 L704 168 Z M918 157 Q952 19 983 209 L959 211 L945 169 Z M702 556 L702 576 L743 572 Z')
function render(now){
 frame=0
 if(!ready||!near||document.hidden)return
 dirty=false
 let f=reduced.matches?1:1-Math.exp(-Math.min(32,now-last)/85);last=now
 p+=(target-p)*f;x+=(lx-x)*f;y+=(ly-y)*f
 if(Math.abs(target-p)<.0002)p=target
 let i=Math.round(p*4)
 if(i!==stage){stage=i;$('#step').textContent='0'+(i+1);$('#name').textContent='The '+names[i];$('h2').textContent=copy[i];$('#hint').textContent=i===4?'Move your finger or cursor across the watch.':'Slide to explore the dial texture.';$('#prompt').textContent=i===4?'Move the light':'Slide to discover';$('nav').childNodes.forEach((a,j)=>a.setAttribute('aria-current',j===i));bar.setAttribute('aria-valuetext',names[i])}
 if(trackPosition!==p){trackPosition=p;track.style.setProperty('--x',p*100+'%')}
 const [grain,macro,gold,watch]=images,portrait=w/h<1.15, cx=w*(portrait?.5:.62),cy=h*.5
 ctx.fillStyle='#110d08';ctx.fillRect(0,0,w,h)
 let a=smooth(.24,.46),b=smooth(.50,.635),z=smooth(.40,.99)
 if(a<1){let s=Math.max(w/grain.width,h/grain.height)*(2.4-1.22*smooth(0,.42));ctx.drawImage(grain,-(grain.width*s-w)*smooth(0,.35),-(grain.height*s-h)*.5,grain.width*s,grain.height*s)}
 const final=Math.min(h/905,w/490),scale=final*Math.exp(Math.log(9.4)*(1-z)),ax=cx-(808-692)*scale*smooth(.49,.755),ay=cy-46*scale*smooth(.7,1)
 if(a){ctx.save();ctx.globalAlpha=a;ctx.fillStyle="#080603";ctx.fillRect(0,0,w,h);ctx.globalAlpha=a*b;ctx.drawImage(gold,cx-w*.63,0,1.26*w,h)
 ctx.globalAlpha=a;ctx.translate(ax,ay);ctx.scale(scale,scale);ctx.translate(-692,-381)
 let shadow=ctx.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'#000');shadow.addColorStop(1,'transparent');ctx.save();ctx.translate(846,790);ctx.scale(250,30);ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore()
 ctx.clip(outline,'evenodd');ctx.drawImage(watch,-finish.offset,0);ctx.fillStyle=finish.offset?'#fafafa':'#151515';ctx.textAlign='center';ctx.font='600 9.5px Arial';ctx.letterSpacing='1.995px';ctx.fillText(finish.name.toUpperCase(),808,446);ctx.restore()
 if(b<1){ctx.save();ctx.globalAlpha=a*(1-b);ctx.translate(ax,ay);ctx.scale(scale/6.45,scale/6.45);ctx.drawImage(feather,-551,-671);ctx.restore()}
 }
 let X=w*x+(.17*Math.sin(p*6.28))*w,Y=h*y
 ctx.save();ctx.translate(X,Y);ctx.rotate(-.43);ctx.scale(Math.min(w,h)*(finish.macro==="onyx"?.21:finish.offset?.48:.37),h*.93)
 if(finish.offset){
  const gleam=ctx.createRadialGradient(0,0,0,0,0,1.8)
  const intensity=finish.macro==='onyx' ? .35+.65*smooth(0,.75) : 1
  gleam.addColorStop(0,'rgba('+finish.light+','+.22*intensity+')')
  gleam.addColorStop(.48,'rgba('+finish.light+','+.035*intensity+')')
  // Fade the silver into shadow without leaving a second bright band.
  if(intensity<1){
   const blend=smooth(0,.75)
   gleam.addColorStop(.481,'rgba('+[1+224*blend,4+230*blend,9+246*blend].join(',')+','+.035*intensity*blend+')')
  }
  gleam.addColorStop(1,'rgba(1,4,9,.46)')
  ctx.fillStyle=gleam;ctx.fillRect(-20,-20,40,40);ctx.restore()
 }else{
 let g=ctx.createRadialGradient(0,0,0,0,0,1.8);g.addColorStop(0,'rgba(255,218,156,.23)');g.addColorStop(.4,'rgba(255,221,177,.05)');g.addColorStop(.64,'rgba(12,6,1,.06)');g.addColorStop(1,'rgba(9,5,2,.43)');ctx.fillStyle=g;ctx.fillRect(-20,-20,40,40);ctx.restore()
 }
 if(target!==p||Math.abs(lx-x)+Math.abs(ly-y)>.0004)queue()
}
async function prepare(){
 const selected=finishes[closer.dataset.finish]||finishes['true-sand']
 const token=++request
 ready=false
 stage=-1
 host.setAttribute('aria-label','Perfectly Imperfect — '+selected.name)
 $('header>small').textContent=selected.name+'　 /　 Real Over Perfect'
 c.setAttribute('aria-label',selected.name+'. Move light with your pointer or arrow keys.')
 c.style.visibility='hidden'
 $('#hint').textContent='Loading '+selected.name+'…'
 const assets=['true-assets/'+selected.grain+'.webp','true-assets/'+selected.macro+'.webp','true-assets/gold.webp','true-trio.webp'].map(src=>{const img=new Image();img.src=src;return img})
 try{
  await Promise.all(assets.map(img=>img.decode()))
  if(token!==request)return
  if(selected.offset){
   const backdrop=document.createElement('canvas'),gold=assets[2]
   backdrop.width=gold.width;backdrop.height=gold.height
   const brush=backdrop.getContext('2d')
   brush.filter='grayscale(1) brightness('+selected.exposure+')'
   brush.drawImage(gold,0,0)
   assets[2]=backdrop
  }
  finish=selected;images=assets
  $('#reset').onclick=replay;$('#reset').textContent='↺　Explore again'
  soften();ready=true;resize();c.style.visibility=''
 }catch{
  if(token!==request)return
  $('#hint').textContent='The images could not load.'
  $('#reset').textContent='Try again'
  $('#reset').onclick=prepare
 }
}
new MutationObserver(prepare).observe(closer,{attributes:true,attributeFilter:['data-finish']})
prepare()
 }
})()
