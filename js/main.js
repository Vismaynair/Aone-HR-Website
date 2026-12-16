document.documentElement.classList.add('anim');
const PAGES=[['index.html','Home'],['services.html','Services'],['industries.html','Industries'],['about.html','About'],['team.html','Team'],['hire.html','Hire & Get Hired'],['contact.html','Contact']];
const ICONS=['<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/>','<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z"/>','<path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20a7 7 0 0 1 14 0M14 14.5a7 7 0 0 1 8 5.5"/>','<path d="M7 3h10v18H7zM10 7h4M10 11h4M10 15h2"/>','<path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>'];
const icon=i=>`<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[i%ICONS.length]}</svg></span>`;
const SERVICES=[['Permanent Staffing','Full-time hires across operations, sales, documentation and support roles.'],['Executive & Leadership Hiring','Senior and managerial hires, handled with confidentiality.'],['Bulk & Volume Hiring','Many roles filled at once for warehouses, terminals and branches.'],['Contract Staffing','Temporary and project-based teams for peak seasons.'],['HR Consulting','Help with job descriptions, screening and hiring processes.']];
const INDUSTRIES=['Logistics & Transportation','Freight Forwarding','Shipping & Maritime','NVOCC','Supply Chain & Distribution','Warehousing & 3PL','Customs Clearance & EXIM','Pharmaceutical & Healthcare','Manufacturing & Engineering','Industrial & Flexible Packaging','E-commerce & Retail','Courier & Express Services','Import & Export','FMCG','Corporate Services & Professional Services'];
// Client logos for the conveyor belt. To show a real logo, save it in assets/clients/ (PNG or SVG, transparent background)
// and replace the name with its file name, e.g. 'geodis.png'. Names without a file extension show as text tiles.
const CLIENTS=['logisteed.png','abrao-group.png','geodis.png','ontime.png','alonso.png','cliffline.png','goodrich.png','master-group.png','pentagon-freight.png','navio.png','connect-cargo.png','global-logistics.png','sar.png','worldwide.png','skyways-group.png'];
const here=location.pathname.split('/').pop()||'index.html';
const $=s=>document.querySelector(s);
$('#hd').innerHTML=`<header><div class="wrap nav"><a href="index.html"><img class="lg" src="assets/logo.png" alt="Aone HR Services"><img class="lw" src="assets/logo-white.png" alt="" aria-hidden="true"></a><button id="mb" aria-label="Menu">&#9776;</button><nav id="nv">${PAGES.map(([u,t])=>`<a href="${u}" class="${u==here||u=='hire.html'&&here.startsWith('hire-')?'on':''}${u=='hire.html'?' btn':''}">${t}</a>`).join('')}</nav></div></header>`;
if(here=='index.html'){document.body.classList.add('home');const hd=document.querySelector('header');const f=()=>hd.classList.toggle('scrolled',scrollY>30);f();addEventListener('scroll',f,{passive:true})}
$('#mb').onclick=()=>$('#nv').classList.toggle('open');
$('#ft').innerHTML=`<footer><div class="wrap"><div class="grid"><div><img src="assets/logo.png" alt="" height="44" style="background:#fff;padding:4px 8px;border-radius:6px"><p style="margin-top:10px">Connecting talent with opportunity.</p></div><div><h4>Pages</h4>${PAGES.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div><div><h4>Contact</h4><a href="tel:+918433832709">+91 8433832709</a><a href="mailto:sales@aonehr.in">sales@aonehr.in</a><p>Seawoods, Navi Mumbai 400706</p><a href="https://www.linkedin.com/in/aone-hr-services" target="_blank" rel="noopener">LinkedIn</a></div></div><p class="copy">&copy; ${new Date().getFullYear()} Aone HR Services. All rights reserved.</p></div></footer>`;
const put=(id,html)=>{const e=document.getElementById(id);if(e)e.innerHTML=html};
put('sv',SERVICES.map(([t,d],i)=>`<div class="card">${icon(i)}<h3>${t}</h3><p>${d}</p></div>`).join(''));
put('ind',INDUSTRIES.map(i=>`<div class="tile">${i}</div>`).join(''));
const isImg=c=>/\.(png|svg|webp|jpe?g)$/i.test(c),cname=c=>c.replace(/\.[a-z]+$/i,'').replace(/[-_]/g,' ').replace(/\b\w/g,m=>m.toUpperCase());
const L=CLIENTS.map(c=>`<div class="logo${isImg(c)?' img':''}">${isImg(c)?`<img src="assets/clients/${c}" alt="${cname(c)}" decoding="async">`:c}</div>`).join('');
put('belt',`<div class="track">${L}${L}</div>`);

