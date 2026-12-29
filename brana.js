(()=>{const URLA='https://script.google.com/macros/s/AKfycbzmrT2DUrH2Qec-SOby6LgpPC-WDGaLjGProQO1Ao6V-3GuelE_tQZHpFg2OCDHvyGj/exec',$=i=>document.getElementById(i),TK='sng_tok',STU=/^\/studio(\.html)?\/?$/.test(location.pathname);
const lz={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const nb=s=>s.replace(/(^|\s)(\p{L}{1,2}) (?=\S)/gu,'$1$2\u00a0');
const pis=t=>{$('s').textContent=nb(t)};
const vol=async d=>{const c=new AbortController,t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(URLA,{method:'POST',body:JSON.stringify(d),signal:c.signal});return await r.json()}finally{clearTimeout(t)}};
let obs;const nacitaj=()=>obs||(obs=fetch('/obsah.bin?v=1798569566').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}));
/* titulok na plagáte sa poskladá, až keď si dnu */
const Z=STU?['TU SA MENIA','TEXTY']:['TU SÚ VŠETKY','PRAVIDLÁ'],ABC='ABCDEFGHIJKLMNOPRSTUVZ';let hot=false;const TICHO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mies=(n=0)=>['z1','z2'].forEach((i,k)=>$(i).textContent=[...Z[k]].map((c,j)=>c===' '||j<n?c:ABC[Math.random()*ABC.length|0]).join(''));
mies();const tm=TICHO?0:setInterval(()=>hot||mies(),130);
const otvor=async(r,t)=>{const k=r.k,b=new Uint8Array(await nacitaj()),q=Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const key=await crypto.subtle.importKey('raw',q,'AES-GCM',false,['decrypt']),p=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));
 const o=JSON.parse(await new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
 hot=true;clearInterval(tm);if(!TICHO)for(let n=1;n<14;n++){mies(n);await new Promise(r=>setTimeout(r,26))}
 const U={};for(const f in o.s){const [t,d]=o.s[f];U[f]=URL.createObjectURL(new Blob([Uint8Array.from(atob(d),c=>c.charCodeAt(0))],{type:t}))}
 window.IMG=Object.fromEntries(Object.entries(U).filter(x=>x[0].startsWith('img/')).map(([f,u])=>[f.slice(4,-5),u]));
 const st=document.createElement('style');st.textContent=(STU?o.c+o.cs:o.c).replace(/url\((\w+\.woff2)\)/g,(m,f)=>`url(${U[f]})`);document.head.append(st);$('bs').remove();
 window.SNG={up:r.up,nov:r.nov,skr:r.skr,ed:r.ed,ja:r.ja};if(STU){SNG.telo=o.h;SNG.vol=d=>vol({...d,t});document.title='SideNote štúdio'}
 document.body.innerHTML=STU?'':o.h;for(const j of STU?o.st:o.j){const s=document.createElement('script');s.textContent=j;document.body.append(s)}};
const chyba=()=>pis('Nepodarilo sa spojiť. Skús to o chvíľu znova.');
let mail='';const krok=n=>{$('f1').hidden=n!==1;$('f2').hidden=n!==2;$('p').textContent=nb(n===1?'Napíš svoj mail a pošleme ti kód. Žiadne heslo netreba.':`Ak je ${mail} na zozname, kód príde do minúty. Pozri aj spam.`);(n===1?$('m'):$('k')).focus()};
const cakaj=(f,x)=>f.querySelectorAll('button').forEach(b=>b.disabled=x);
const posli=async()=>{pis('Posielam kód.');cakaj($('f1'),true);cakaj($('f2'),true);try{await vol({a:'kod',m:mail});krok(2);pis('')}catch(e){chyba()}cakaj($('f1'),false);cakaj($('f2'),false)};
$('f1').onsubmit=ev=>{ev.preventDefault();mail=$('m').value.trim().toLowerCase();if(mail){lz.s('sng_mail',mail);posli();nacitaj().catch(()=>{obs=null})}};
$('f2').onsubmit=async ev=>{ev.preventDefault();const k=$('k').value.replace(/\D/g,'');if(k.length!==6)return pis('Kód má 6 čísel.');pis('Otváram.');cakaj($('f2'),true);try{const r=await vol({a:'over',m:mail,k});if(r.k){lz.s(TK,r.t);await otvor(r,r.t);return}pis(r.e==='zly'?'Kód nesedí, skús to ešte raz.':'Tento kód už neplatí. Pošli si nový.');$('k').select()}catch(e){chyba()}cakaj($('f2'),false)};
$('k').oninput=()=>{if($('k').value.replace(/\D/g,'').length===6)$('f2').requestSubmit()};
$('zn').onclick=()=>{$('k').value='';posli()};$('in').onclick=()=>{pis('');krok(1)};
(async()=>{$('m').value=lz.g('sng_mail')||'';const t=lz.g(TK);if(!t)return;document.querySelector('.kr').style.visibility='hidden';const von=()=>{document.querySelector('.kr').style.visibility=''};
 try{nacitaj().catch(()=>{});const r=await vol({a:'kluc',t});if(r.k){await otvor(r,t);return}lz.s(TK,null);von()}catch(e){von();chyba()}})();
})();
