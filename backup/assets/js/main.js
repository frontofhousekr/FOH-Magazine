{
const SIZE={'0745':[1170,657],'0122':[1600,1200],'1001':[1600,1200],'9780':[1600,1200],'2421':[1200,1600],'2105':[1200,1600],'2868':[1200,1600]};
const CAT={essay:'Essay',interview:'Interview','field-note':'Field Note'};
const cap=s=>s[0].toUpperCase()+s.slice(1);
let L='ko';try{L=localStorage.getItem('foh-lang')||'ko'}catch(e){}
const T=(p,k)=>L==='en'&&p.en&&p.en[k]!=null?p.en[k]:p[k];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const im=([k,w,h],a,lazy)=>`<img src="/assets/img/${k}.jpg" width="${w}" height="${h}" alt="${esc(a)}"${lazy?' loading="lazy"':''}>`;
const pills=p=>`<div class="pills"><button class="pl" data-c="${p.cat}"><span>${CAT[p.cat]}</span></button>${p.tags.map(t=>`<button class="pl" data-t="${t}"><span>${cap(t)}</span></button>`).join('')}<span class="dt">${p.date}</span></div>`;
let F={c:null,t:null,y:null};
const match=p=>(!F.c||p.cat===F.c)&&(!F.t||p.tags.includes(F.t))&&(!F.y||p.date.endsWith(F.y));
const active=()=>F.c||F.t||F.y;
const PAGE=location.pathname.replace(/^\/|\/?(index\.html)?$/g,'');
const qs=()=>{const u=new URLSearchParams();if(F.c)u.set('category',F.c);if(F.t)u.set('tag',F.t);if(F.y)u.set('year',F.y);const s=u.toString();return '/'+(s?'?'+s:'')};
{const u=new URLSearchParams(location.search);F={c:u.get('category'),t:u.get('tag'),y:u.get('year')}}
function setF(k,v,toggle){F[k]=toggle&&F[k]===v?null:v;syncF();rows();if(PAGE==='index')return;if(PAGE){location.href=qs();return}history.replaceState(null,'',qs());home()}
function syncF(){$$('#filters button').forEach(b=>{const k=b.dataset.c?'c':b.dataset.t?'t':'y',v=b.dataset[k];b.classList.toggle('on',F[k]===v);b.classList.toggle('dim',!P.some(p=>k==='c'?p.cat===v:k==='t'?p.tags.includes(v):p.date.endsWith(v)))})}
function home(){
  const list=P.filter(match);
  $('#status').textContent=active()?`[ ${[F.c&&CAT[F.c],F.t&&cap(F.t),F.y].filter(Boolean).join(' · ')} ] ${list.length} ${list.length===1?'post':'posts'}`:'[ Latest ]';
  $('#wall').innerHTML=list.length?list.map((p,i)=>`<div class="card"><a href="/${p.id}/"><h2>${esc(p.title)}</h2></a><a class="pic" href="/${p.id}/" aria-label="${esc(p.title)}">${im(p.img,T(p,'alt'),i>0)}</a>${pills(p)}<a href="/${p.id}/"><p>${esc(T(p,'card')||T(p,'dek'))}</p></a></div>`).join(''):'<p class="empty"></p>';
  show('home');
}
function rows(){
  const q=$('#q').value.trim().toLowerCase();
  const list=P.filter(p=>match(p)&&(!q||[p.title,CAT[p.cat],p.tags.join(' '),p.date].join(' ').toLowerCase().includes(q)));
  $('#rows').innerHTML=list.map(p=>`<tr data-id="${p.id}" tabindex="0"><td>${esc(p.title)}</td><td>${CAT[p.cat]}</td><td>${p.tags.map(cap).join(', ')}</td><td>${p.date}</td></tr>`).join('');
  $('#none').hidden=list.length>0;
}
function show(v){
  $('#home').style.display=v==='home'?'':'none';$('#index').style.display=v==='index'?'block':'none';$('#art').style.display=v==='art'?'block':'none';
  $$('.box').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
}
function sec([lab,big,txt,x],i){
  let h=`<div class="sh"><div class="lab">${esc(lab)}</div><h2>${esc(big)}</h2></div><div class="col">${txt?[].concat(txt).map(t=>`<p>${esc(t)}</p>`).join(''):''}${x&&x.ul?`<ul class="ul">${x.ul.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}${x&&x.gl?`<div class="gl">${x.gl.map(([t,d])=>`<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>`:''}</div>`;
  if(x&&x.gal)h+=`<div class="gal"><div class="tr">${x.gal.map(([k,c])=>`<figure>${im([k,...SIZE[k]],c,true)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></div>`;
  if(x&&x.q)h+=`<div class="pq"><p>${esc(x.q)}</p></div>`;
  return h;
}
function galInit(){$$('.gal .tr').forEach(t=>{let x0=0,s0=0,on=false,moved=false;
  t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;on=true;moved=false;x0=e.clientX;s0=t.scrollLeft;t.setPointerCapture(e.pointerId);t.classList.add('drag')});
  t.addEventListener('pointermove',e=>{if(!on)return;const d=e.clientX-x0;if(Math.abs(d)>3)moved=true;t.scrollLeft=s0-d});
  const up=()=>{on=false;t.classList.remove('drag')};t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);
  t.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation()}},true)})}
function article(p){
  $('#art').innerHTML=`<a class="x" href="/" aria-label="Close">x</a><div class="top"><h1>${esc(p.title)}</h1>${pills(p)}<div class="cred">${p.date.replace(/\./g,'. ').trim()}<br>Text: <u>FOH</u> · Photos: FOH</div></div><figure class="hero">${im(p.img,T(p,'alt'),false)}${p.where?`<figcaption>${esc(p.where)}</figcaption>`:''}</figure><p class="lead">${esc(T(p,'dek'))}</p>${T(p,'body').map(sec).join('')}`;
  show('art');galInit();placeX();document.title=`${p.title} — FOH Magazine`;
}
document.addEventListener('click',e=>{const b=e.target.closest('.pl');if(!b)return;e.preventDefault();if(b.dataset.c)setF('c',b.dataset.c,false);else setF('t',b.dataset.t,false)});
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.c?'c':b.dataset.t?'t':'y';setF(k,b.dataset[k],true)});
$('#q').addEventListener('input',rows);
$('#rows').addEventListener('click',e=>{const r=e.target.closest('tr');if(r)location.href=`/${r.dataset.id}/`});
$('#rows').addEventListener('keydown',e=>{const r=e.target.closest('tr');if(r&&e.key==='Enter')location.href=`/${r.dataset.id}/`});
$$('.box').forEach(a=>a.addEventListener('click',e=>{if(a.dataset.v==='home'&&!PAGE){e.preventDefault();F={c:null,t:null,y:null};syncF();history.replaceState(null,'','/');home()}}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#art').style.display==='block')location.href='/'});
function setL(l){L=l;try{localStorage.setItem('foh-lang',l)}catch(e){}document.documentElement.lang=l==='en'?'en':'ko';$$('#lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));route()}
$('#lang').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setL(b.dataset.l)});
function route(){
  if(PAGE==='index'){rows();show('index');return}
  const p=P.find(x=>x.id===PAGE);if(p)return article(p);
  home();
}
/* old #links (e.g. /#foh) → new folder pages */
{const h=location.hash.slice(1),old={foh:'FOH001'};if(h==='index')location.replace('/index/');else if(old[h]||P.some(x=>x.id===h))location.replace(`/${old[h]||h}/`);else if(h)history.replaceState(null,'',location.pathname+location.search)}
/* content protection: no right-click, image drag or copy */
['contextmenu','dragstart','copy','cut'].forEach(t=>document.addEventListener(t,e=>{if(!e.target.closest||!e.target.closest('input'))e.preventDefault()}));
/* keep the close button just below the header so it never covers 한국어/EN */
function placeX(){const x=$('.x');if(x)x.style.top=$('header').getBoundingClientRect().bottom+6+'px'}
addEventListener('resize',placeX);
syncF();setL(L);
}