// Forms are sent by our Google Apps Script (emails sales@aonehr.in with any resume / JD attached).
// They go in the background the moment Send is pressed, then our own thank-you page opens.
// FORM_URL is the script's Web app link (empty = fall back to FormSubmit).
const FORM_URL='https://script.google.com/macros/s/AKfycbx4E9h1iVYWB30FQNU6mh_T6XdiiYCWFDcMM4MpObwn1lZifS38_sGuL1iJR_1E_IHd/exec';
const THANKS=new URL('thanks.html',location.href).href;
document.querySelectorAll('input[name="_next"]').forEach(i=>i.value=THANKS);
const b64=file=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(file)});
document.querySelectorAll('form[action*="formsubmit.co"]').forEach(f=>{
 if(!f.querySelector('[name=_captcha]'))f.insertAdjacentHTML('afterbegin','<input type="hidden" name="_captcha" value="false">');
 const btn=f.querySelector('button[type=submit],button:not([type])'),label=btn&&btn.textContent;
 let note=f.querySelector('.form-note');if(!note){note=document.createElement('p');note.className='form-note';note.setAttribute('role','status');f.appendChild(note)}
 const send=async signal=>{
  if(!FORM_URL){const r=await fetch(f.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',body:new FormData(f),headers:{Accept:'application/json'},signal});
   const j=await r.json().catch(()=>({}));if(!r.ok||String(j.success)==='false')throw new Error(j.message||'HTTP '+r.status);return}
  const fields={},files=[];let subject='New website form',honey='';
  for(const [k,v] of new FormData(f)){
   if(v instanceof File){if(v.size)files.push({field:k,name:v.name,type:v.type,data:await b64(v)});continue}
   if(k=='_subject')subject=v;else if(k=='_honey')honey=v;else if(k[0]!='_'&&String(v).trim())fields[k]=v}
  // text/plain keeps this a "simple" request, so the browser sends it straight away with no extra check first
  const r=await fetch(FORM_URL,{method:'POST',body:JSON.stringify({subject,fields,files,_honey:honey}),headers:{'Content-Type':'text/plain;charset=utf-8'},signal});
  const j=await r.json().catch(()=>({}));if(!r.ok||!j.success)throw new Error(j.message||'HTTP '+r.status)};
 f.addEventListener('submit',async e=>{e.preventDefault();if(f.dataset.busy)return;f.dataset.busy=1;
  if(btn){btn.disabled=true;btn.textContent='Sending…'}note.textContent='';
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),120000);
  try{await send(ctl.signal);location.href=THANKS}
  catch(err){console.warn('Form send failed:',err);delete f.dataset.busy;if(btn){btn.disabled=false;btn.textContent=label}
   note.innerHTML='Sorry, that did not go through. Please try again, or email us at <a href="mailto:sales@aonehr.in">sales@aonehr.in</a>.'}
  finally{clearTimeout(t)}});
 addEventListener('pageshow',()=>{delete f.dataset.busy;if(btn){btn.disabled=false;btn.textContent=label}});
});
// Attachments up to 10 MB each.
document.querySelectorAll('input[type="file"]').forEach(i=>i.onchange=()=>{const f=i.files[0];i.setCustomValidity(f&&f.size>10*1024*1024?'Please attach a file smaller than 10 MB.':'')});


