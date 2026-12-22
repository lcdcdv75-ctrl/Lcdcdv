window.__pub=async function(PS){const W=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f,ms){for(let k=0;k<ms/250;k++){const v=f();if(v)return v;await W(250)}return null}
const out=[];
for(const P of PS){
 if(!document.querySelector('input[type=file]')){
  const c=await until(()=>document.querySelector('button[aria-label="Créer une Épingle ou un tableau"]'),8000); if(!c){out.push({i:P.i,err:'nocreate'});break}
  c.click(); const e=await until(()=>[...document.querySelectorAll('div,span,a,button')].find(x=>x.children.length===0&&x.innerText&&x.innerText.trim()==='Épingle'),4000); if(!e){out.push({i:P.i,err:'nomenu'});break}
  e.click();
 }
 const inp=await until(()=>document.querySelector('input[type=file]'),10000); if(!inp){out.push({i:P.i,err:'noinput'});break}
 await W(1000);
 const b=await new Promise(res=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);c.toBlob(res,'image/jpeg',0.92)};i.onerror=()=>res(null);i.src=P.img});
 if(!b){out.push({i:P.i,err:'img'});break}
 const dt=new DataTransfer();dt.items.add(new File([b],'catalogue.jpg',{type:'image/jpeg'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
 await W(2500);
 const S=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set;
 const T=document.querySelector('textarea[placeholder="Ajoutez un titre"]');S.call(T,P.t);T.dispatchEvent(new Event('input',{bubbles:true}));
 const L=document.querySelector('textarea[placeholder="Ajoutez un lien de destination"]');S.call(L,P.link);L.dispatchEvent(new Event('input',{bubbles:true}));L.dispatchEvent(new Event('blur',{bubbles:true}));
 const D=await until(()=>document.querySelector('[contenteditable=true]'),5000);if(!D){out.push({i:P.i,err:'nodesc'});break}D.focus();document.execCommand('insertText',false,P.d);
 await W(800);
 if(document.querySelector('[data-test-id="board-dropdown-select-button"]')?.innerText.trim()!==P.b){document.querySelector('[data-test-id="board-dropdown-select-button"]').click();
  const it=await until(()=>document.querySelector('[data-test-id="board-row-'+P.b+'"]'),6000); if(it){it.click();await W(1500);}}
 await W(2000);
 const bd2=document.querySelector('[data-test-id="board-dropdown-select-button"]')?.innerText.trim();
 const acting=document.body.innerText.slice(0,400).includes('Profil de Le Comptoir');
 const dl=(document.querySelector('[contenteditable=true]')?.innerText||'').trim().length; if(!(acting&&bd2===P.b)){out.push({i:P.i,err:'guard',acting,bd:bd2,dl});break}
 const B=[...document.querySelectorAll('button,div[role=button]')].find(e=>e.innerText&&e.innerText.trim()==='Publier');B.click();
 const ok=await until(()=>document.body.innerText.includes('Vous avez créé une Épingle'),20000);
 if(!ok){out.push({i:P.i,err:'nopublishconfirm'});break}
 out.push({i:P.i,ok:1});(window.__log=window.__log||[]).push(P.i);
 const el=document.elementFromPoint(innerWidth-60,innerHeight-40);el.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));el.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));el.click();
 await until(()=>!document.querySelector('input[type=file]')&&!document.body.innerText.includes('Vous avez créé une Épingle'),8000);
 await W(1500);
}
return JSON.stringify(out)
};
window.__mkb=async function(name){const W=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f,ms){for(let k=0;k<ms/250;k++){const v=f();if(v)return v;await W(250)}return null}
const c=await until(()=>document.querySelector('button[aria-label="Créer une Épingle ou un tableau"]'),8000); c.click();
const e=await until(()=>[...document.querySelectorAll('div,span,a,button')].find(x=>x.children.length===0&&x.innerText&&x.innerText.trim()==='Tableau'),4000); e.click();
const I=await until(()=>document.getElementById('boardEditName'),6000);const S=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
I.focus();S.call(I,name);I.dispatchEvent(new Event('input',{bubbles:true}));await W(800);
if(document.getElementById('secret').checked) return 'secret?';
[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.trim()==='Créer').click();
await until(()=>document.body.innerText.includes('0 Épingle'),8000);await W(1000);return location.href};
window.__mkb2=async n=>{const u=await __mkb(n);history.back();await new Promise(r=>setTimeout(r,3500));return u+' -> '+location.href};
"ok"