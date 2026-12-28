self.oninstall=e=>e.waitUntil(self.skipWaiting())
self.onactivate=e=>e.waitUntil(self.clients.claim())
const keys=new Map(),pending=new Map()
self.onmessage=e=>{if(e.data?.key){const id=e.source.id;keys.set(id,e.data.key);pending.get(id)?.(e.data.key);pending.delete(id)}}
const types={html:'text/html;charset=utf-8',css:'text/css',js:'text/javascript',jpg:'image/jpeg',png:'image/png',webp:'image/webp',svg:'image/svg+xml',wav:'audio/wav'}
self.onfetch=e=>{
 const url=new URL(e.request.url),base=self.registration.scope
 if(!url.href.startsWith(base)||e.request.mode==='navigate')return
 const file=decodeURIComponent(url.pathname.slice(new URL(base).pathname.length)),type=types[file.split('.').pop()]
 if(!type)return
 e.respondWith((async()=>{
 try{
 const id=e.clientId,client=await clients.get(id)
 if(!client||!client.url.startsWith(base))throw Error()
 const key=keys.get(id)||await new Promise(resolve=>{const prev=pending.get(id);pending.set(id,k=>{prev?.(k);resolve(k)});client.postMessage('key');setTimeout(()=>resolve(null),2500)})
 if(!key)throw Error()
 const aad=new TextEncoder().encode(file),hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',aad)),x=>x.toString(16).padStart(2,'0')).join('')
 const raw=new Uint8Array(await (await fetch(base+hash+'.bin?v=4')).arrayBuffer())
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12),additionalData:aad},key,raw.slice(12))
 return new Response(bytes,{headers:{'Content-Type':type,'Cache-Control':'no-store'}})
 }catch{return new Response('',{status:403})}
 })())
}
