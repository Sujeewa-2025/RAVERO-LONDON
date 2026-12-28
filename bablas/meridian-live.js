(()=>{
const host=document.querySelector('#liveGMT')
let visible=false,refresh
const purchase=document.getElementById('meridianYours')
const nearby=new Set()
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting)nearby.add(entry.target)
  else nearby.delete(entry.target)
 }
 visible=nearby.size>0
 if(visible&&!refresh)mount()
 refresh?.()
},{rootMargin:'600px'})
observer.observe(host)
observer.observe(purchase)
function mount(){
 const root=host.attachShadow({mode:'open'})
 root.innerHTML="<style>\n*{box-sizing:border-box}.demo{margin:0;background:#03070d;color:#faf8f4;font:15px Arial,sans-serif;text-align:center;--gold:#e7c695;color-scheme:dark}header{display:flex;align-items:center;justify-content:space-between;margin:0 5%;height:64px;border-bottom:1px solid #ffffff20}b{font:21px Georgia;letter-spacing:4px}b:first-letter{color:#ef3035}b small{display:block;font:9px Arial;letter-spacing:5px}label,header span,section small{font:11px Arial;letter-spacing:.2em;color:var(--gold);text-transform:uppercase}h1,h2{font:normal clamp(36px,5vw,76px)/1.03 Georgia;letter-spacing:-.05em;margin:0}h1{padding-top:22px}em{color:var(--gold)}p{color:#bac4d0;margin:12px 0;line-height:1.45}\nmain{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at center,#0c1e36,transparent 73%)}.map{position:absolute;top:61%;transform:translate(-50%,-50%);left:50%;width:min(100%,1520px);z-index:-1;mask-image:linear-gradient(transparent,black 28% 72%,transparent)}.map image{opacity:.69}#route{filter:drop-shadow(0 0 4px #fda847);stroke:var(--gold);stroke-width:2;fill:none}circle.pin{fill:#fff5d8;stroke:#fcad45;stroke-width:3;filter:drop-shadow(0 0 8px orange)}\nbutton,select{font:inherit;color:inherit;background:none;cursor:pointer;border:0}button:focus-visible,select:focus-visible{outline:2px solid var(--gold)}#watch{padding:0;display:block;margin:auto;height:clamp(350px,51svh,650px);width:100%;overflow:hidden;position:relative;filter:drop-shadow(0 9px 16px #000)}#watch svg{height:100%;transition:transform .7s;clip-path:url(#shape)}#watch.zoom svg{transform:translateY(10%) scale(1.8)}#gmt{transform-origin:0 0;transform-box:view-box;transition:transform 1.15s cubic-bezier(.25,.8,.25,1)}#watch span{position:absolute;bottom:5%;right:6%;background:#050914cc;padding:10px;font-size:13px;border:1px solid #ffffff28;border-radius:30px}\nsection{display:flex;justify-content:center;align-items:center;gap:32px;margin:0 auto;max-width:810px;padding:18px 12px;border-block:1px solid #ffffff24;background:#030810c9}article{width:36%}select{font:26px Georgia;padding:5px 2px;max-width:100%;text-align:center}option{background:#101723}output{display:block;font:36px Georgia;font-variant-numeric:tabular-nums}#swap{height:46px;width:46px;border-radius:50%;border:1px solid #e7c69577;color:var(--gold);font-size:23px}#swap:hover{background:#ffffff12}#diff{color:var(--gold);font-size:15px}#explain{color:white;border-bottom:1px solid #e7c69588;padding:6px}footer{margin:18px auto 30px;font-size:13px;color:#9ca9bb;line-height:1.6;padding:0 15px}#lesson{max-width:530px;margin:10px auto;padding:0 16px}h2{font-size:29px;margin:24px auto}\n@media(max-width:700px){header{height:53px}header span,label{font-size:9px}b{font-size:17px}h1{font-size:8.2vw}p{font-size:13px}#watch{height:43svh;min-height:273px}.map{width:100%;height:80%}section{gap:4px;padding:12px 0}article{width:40%}#swap{flex:none}select{font-size:21px}output{font-size:28px}#watch span{font-size:11px;right:2%;padding:6px}h2{font-size:23px}}\n@media(prefers-reduced-motion:reduce){#watch svg,#gmt{transition:none}}\n#today,#there{font-size:13px;color:#bac4d0;margin-top:5px}#date{font-variant-numeric:tabular-nums}</style><div class=\"demo\">\n<header><b>RAVERO<small>LONDON</small></b><span>Meridian Atlantic　 /　 GMT</span></header>\n<main><h1>Two Places. <em>One Moment.</em></h1><p>Live time · Choose two cities. Follow the red hand.</p>\n<svg class=\"map\" viewBox=\"0 0 1774 887\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><image href=\"meridian-assets/demo-0.webp\" width=\"1774\" height=\"887\"/><path id=\"route\" pathLength=\"1\"/><circle class=\"pin\" id=\"start\" r=\"7\"/><circle class=\"pin\" id=\"end\" r=\"7\"/></svg>\n<button id=\"watch\" aria-label=\"Zoom Meridian Atlantic dial\" aria-pressed=\"false\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 526 887\"><defs><clipPath id=\"shape\" clipPathUnits=\"objectBoundingBox\"><path transform=\"scale(.00190114 .0011274)\" d=\"M153 150 Q164 65 181 46 Q195 22 280 23 Q365 22 378 44 Q394 71 399 151 Q415 153 413 212 L403 218 Q449 292 456 364 Q489 350 489 399 Q489 445 456 435 Q447 510 409 565 Q396 823 369 829 Q350 847 191 836 Q155 832 140 656 L118 648 L85 535 Q-9 395 84 249 Q116 197 131 157Z\"/></clipPath>\n<image id=\"original\" href=\"meridian-assets/demo-1.webp\" width=\"526\" height=\"887\"/>\n<clipPath id=\"shaft\"><path d=\"M234 395L127 494L144 512L247 406Z\"/></clipPath>\n<clipPath id=\"tail\"><path d=\"M251 380L277 351L288 361L266 379L259 383Z\"/></clipPath>\n<linearGradient id=\"metal\"><stop stop-color=\"#767675\"/><stop offset=\".55\" stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#989c9f\"/></linearGradient>\n<linearGradient id=\"red\"><stop stop-color=\"#ab0000\"/><stop offset=\".5\" stop-color=\"#ff3737\"/><stop offset=\"1\" stop-color=\"#c00\"/></linearGradient></defs>\n<use href=\"#original\"/>\n<defs>\n<radialGradient id=\"navy\"><stop stop-color=\"#000b15\"/><stop offset=\".76\" stop-color=\"#001222\"/><stop offset=\"1\" stop-color=\"#000c1a\"/></radialGradient>\n<linearGradient id=\"faceMetal\"><stop stop-color=\"#9a9794\"/><stop offset=\".44\" stop-color=\"#fff\"/><stop offset=\".51\" stop-color=\"#aaa8a7\"/><stop offset=\"1\" stop-color=\"#605c5b\"/></linearGradient>\n<linearGradient id=\"rings\" x2=\".75\" y2=\"1\"><stop stop-color=\"#968982\"/><stop offset=\".5\" stop-color=\"#3a383b\"/><stop offset=\"1\" stop-color=\"#77716e\"/></linearGradient>\n<radialGradient id=\"signal\"><stop stop-color=\"#f33\"/><stop offset=\"1\" stop-color=\"#cb0000\"/></radialGradient></defs>\n<path d=\"M351 332L376 323L385 329L364 347Z M130 496L150 477L161 491L140 508Z\" fill=\"#000e1c\"/>\n<g transform=\"translate(249 392)\">\n<circle r=\"137.5\" fill=\"url(#navy)\"/>\n<g stroke=\"url(#rings)\" fill=\"none\" stroke-width=\".85\"><circle r=\"136\"/><circle r=\"110\"/><circle r=\"83\" opacity=\".46\"/><circle r=\"54\" opacity=\".36\"/></g>\n<path d=\"M-110 0H110M0 -110V-80M0 -42V58M0 70V110\" stroke=\"#857e7a\" stroke-width=\".75\" opacity=\".67\"/>\n<g text-anchor=\"middle\" font-family=\"Arial\" font-size=\"17.5\" font-weight=\"600\" fill=\"#f9f7f4\">\n<text transform=\"rotate(0) translate(0 -123) rotate(0)\" y=\"6\">24</text><text transform=\"rotate(30) translate(0 -123) rotate(0)\" y=\"6\">2</text><text transform=\"rotate(60) translate(0 -123) rotate(0)\" y=\"6\">4</text><text transform=\"rotate(90) translate(0 -123) rotate(0)\" y=\"6\">6</text><text transform=\"rotate(120) translate(0 -123) rotate(180)\" y=\"6\">8</text><text transform=\"rotate(150) translate(0 -123) rotate(180)\" y=\"6\">10</text><text transform=\"rotate(210) translate(0 -123) rotate(180)\" y=\"6\">14</text><text transform=\"rotate(240) translate(0 -123) rotate(180)\" y=\"6\">16</text><text transform=\"rotate(270) translate(0 -123) rotate(0)\" y=\"6\">18</text><text transform=\"rotate(300) translate(0 -123) rotate(0)\" y=\"6\">20</text><text transform=\"rotate(330) translate(0 -123) rotate(0)\" y=\"6\">22</text>\n<text y=\"160\">12</text>\n<text font-family=\"Georgia,serif\" y=\"-60\" font-size=\"19\" font-weight=\"400\" letter-spacing=\"1.6\">RAVERO</text>\n<text y=\"-46\" font-size=\"10\" letter-spacing=\"2\">LONDON</text>\n<text y=\"66\" font-size=\"10\" letter-spacing=\"2.1\">MERIDIAN</text>\n<rect x=\"-17\" y=\"102\" width=\"34\" height=\"37\" fill=\"url(#metal)\" stroke=\"black\"/><rect x=\"-14\" y=\"105\" width=\"28\" height=\"31\" fill=\"#090808\" stroke=\"#625e5e\"/>\n<text y=\"130\" id=\"date\" font-size=\"23\" font-weight=\"400\"></text></g>\n<g fill=\"url(#signal)\"><circle cy=\"-98\" cx=\"-23\" r=\"4.5\"/><rect x=\"-12\" y=\"-102\" width=\"24\" height=\"8\" rx=\"4\"/><circle cy=\"-98\" cx=\"23\" r=\"4.5\"/></g>\n<g style=\"filter:drop-shadow(1px 2px 1.5px #000b)\"><g id=\"gmt\" style=\"transform:rotate(287.25deg)\">\n<path d=\"M-1.35 0L-1.15 -94H1.15L1.35 0Z\" fill=\"url(#metal)\"/>\n<path fill-rule=\"evenodd\" fill=\"url(#red)\" d=\"M0 -113 L8 -90 L0 -93 L-8 -90Z M0 -104L-3.4 -95L0 -96L3.4 -95Z\"/>\n<path d=\"M-7 -91L0 -112\" stroke=\"#ff9585\" stroke-width=\".65\"/>\n</g><g id=\"hour\"><path fill=\"#393838\" stroke=\"#111\" stroke-width=\"1\" d=\"M0 -101 L6 -89 L6 1 L0 10 L-6 1 L-6 -89Z\"/><path fill=\"url(#faceMetal)\" d=\"M0 -101 L6 -89 L6 1 H-6 V-89Z\"/><path fill=\"#fff\" d=\"M0 -99 L.6 -89 V-4 H-.5Z\"/></g><g id=\"minute\"><path fill=\"#393838\" stroke=\"#111\" stroke-width=\"1\" d=\"M0 -144 L4.6 -132 L4.6 1 L0 10 L-4.6 1 L-4.6 -132Z\"/><path fill=\"url(#faceMetal)\" d=\"M0 -144 L4.6 -132 L4.6 1 H-4.6 V-132Z\"/><path fill=\"#fff\" d=\"M0 -142 L.6 -132 V-4 H-.5Z\"/></g><circle r=\"10\" fill=\"url(#metal)\" stroke=\"#333\"/><g id=\"seconds\" transform=\"rotate(226.3)\"><path fill=\"url(#metal)\" d=\"M0 -172L1 0L2 38L0 42L-2 38L-1 0Z\"/><path d=\"M0 -171V37\" stroke=\"#fbfafa\" stroke-width=\".7\"/></g>\n<circle r=\"6.3\" fill=\"url(#metal)\" stroke=\"#545453\"/><circle r=\"2.6\" fill=\"#313236\"/></g></svg><span>＋ Zoom</span></button></main>\n<section><article><label for=\"local\">Local time</label><br><select id=\"local\"></select><output id=\"here\"></output><div id=\"today\"></div></article><button id=\"swap\" aria-label=\"Swap cities\">⇄</button><article><label for=\"away\">Home time</label><br><select id=\"away\"></select><output id=\"second\"></output><div id=\"there\"></div></article></section>\n<p id=\"diff\" aria-live=\"polite\"></p><button id=\"explain\" aria-expanded=\"false\">How to read the GMT hand　＋</button>\n<p id=\"lesson\" hidden>The red hand circles the dial once a day. Read its tip against the inner 24-hour scale. At the top, 24 means midnight. At the bottom, 12 means noon.</p>\n<h2>Where you are. <em>Where your heart is.</em></h2>\n<footer>Interactive illustration of an analogue GMT watch.<br>Live times use your device clock. City selection is a feature of this demonstration.</footer>\n</div>"
 refresh=run
 
const cities={London:['Europe/London',140,301],Paris:['Europe/Paris',181,345],Berlin:['Europe/Berlin',282,302],Dubai:['Asia/Dubai',770,538],Karachi:['Asia/Karachi',874,550],Colombo:['Asia/Colombo',1000,728],Delhi:['Asia/Kolkata',977,490],Bangkok:['Asia/Bangkok',1226,626],Singapore:['Asia/Singapore',1288,779],'Hong Kong':['Asia/Hong_Kong',1379,550],Seoul:['Asia/Seoul',1518,427],Tokyo:['Asia/Tokyo',1640,442],

 'New York':['America/New_York'],'Los Angeles':['America/Los_Angeles'],
 Toronto:['America/Toronto'],Sydney:['Australia/Sydney'],Melbourne:['Australia/Melbourne'],
 Auckland:['Pacific/Auckland'],Doha:['Asia/Qatar',729,532],Riyadh:['Asia/Riyadh',673,540],
 Johannesburg:['Africa/Johannesburg'],'São Paulo':['America/Sao_Paulo']
}
const map=root.querySelector('.map')
const globe=document.createElementNS(map.namespaceURI,'g')
globe.setAttribute('stroke','#779cbc')
globe.setAttribute('fill','none')
globe.setAttribute('opacity','.45')
globe.innerHTML=Array.from({length:10},(_,i)=>'<ellipse cx="887" cy="444" rx="'+(82*(i+1))+'" ry="433"/>').join('')+
 Array.from({length:9},(_,i)=>'<path d="M70 '+(300+i*36)+' Q887 '+(-240+i*171)+' 1704 '+(300+i*36)+'"/>').join('')
map.prepend(globe)

const el=id=>root.getElementById(id),a=el('local'),b=el('away')

const closer=document.getElementById('meridianCloser')
const original=el('original')
const panel=document.createElementNS(original.namespaceURI,'svg')
panel.id='original'
panel.setAttribute('width',526)
panel.setAttribute('height',887)
original.replaceWith(panel)
original.removeAttribute('id')
panel.append(original)
const palettes={
 Atlantic:[91,'#000b15','#001222','#000c1a','#000e1c'],
 Polar:[614,'#fff5df','#f6e9d1','#e7d7bb','#ecdfc7'],
 Eclipse:[1139,'#101012','#1d1d1f','#111113','#19191b']
}
const mask=root.querySelector('path[d^="M351"]')
mask.insertAdjacentHTML('afterend','<defs><radialGradient id="blend"><stop offset=".975"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><circle id="fade" cx="249" cy="392" r="144" fill="url(#blend)"/><rect id="twelve" x="233" y="536" width="32" height="24" rx="7"/>')
function syncFinish(){
 const name=closer.dataset.finish?.split('-')[1]||'atlantic'
 const finish=name[0].toUpperCase()+name.slice(1)
 const label='Meridian '+finish
 const [x,...tones]=palettes[finish]
 const polar=finish==='Polar'
 const atlantic=finish==='Atlantic'
 panel.setAttribute('viewBox',x+' 0 526 887')
 original.setAttribute('x',atlantic?x:0)
 original.setAttribute('width',atlantic?526:1774)
 original.setAttribute('href',atlantic?'meridian-assets/demo-1.webp':'meridian-assets/frontal.webp')
 root.querySelector('header span').textContent=label+'　 /　 GMT'
 host.setAttribute('aria-label','Two Places. One Moment. Live '+label+' GMT demonstration')
 el('watch').setAttribute('aria-label','Zoom '+label+' dial')
 el('navy').querySelectorAll('stop').forEach((stop,i)=>stop.setAttribute('stop-color',tones[i]))
 mask.setAttribute('fill',tones[3])
 mask.style.display=''
 mask.setAttribute('fill',polar?'#ebddc3':tones[3])
 el('blend').querySelectorAll('stop').forEach(stop=>stop.setAttribute('stop-color',tones[3]))
 el('twelve').setAttribute('fill',polar?'#ecdec5':tones[3])
 for(const id of ['fade','twelve']) el(id).style.display=atlantic?'none':''
 el('date').parentNode.setAttribute('fill',polar?'#15181d':'#f9f7f4')
 el('date').setAttribute('fill','#f9f7f4')
 el('faceMetal').querySelectorAll('stop').forEach((stop,i)=>stop.setAttribute('stop-color',(polar?['#00132f','#005499','#003363','#000e27']:['#9a9794','#fff','#aaa8a7','#605c5b'])[i]))
 root.querySelectorAll('#hour path:last-child,#minute path:last-child').forEach(p=>p.setAttribute('fill',polar?'#1174b5':'#fff'))
 root.querySelectorAll('#gmt path:first-child,#seconds path:first-child').forEach(p=>p.setAttribute('fill',polar?'#233f60':'url(#metal)'))
}
new MutationObserver(syncFinish).observe(closer,{attributes:true,attributeFilter:['data-finish']})
syncFinish()
// Prefer browser zone data. The bundled zone.tab identifiers cover older browsers.
const {device,away}=window.meridianDefaults
const names={
 Calcutta:'Kolkata',Katmandu:'Kathmandu',Kiev:'Kyiv',Godthab:'Nuuk',Rangoon:'Yangon',
 Saigon:'Ho Chi Minh City',Asmera:'Asmara',Faeroe:'Faroe Islands',Truk:'Chuuk',Ponape:'Pohnpei',
 Sao_Paulo:'São Paulo',Bogota:'Bogotá',Reykjavik:'Reykjavík',St_Johns:"St. John’s",
 Curacao:'Curaçao',Cancun:'Cancún',DumontDUrville:"Dumont d’Urville",Enderbury:'Kanton',
 Coral_Harbour:'Atikokan',Ndjamena:'N’Djamena',Macau:'Macau',Macao:'Macau',Qatar:'Doha'
}
const zoneName=z=>{
 const key=z.split('/').pop()
 return names[key]||key.replaceAll('_',' ')
}
const zones=Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):'Europe/Andorra Asia/Dubai Asia/Kabul America/Antigua America/Anguilla Europe/Tirane Asia/Yerevan Africa/Luanda Antarctica/McMurdo Antarctica/Casey Antarctica/Davis Antarctica/DumontDUrville Antarctica/Mawson Antarctica/Palmer Antarctica/Rothera Antarctica/Syowa Antarctica/Troll Antarctica/Vostok America/Argentina/Buenos_Aires America/Argentina/Cordoba America/Argentina/Salta America/Argentina/Jujuy America/Argentina/Tucuman America/Argentina/Catamarca America/Argentina/La_Rioja America/Argentina/San_Juan America/Argentina/Mendoza America/Argentina/San_Luis America/Argentina/Rio_Gallegos America/Argentina/Ushuaia Pacific/Pago_Pago Europe/Vienna Australia/Lord_Howe Antarctica/Macquarie Australia/Hobart Australia/Melbourne Australia/Sydney Australia/Broken_Hill Australia/Brisbane Australia/Lindeman Australia/Adelaide Australia/Darwin Australia/Perth Australia/Eucla America/Aruba Europe/Mariehamn Asia/Baku Europe/Sarajevo America/Barbados Asia/Dhaka Europe/Brussels Africa/Ouagadougou Europe/Sofia Asia/Bahrain Africa/Bujumbura Africa/Porto-Novo America/St_Barthelemy Atlantic/Bermuda Asia/Brunei America/La_Paz America/Kralendijk America/Noronha America/Belem America/Fortaleza America/Recife America/Araguaina America/Maceio America/Bahia America/Sao_Paulo America/Campo_Grande America/Cuiaba America/Santarem America/Porto_Velho America/Boa_Vista America/Manaus America/Eirunepe America/Rio_Branco America/Nassau Asia/Thimphu Africa/Gaborone Europe/Minsk America/Belize America/St_Johns America/Halifax America/Glace_Bay America/Moncton America/Goose_Bay America/Blanc-Sablon America/Toronto America/Iqaluit America/Atikokan America/Winnipeg America/Resolute America/Rankin_Inlet America/Regina America/Swift_Current America/Edmonton America/Cambridge_Bay America/Inuvik America/Vancouver America/Creston America/Dawson_Creek America/Fort_Nelson America/Whitehorse America/Dawson Indian/Cocos Africa/Kinshasa Africa/Lubumbashi Africa/Bangui Africa/Brazzaville Europe/Zurich Africa/Abidjan Pacific/Rarotonga America/Santiago America/Coyhaique America/Punta_Arenas Pacific/Easter Africa/Douala Asia/Shanghai Asia/Urumqi America/Bogota America/Costa_Rica America/Havana Atlantic/Cape_Verde America/Curacao Indian/Christmas Asia/Nicosia Asia/Famagusta Europe/Prague Europe/Berlin Europe/Busingen Africa/Djibouti Europe/Copenhagen America/Dominica America/Santo_Domingo Africa/Algiers America/Guayaquil Pacific/Galapagos Europe/Tallinn Africa/Cairo Africa/El_Aaiun Africa/Asmara Europe/Madrid Africa/Ceuta Atlantic/Canary Africa/Addis_Ababa Europe/Helsinki Pacific/Fiji Atlantic/Stanley Pacific/Chuuk Pacific/Pohnpei Pacific/Kosrae Atlantic/Faroe Europe/Paris Africa/Libreville Europe/London America/Grenada Asia/Tbilisi America/Cayenne Europe/Guernsey Africa/Accra Europe/Gibraltar America/Nuuk America/Danmarkshavn America/Scoresbysund America/Thule Africa/Banjul Africa/Conakry America/Guadeloupe Africa/Malabo Europe/Athens Atlantic/South_Georgia America/Guatemala Pacific/Guam Africa/Bissau America/Guyana Asia/Hong_Kong America/Tegucigalpa Europe/Zagreb America/Port-au-Prince Europe/Budapest Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura Europe/Dublin Asia/Jerusalem Europe/Isle_of_Man Asia/Kolkata Indian/Chagos Asia/Baghdad Asia/Tehran Atlantic/Reykjavik Europe/Rome Europe/Jersey America/Jamaica Asia/Amman Asia/Tokyo Africa/Nairobi Asia/Bishkek Asia/Phnom_Penh Pacific/Tarawa Pacific/Kanton Pacific/Kiritimati Indian/Comoro America/St_Kitts Asia/Pyongyang Asia/Seoul Asia/Kuwait America/Cayman Asia/Almaty Asia/Qyzylorda Asia/Qostanay Asia/Aqtobe Asia/Aqtau Asia/Atyrau Asia/Oral Asia/Vientiane Asia/Beirut America/St_Lucia Europe/Vaduz Asia/Colombo Africa/Monrovia Africa/Maseru Europe/Vilnius Europe/Luxembourg Europe/Riga Africa/Tripoli Africa/Casablanca Europe/Monaco Europe/Chisinau Europe/Podgorica America/Marigot Indian/Antananarivo Pacific/Majuro Pacific/Kwajalein Europe/Skopje Africa/Bamako Asia/Yangon Asia/Ulaanbaatar Asia/Hovd Asia/Macau Pacific/Saipan America/Martinique Africa/Nouakchott America/Montserrat Europe/Malta Indian/Mauritius Indian/Maldives Africa/Blantyre America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Chihuahua America/Ciudad_Juarez America/Ojinaga America/Mazatlan America/Bahia_Banderas America/Hermosillo America/Tijuana Asia/Kuala_Lumpur Asia/Kuching Africa/Maputo Africa/Windhoek Pacific/Noumea Africa/Niamey Pacific/Norfolk Africa/Lagos America/Managua Europe/Amsterdam Europe/Oslo Asia/Kathmandu Pacific/Nauru Pacific/Niue Pacific/Auckland Pacific/Chatham Asia/Muscat America/Panama America/Lima Pacific/Tahiti Pacific/Marquesas Pacific/Gambier Pacific/Port_Moresby Pacific/Bougainville Asia/Manila Asia/Karachi Europe/Warsaw America/Miquelon Pacific/Pitcairn America/Puerto_Rico Asia/Gaza Asia/Hebron Europe/Lisbon Atlantic/Madeira Atlantic/Azores Pacific/Palau America/Asuncion Asia/Qatar Indian/Reunion Europe/Bucharest Europe/Belgrade Europe/Kaliningrad Europe/Moscow Europe/Simferopol Europe/Kirov Europe/Volgograd Europe/Astrakhan Europe/Saratov Europe/Ulyanovsk Europe/Samara Asia/Yekaterinburg Asia/Omsk Asia/Novosibirsk Asia/Barnaul Asia/Tomsk Asia/Novokuznetsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Chita Asia/Yakutsk Asia/Khandyga Asia/Vladivostok Asia/Ust-Nera Asia/Magadan Asia/Sakhalin Asia/Srednekolymsk Asia/Kamchatka Asia/Anadyr Africa/Kigali Asia/Riyadh Pacific/Guadalcanal Indian/Mahe Africa/Khartoum Europe/Stockholm Asia/Singapore Atlantic/St_Helena Europe/Ljubljana Arctic/Longyearbyen Europe/Bratislava Africa/Freetown Europe/San_Marino Africa/Dakar Africa/Mogadishu America/Paramaribo Africa/Juba Africa/Sao_Tome America/El_Salvador America/Lower_Princes Asia/Damascus Africa/Mbabane America/Grand_Turk Africa/Ndjamena Indian/Kerguelen Africa/Lome Asia/Bangkok Asia/Dushanbe Pacific/Fakaofo Asia/Dili Asia/Ashgabat Africa/Tunis Pacific/Tongatapu Europe/Istanbul America/Port_of_Spain Pacific/Funafuti Asia/Taipei Africa/Dar_es_Salaam Europe/Kyiv Africa/Kampala Pacific/Midway Pacific/Wake America/New_York America/Detroit America/Kentucky/Louisville America/Kentucky/Monticello America/Indiana/Indianapolis America/Indiana/Vincennes America/Indiana/Winamac America/Indiana/Marengo America/Indiana/Petersburg America/Indiana/Vevay America/Chicago America/Indiana/Tell_City America/Indiana/Knox America/Menominee America/North_Dakota/Center America/North_Dakota/New_Salem America/North_Dakota/Beulah America/Denver America/Boise America/Phoenix America/Los_Angeles America/Anchorage America/Juneau America/Sitka America/Metlakatla America/Yakutat America/Nome America/Adak Pacific/Honolulu America/Montevideo Asia/Samarkand Asia/Tashkent Europe/Vatican America/St_Vincent America/Caracas America/Tortola America/St_Thomas Asia/Ho_Chi_Minh Pacific/Efate Pacific/Wallis Pacific/Apia Asia/Aden Indian/Mayotte Africa/Johannesburg Africa/Lusaka Africa/Harare'.split(' ')
for(const zone of zones){
 const city=zoneName(zone)
 if(cities[city])continue
 if(!Intl.supportedValuesOf){
  try{new Intl.DateTimeFormat('en',{timeZone:zone})}catch{continue}
 }
 cities[city]=[zone]
}
// Additional destinations share the daylight-saving rules of their representative zones.
const destinations={
 'America/New_York':['Boston','Miami','Washington DC','Atlanta','Philadelphia','Orlando'],
 'America/Chicago':['Dallas','Houston','New Orleans','Austin','Nashville'],
 'America/Los_Angeles':['San Francisco','Seattle','Las Vegas','Portland'],
 'America/Denver':['Salt Lake City'],'America/Toronto':['Montréal','Ottawa'],
 'America/Sao_Paulo':['Rio de Janeiro'],'Europe/London':['Manchester','Edinburgh','Belfast'],
 'Europe/Paris':['Lyon','Nice'],'Europe/Madrid':['Barcelona'],'Europe/Rome':['Milan','Venice'],
 'Europe/Berlin':['Munich','Frankfurt'],'Europe/Zurich':['Geneva'],'Asia/Shanghai':['Beijing','Shenzhen'],
 'Asia/Tokyo':['Osaka','Kyoto'],'Asia/Kolkata':['Mumbai','Bengaluru','Chennai'],
 'Asia/Dubai':['Abu Dhabi'],'Asia/Karachi':['Lahore','Islamabad'],'Africa/Johannesburg':['Cape Town'],
 'Pacific/Auckland':['Wellington'],'Australia/Sydney':['Canberra']
}
for(const [zone,list] of Object.entries(destinations)){
 for(const city of list)if(!cities[city])cities[city]=[zone]
}
const localCity=Object.keys(cities).find(city=>cities[city][0]===device)
 || (device.includes('/')&&!device.startsWith('Etc/')?zoneName(device):'Local time')