// Hero headline: wrap each word so it can rise in one after another
document.querySelectorAll('.split').forEach(h=>{h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span class="w" aria-hidden="true"><span style="animation-delay:${.15+i*.09}s">${w}</span></span>`).join(' ')});
// Fade and slide content up as it scrolls into view; cards in a row follow each other
const RV='.about-media,.about-copy,section h2,section .sub,.card,.tile,details:not(.multi),.strip-label,.pg h1,.pg p,.mini-steps li,.form-card,.cta .btn';
const items=[...document.querySelectorAll(RV)].filter(e=>!e.closest('.hero')&&!e.parentElement.closest('.about-copy'));
items.forEach(e=>{e.classList.add('rv');const p=e.parentElement;if(p.classList.contains('grid'))e.style.setProperty('--d',[...p.children].indexOf(e)%4*0.1+'s')});
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){const t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.style.removeProperty('--d'),1500)}}),{rootMargin:'0px 0px -8% 0px'});items.forEach(e=>io.observe(e))}else items.forEach(e=>e.classList.add('in'));
// Rolling word in headings: each word slides up and the next rolls in from below
document.querySelectorAll('.rotator').forEach(r=>{const words=r.dataset.words.split('|');const h=r.closest('h1,h2');if(h)h.setAttribute('aria-label',h.textContent.replace(r.textContent,'').trim()+' '+words.join(', '));r.innerHTML=words.map((w,i)=>`<span class="${i?'':'on'}" aria-hidden="true">${w}</span>`).join('');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const sp=[...r.children];let i=0;setInterval(()=>{const cur=sp[i];i=(i+1)%sp.length;sp.forEach(x=>x.classList.remove('out'));cur.classList.remove('on');cur.classList.add('out');sp[i].classList.add('on')},2500)});
// How we recruit: scroll story. The card in the middle third of the screen becomes active; the red line fills
// down to its node and the pinned counter rolls to its number.
(()=>{const st=document.getElementById('story');if(!st)return;
const line=st.querySelector('.st-line'),rail=st.querySelector('.st-rail'),tail=st.querySelector('.st-tail'),steps=[...st.querySelectorAll('.st-step')],col=st.querySelector('.st-col'),now=st.querySelector('.st-now'),cnt=st.querySelector('.st-count');
let cur=-1,raf=0,ys=[];
const nodeY=s=>{const n=s.querySelector('.st-node');return s.offsetTop+n.offsetTop+n.offsetHeight/2};
const layout=()=>{ys=steps.map(nodeY);rail.style.top=ys[0]+'px';rail.style.height=ys[ys.length-1]-ys[0]+'px';cur=-1};
const set=i=>{if(i===cur)return;const first=cur<0;cur=i;col.style.setProperty('--i',i);cnt.textContent=String(i+1).padStart(2,'0');tail.style.height=ys[i]-ys[0]+'px';
 steps.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('past',k<i)});
 if(first){now.textContent=steps[i].dataset.t;return}
 now.classList.add('swap');setTimeout(()=>{now.textContent=steps[cur].dataset.t;now.classList.remove('swap')},200)};
const upd=()=>{raf=0;const mid=innerHeight*.5;let i=0,best=1e9;
 steps.forEach((s,k)=>{const r=s.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<best){best=d;i=k}});set(i)};
const req=()=>{if(!raf)raf=requestAnimationFrame(upd)};
addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{layout();req()});
layout();upd();addEventListener('load',()=>{layout();upd()})})();

// Hire page doors: hover eases a door open; clicking swings it wide, zooms the hall into it and walks through to that page.
// Coming back from a door page ("Back to the doors" or the browser's back button) plays the same thing in reverse.
(()=>{const ds=document.getElementById('doors');if(!ds)return;
const pill=document.getElementById('enterPill'),B=document.body;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let busy=false;
const door=k=>ds.querySelector('.door.'+k);
const aim=d=>{const f=d.querySelector('.opening').getBoundingClientRect(),b=ds.getBoundingClientRect();
ds.style.transformOrigin=`${f.left+f.width/2-b.left}px ${f.top+f.height*.55-b.top}px`;
ds.style.setProperty('--z',Math.max(innerWidth/f.width,innerHeight/f.height)*1.3)};
const reset=()=>{busy=false;B.classList.remove('entering','reversing','still','backing');ds.style.removeProperty('--z');ds.style.transformOrigin='';ds.querySelectorAll('.door').forEach(d=>d.classList.remove('open','chosen'))};
// Reverse (going back to the doors): start inside the doorway in the white light, the light lifts,
// you back out of the doorway (fast at first, slowing as the hall comes into view), then the door swings shut.
const back=k=>{const d=door(k);if(!d)return reset();
B.classList.add('still');B.classList.remove('entering','reversing');ds.style.transform='';void B.offsetWidth;
d.classList.add('open','chosen');
const f=d.querySelector('.opening').getBoundingClientRect(),b=ds.getBoundingClientRect();
const cx=f.left+f.width/2,cy=f.top+f.height*.5,X=innerWidth/2-cx,Y=innerHeight/2-cy,S=Math.max(innerWidth/f.width,innerHeight/f.height)*1.15;
ds.style.transformOrigin=`${cx-b.left}px ${cy-b.top}px`;ds.style.transition='none';
const put=e=>{ds.style.transform=`translate(${X*(1-e)}px,${Y*(1-e)}px) scale(${Math.exp(Math.log(S)*(1-e))})`};
put(0);B.classList.add('entering','backing');void B.offsetWidth;B.classList.remove('still');B.classList.add('reversing');
let done=false;const finish=()=>{if(done)return;done=true;B.classList.remove('backing');ds.style.transform='';ds.style.transition='';
d.classList.remove('open');setTimeout(reset,1100)};
setTimeout(()=>{B.classList.remove('entering');                       // the light lifts
setTimeout(()=>{const t0=performance.now(),D=1300;                       // then back out of the doorway
const step=now=>{if(done)return;const p=Math.min(1,(now-t0)/D);put(1-Math.pow(1-p,3));if(p>.45)B.classList.remove('backing');p<1?requestAnimationFrame(step):finish()};
requestAnimationFrame(step);setTimeout(finish,D+800)},360)},60)};
const comingBack=()=>{let k=null;try{const v=JSON.parse(sessionStorage.getItem('doorBack')||'null');sessionStorage.removeItem('doorBack');if(v&&Date.now()-v.t<15000)k=v.k}catch(_){}return reduce?null:k};
const k0=comingBack();if(k0)back(k0);
// Browser back can bring this page back from the browser's memory instead of loading it. Load it fresh instead,
// so the back button plays exactly the same reverse animation as the "Back to the doors" link.
addEventListener('pageshow',e=>{if(!e.persisted)return;let v=null;try{v=sessionStorage.getItem('doorBack')}catch(_){}
if(v&&!reduce){location.reload();return}reset()});
// "Click to enter" label follows the mouse over a door
if(matchMedia('(hover:hover)').matches)ds.querySelectorAll('.door').forEach(d=>{
d.addEventListener('mousemove',e=>{pill.style.left=e.clientX+'px';pill.style.top=e.clientY+'px';pill.classList.toggle('seek',d.classList.contains('seek'));pill.classList.add('on')});
d.addEventListener('mouseleave',()=>pill.classList.remove('on'))});
ds.querySelectorAll('.door').forEach(d=>d.addEventListener('click',e=>{
if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
e.preventDefault();if(busy)return;busy=true;
const go=()=>{try{sessionStorage.setItem('door','1')}catch(_){}location.href=d.href};
if(reduce)return go();
d.classList.add('open','chosen');
setTimeout(()=>{aim(d);B.classList.add('entering');setTimeout(go,1150)},350)}))})();

// Employer / job seeker pages: if we arrived through a door, fade in from the door's light.
(()=>{if(!document.body.classList.contains('room-page'))return;
let k=null;try{k=sessionStorage.getItem('door');sessionStorage.removeItem('door')}catch(_){}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(k&&!reduce){const o=document.createElement('div');o.className='arrive-fade';document.body.appendChild(o);o.addEventListener('animationend',()=>o.remove())}
// Leaving: going back to the doors (link or browser back) tells the doors page to play the entry in reverse.
// Any other link (logo, menu, other door) or sending the form leaves normally with no animation.
const kind=document.body.classList.contains('seek-page')?'seek':'emp';let other=false;
const mark=()=>{try{sessionStorage.setItem('doorBack',JSON.stringify({k:kind,t:Date.now()}))}catch(_){}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented)return;
if(a.classList.contains('back')&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.button)){e.preventDefault();mark();other=true;
if(reduce){location.href=a.href;return}
const o=document.createElement('div');o.className='leave-fade';document.body.appendChild(o);setTimeout(()=>location.href=a.href,450);return}
other=true},true);
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',()=>other=true));
addEventListener('pagehide',()=>{if(!other)mark()});
addEventListener('pageshow',e=>{if(e.persisted){other=false;document.querySelectorAll('.leave-fade').forEach(o=>o.remove())}})})();

// Multi-select dropdowns: tick several options; the chosen ones are sent as one comma-separated field.
document.querySelectorAll('details.multi').forEach(d=>{const out=d.parentElement.querySelector('input[type=hidden]'),txt=d.querySelector('.ms-text'),boxes=[...d.querySelectorAll('input[type=checkbox]')];
const upd=()=>{const v=boxes.filter(b=>b.checked).map(b=>b.value);out.value=v.join(', ');txt.textContent=v.length?v.join(', '):'Select locations';txt.classList.toggle('empty',!v.length);txt.scrollLeft=txt.scrollWidth};
boxes.forEach(b=>b.onchange=upd);upd();
// the mouse wheel scrolls the picked locations sideways inside the box
txt.addEventListener('wheel',e=>{if(txt.scrollWidth>txt.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){txt.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
document.addEventListener('click',e=>{if(d.open&&!d.contains(e.target))d.open=false});
d.addEventListener('keydown',e=>{if(e.key=='Escape'){d.open=false;d.querySelector('summary').focus()}})});

// Page-to-page slide (set up in style.css) on every page, except moves between the doors page and the
// Employer / Job Seeker pages, which keep only the door animations.
(()=>{const name=u=>{try{return new URL(u).pathname.split('/').pop()||'index.html'}catch(_){return ''}};
const ROOMS=['hire-employer.html','hire-job-seeker.html'];
const skip=(from,to)=>(from=='hire.html'&&ROOMS.includes(to))||(to=='hire.html'&&ROOMS.includes(from));
addEventListener('pageswap',e=>{if(!e.viewTransition)return;const to=e.activation&&e.activation.entry&&e.activation.entry.url;
if(skip(name(location.href),to?name(to):''))e.viewTransition.skipTransition()});
addEventListener('pagereveal',e=>{if(!e.viewTransition)return;const a=window.navigation&&navigation.activation,from=a&&a.from&&a.from.url;
if(skip(from?name(from):'',name(location.href)))e.viewTransition.skipTransition()})})();
