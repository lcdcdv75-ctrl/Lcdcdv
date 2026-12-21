(async(D)=>{const S=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<40&&!document.querySelector('#fehelix-uploader');i++)await S(500);await S(1500);
const sv=(e,v)=>{Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),'value').set.call(e,v);['input','change','blur'].forEach(t=>e.dispatchEvent(new Event(t,{bubbles:true})))};
const del=()=>[...document.querySelectorAll('button')].filter(b=>/^Supprimer la photo/.test(b.getAttribute('aria-label')||''));
for(let i=0;i<30&&del().length;i++){const b=del();b[b.length-1].click();await S(600);}
const R='https://raw.githubusercontent.com/lcdcdv75-ctrl/Lcdcdv/main/photos-annonces/';const fs=[];for(const [i,u] of D.u.entries()){const bl=await (await fetch(R+u)).blob();fs.push(new File([bl],`p${i+1}.jpg`,{type:'image/jpeg'}));}
const dt=new DataTransfer();fs.forEach(f=>dt.items.add(f));const inp=document.querySelector('#fehelix-uploader');inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
const q=n=>document.querySelector(`input[name=${n}]`);sv(q('title'),D.t);sv(q('price'),D.p+',00');sv(q('quantity'),String(D.q));if(q('autoDeclineAmount'))sv(q('autoDeclineAmount'),D.o+',00');
const d=document.querySelector('#se-rte-frame__summary').contentDocument,ed=d.querySelector('.se-rte-editor__rich');ed.focus();const r=d.createRange();r.selectNodeContents(ed);d.getSelection().removeAllRanges();d.getSelection().addRange(r);d.execCommand('insertHTML',false,D.h);ed.blur();
for(let i=0;i<40&&del().length<D.u.length;i++)await S(500);await S(2500);
const st={ph:del().length,t:q('title').value,p:q('price').value,raw:document.querySelector('textarea[name=description]').value.slice(3,40)};
if(st.ph!==D.u.length||st.t!==D.t||!st.raw.startsWith(D.h.slice(3,30)))return {ERR:st};
[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Mettre en vente gratuitement').click();
for(let i=0;i<40;i++){await S(1000);const m=document.body.innerText.match(/désormais publiée[\s\S]{0,200}?Numéro-(\d+)/);if(m)return {OK:m[1],k:D.k};const e=[...document.querySelectorAll('[role=alert],.page-notice--attention,.inline-notice--attention')].map(x=>x.innerText.trim()).filter(Boolean);if(e.length&&i>5)return {ERR:e.slice(0,3)};}
return {ERR:'timeout',txt:document.body.innerText.slice(0,300)};})
