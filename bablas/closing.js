{
 const root=document.getElementById('behind'), takes=root.querySelectorAll('.take')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function updateClosing(){if(root.closest("main[hidden]"))return;
   if(reduced.matches){for(const el of takes){el.removeAttribute('style');el.inert=false}return}
   const box=root.getBoundingClientRect()
   const progress=-box.top/(box.height-root.firstElementChild.offsetHeight)
   takes.forEach((el,i)=>{
     const x=progress>=i*.28 ? 1 : 0
     el.style.opacity=i?x:1; el.style.pointerEvents=i===3 && x ? "auto" : "none"
   })
 }
 for(const e of ['scroll','resize','pageshow','load','hashchange'])addEventListener(e,updateClosing,{passive:true})
 reduced.addEventListener('change',updateClosing)
 updateClosing()
}
document.querySelector('#behind a').addEventListener('focus',e=>{
 if(e.target.matches(':focus-visible')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelector('#behind').scrollIntoView({block:'end',behavior:'instant'})
 }
})
