/* Enregistrement sur le téléphone (IndexedDB) : dossiers, modèles modifiés, photos et fichiers. Rien n'est envoyé sur internet. */
{
const $=i=>document.getElementById(i),P=r=>new Promise((o,n)=>{r.onsuccess=()=>o(r.result);r.onerror=()=>n(r.error)});
let base;const urls={},mem={},subs={};
const fin=t=>new Promise((o,n)=>{t.oncomplete=()=>o();t.onerror=t.onabort=()=>n(t.error||Error('Enregistrement impossible.'))});
const ouvrir=()=>{const r=indexedDB.open('dossiers-installation',1);r.onupgradeneeded=()=>{r.result.createObjectStore('docs');r.result.createObjectStore('fichiers')};return P(r)};
const mettre=(m,k,v)=>{const t=base.transaction(m,'readwrite');v===undefined?t.objectStore(m).delete(k):t.objectStore(m).put(v,k);return fin(t)};
const tout=async m=>{const t=base.transaction(m).objectStore(m),[k,v]=await Promise.all([P(t.getAllKeys()),P(t.getAll())]);return k.map((x,i)=>[x,v[i]])};
const dire=c=>subs[c]?.({docs:Object.entries(mem).filter(([k])=>k.startsWith(c+'/')).map(([k,d])=>({id:k.split('/')[1],data:()=>d})),metadata:{fromCache:false}});
const fichiers=d=>Object.values(d?.values||{}).flatMap(v=>Array.isArray(v)?v:v?.p||[]).map(x=>x?.id).filter(i=>i in urls);
const ecrire=async(p,v)=>{const old=mem[p];await mettre('docs',p,v);if(v===undefined){delete mem[p];for(const i of fichiers(old))oter(i)}else mem[p]=v;dire(p.split('/')[0])};
const oter=async i=>{await mettre('fichiers',i,undefined);URL.revokeObjectURL(urls[i]);delete urls[i]};
window.PONT={url:i=>urls[i]||'',
db:{doc:p=>({set:v=>ecrire(p,v),update:v=>ecrire(p,{...mem[p],...v,values:{...mem[p]?.values,...v.values}}),delete:()=>ecrire(p,undefined)}),collection:c=>({onSnapshot(f){subs[c]=f;setTimeout(()=>dire(c))}})},
assets:{upload:async b=>{if(!/^image\/|^application\/pdf$/.test(b.type))throw Error('Seuls les images et les PDF sont acceptés.');const i=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join(''),c=new Blob([await b.arrayBuffer()],{type:b.type});try{await mettre('fichiers',i,c)}catch{throw Error('Plus assez de place sur le téléphone.')}urls[i]=URL.createObjectURL(c);return{id:i,contentType:b.type}},delete:oter},
downloads:{save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}},
user:{canEdit:async()=>false}};
/* Mot de passe des modèles : acces.json ne contient qu'une empreinte, jamais le mot de passe */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),oct=h=>new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)));
const calc=async(m,sel,tours)=>hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:oct(sel),iterations:tours},await crypto.subtle.importKey('raw',new TextEncoder().encode(m),'PBKDF2',false,['deriveBits']),256));
PONT.verifier=async m=>{let a;try{const r=await fetch('acces.json');if(!r.ok)throw 0;a=await r.json()}catch{throw Error('Le fichier acces.json est introuvable.')}return await calc(m,a.sel,a.tours)===a.empreinte};
PONT.nouvelAcces=async m=>{const sel=hex(crypto.getRandomValues(new Uint8Array(16))),tours=600000;return{sel,tours,empreinte:await calc(m,sel,tours)}};
const go=nom=>{window.MOI={id:'local',nom};$('login').hidden=true;$('app').hidden=false;const s=document.createElement('script');s.src='app.js';document.body.append(s)};
(async()=>{if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{});
try{window.MODELES=await(await fetch('modeles.json')).json();base=await ouvrir();for(const[k,v]of await tout('docs'))mem[k]=v;for(const[k,v]of await tout('fichiers'))urls[k]=URL.createObjectURL(v)}catch(e){$('login').hidden=false;$('l-f').querySelector('label').hidden=$('l-b').hidden=true;$('l-p').textContent="L'application n'a pas pu s'ouvrir. Quittez la navigation privée, vérifiez le réseau et réessayez.";return}
let nom='';try{nom=JSON.parse(localStorage.getItem('di-nom'))||''}catch{}if(nom)return go(nom);
$('login').hidden=false;$('l-f').onsubmit=e=>{e.preventDefault();const n=$('l-nom').value.trim();if(!n)return;try{localStorage.setItem('di-nom',JSON.stringify(n))}catch{}go(n)}})();
}