if(!cities[localCity])cities[localCity]=[device]
const sortedCities=Object.keys(cities).sort((x,y)=>x.localeCompare(y,'en'))
for(const select of [a,b]){
 for(const city of sortedCities)select.add(new Option(city,city))
}
a.value=localCity
b.value=away==='Asia/Tokyo'?'Tokyo':'London'

const formats=new Map()
function read(city,now){
 const zone=cities[city][0]
 if(!formats.has(zone))formats.set(zone,new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'}))
 const c=Object.fromEntries(formats.get(zone).formatToParts(now).map(({type,value})=>[type,value]))
 const day=Date.UTC(+c.year,c.month-1,+c.day)
 return {m:c.hour*60+Number(c.minute),s:+c.second,day,time:c.hour+':'+c.minute,date:+c.day,label:new Date(day).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})}
}
let closingMinutes,angle,last='',lastMinute=-1,lastHere,lastAway
const closingPart=id=>purchase.shadowRoot.getElementById('awake-'+id)
let closingSeconds
function bindClosingDial(){
 closingSeconds=closingPart('seconds')
 lastMinute=-1
 last=''
}
bindClosingDial()
purchase.addEventListener('meridian-dial',()=>{bindClosingDial();run()})
function syncPair(seconds){
 const m=closingMinutes+seconds/60
 closingPart('hour').setAttribute('transform','rotate('+(m%720)/2+')')
 closingPart('minute').setAttribute('transform','rotate('+(m%60)*6+')')
}
function tick(){
 const now=new Date()
 const seconds='rotate('+now.getUTCSeconds()*6+')'
 el('seconds').setAttribute('transform',seconds)
 closingSeconds.setAttribute('transform',seconds)
 // City offsets change the hour and minute, never the seconds.
 const minute=Math.floor(now.getTime()/60000)
 if(lastMinute===minute&&lastHere===a.value&&lastAway===b.value)return syncPair(now.getUTCSeconds())
 lastMinute=minute;lastHere=a.value;lastAway=b.value
 const t=read(a.value,now),u=read(b.value,now)
 closingMinutes=t.m
 syncPair(t.s)
 closingPart('gmt').setAttribute('transform','rotate('+u.m/4+')')
 const date=closingPart('date')
 date.textContent=t.date
 date.setAttribute('textLength',t.date>9?'24':'13')
 date.setAttribute('lengthAdjust','spacingAndGlyphs')
 const key=[a.value,b.value,t.day,t.m,u.day,u.m].join()
 if(key===last)return
 last=key
 purchase.shadowRoot.querySelectorAll('label').forEach((label,i)=>{
  const city=i?b.value:a.value
  label.querySelector('span').textContent=city
  label.style.letterSpacing=city.length>=10?'.04em':''
  label.querySelector('time').textContent=i?u.time:t.time
 })
 el('here').textContent=t.time;el('second').textContent=u.time
 el('today').textContent=t.label;el('there').textContent=u.label
 el('date').textContent=t.date
 el('date').setAttribute('textLength',t.date>9?'24':'13')
 el('date').setAttribute('lengthAdjust','spacingAndGlyphs')
 el('hour').setAttribute('transform','rotate('+t.m/2+')')
 el('minute').setAttribute('transform','rotate('+t.m*6+')')
 const delta=u.m-t.m+(u.day-t.day)/60000,m=u.m
 if(angle===undefined)angle=m/4
const d=Math.abs(delta),h=Math.floor(d/60)
el('diff').textContent=delta?b.value+' is '+(h?h+' hour'+(h===1?'':'s')+' ':'')+(d%60?(d%60)+' minutes ':'')+(delta>0?'ahead of ':'behind ')+a.value+'.':'Both cities share the same time.'
angle+=((m/4-angle+540)%360+360)%360-180
el('gmt').style.transform='rotate('+angle+'deg)'
 }
