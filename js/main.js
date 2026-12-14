const PAGES=[['index.html','Home'],['services.html','Services'],['industries.html','Industries'],['about.html','About'],['team.html','Team'],['hire.html','Hire & Get Hired'],['contact.html','Contact']];
const SERVICES=[['Permanent Staffing','Full-time hires across operations, sales, documentation and support roles.'],['Executive & Leadership Hiring','Senior and managerial hires, handled with confidentiality.'],['Bulk & Volume Hiring','Many roles filled at once for warehouses, terminals and branches.'],['Contract Staffing','Temporary and project-based teams for peak seasons.'],['HR Consulting','Help with job descriptions, screening and hiring processes.']];
const INDUSTRIES=['Logistics & Transportation','Freight Forwarding','Shipping & Maritime','NVOCC','Supply Chain & Distribution','Warehousing & 3PL','Customs Clearance & EXIM','Pharmaceutical & Healthcare','Manufacturing & Engineering','Industrial & Flexible Packaging','E-commerce & Retail','Courier & Express Services','Import & Export','FMCG','Corporate Services & Professional Services'];
// To show real logos, replace a name with an <img> tag, e.g. '<img src="assets/clients/geodis.png" alt="Geodis" height="36">'
const CLIENTS=['Logisteed','Abrao','Geodis','Ontime','Alonso','Cliffline','Good rich','Mastermarine','Pentagon','Navio','Ontime International','Connect Cargo','Global Logistics Solutions','Sar Logistics','Worldwide Logistics','Skyways Group'];
const here=location.pathname.split('/').pop()||'index.html';
const $=s=>document.querySelector(s);
$('#hd').innerHTML=`<header><div class="wrap nav"><a href="index.html"><img src="assets/logo.png" alt="Aone HR Services"></a><button id="mb" aria-label="Menu">&#9776;</button><nav id="nv">${PAGES.map(([u,t])=>`<a href="${u}" class="${u==here?'on':''}${u=='hire.html'?' btn':''}">${t}</a>`).join('')}</nav></div></header>`;
$('#mb').onclick=()=>$('#nv').classList.toggle('open');
$('#ft').innerHTML=`<footer><div class="wrap"><div class="grid"><div><img src="assets/logo.png" alt="" height="44" style="background:#fff;padding:4px 8px;border-radius:6px"><p style="margin-top:10px">Connecting talent with opportunity.</p></div><div><h4>Pages</h4>${PAGES.map(([u,t])=>`<a href="${u}">${t}</a>`).join('')}</div><div><h4>Contact</h4><a href="tel:+918433832709">8433832709</a><a href="mailto:sales@aonehr.in">sales@aonehr.in</a><p>Seawoods, Navi Mumbai 400706</p><a href="https://www.linkedin.com/in/aonehr-services-smithaa-nair-b9736317" target="_blank" rel="noopener">LinkedIn</a></div></div><p class="copy">&copy; ${new Date().getFullYear()} Aone HR Services. All rights reserved.</p></div></footer>`;
const put=(id,html)=>{const e=document.getElementById(id);if(e)e.innerHTML=html};
put('sv',SERVICES.map(([t,d])=>`<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join(''));
put('ind',INDUSTRIES.map(i=>`<div class="tile">${i}</div>`).join(''));
const L=CLIENTS.map(c=>`<div class="logo">${c}</div>`).join('');
put('belt',`<div class="track">${L}${L}</div>`);
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x==b));document.querySelectorAll('form[data-tab]').forEach(f=>f.hidden=f.dataset.tab!=b.dataset.t)});
if(location.hash=='#candidate'){const b=document.querySelector('[data-t=candidate]');if(b)b.click()}