let timer
function run(){clearTimeout(timer);if(!visible||document.hidden)return;tick();timer=setTimeout(run,1010-Date.now()%1000)}
function update(){
 window.dispatchEvent(new CustomEvent('meridian-home',{detail:{local:cities[a.value][0],away:cities[b.value][0]}}))
run()
let [,x,y]=cities[a.value],[,X,Y]=cities[b.value]
const globalRoute=x==null||X==null
map.querySelector('image').style.display=globalRoute?'none':''
globe.style.display=globalRoute?'':'none'
if(globalRoute){x=184;y=454;X=1590;Y=454}
for(const select of [a,b]){
 const length=select.value.length
 select.style.fontSize=length>=10?'clamp(13px,4vw,23px)':length>=8?'clamp(16px,4.7vw,25px)':''
}
el('route').style.display=a.value===b.value?'none':''
el('end').style.display=a.value===b.value?'none':''
for(let [id,cx,cy] of [['start',x,y],['end',X,Y]]){el(id).setAttribute('cx',cx);el(id).setAttribute('cy',cy)}
const path=el('route')
path.setAttribute('d','M'+x+' '+y+' Q'+(x+X)/2+' '+Math.max(8,Math.min(y,Y)-Math.abs(x-X)*.56)+' '+X+' '+Y)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)path.animate([{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],{duration:1100})
}
document.addEventListener('visibilitychange',()=>document.hidden?clearTimeout(timer):run());a.onchange=b.onchange=update
el('swap').onclick=()=>{const v=a.value;a.value=b.value;b.value=v;update()}
el('watch').onclick=function(){let z=this.classList.toggle('zoom');this.setAttribute('aria-pressed',z);this.querySelector('span').textContent=z?'− Reset':'＋ Zoom'}
el('explain').onclick=function(){let l=el('lesson');l.hidden=!l.hidden;this.setAttribute('aria-expanded',!l.hidden);this.textContent='How to read the GMT hand　'+(l.hidden?'＋':'−')}
update()

}
})()