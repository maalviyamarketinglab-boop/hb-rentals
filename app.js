/* HB Rental — Netlify version. Listings and settings come from /content/*.json,
   edited at /admin (Decap CMS). Visit requests and owner leads go to Netlify Forms. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="i"><use href="#i-${n}"/></svg>`;
const SLOTS=[['10–12 AM',12],['12–2 PM',14],['2–4 PM',16],['4–6 PM',18],['6–8 PM',20]];
const BUDGET={rent:[['0-15000','Under ₹15k'],['15000-30000','₹15k–30k'],['30000-60000','₹30k–60k'],['60000-150000','₹60k–1.5 L'],['150000-1e12','₹1.5 L+']],sale:[['0-5000000','Under ₹50 L'],['5000000-10000000','₹50 L–1 Cr'],['10000000-30000000','₹1–3 Cr'],['30000000-1e13','₹3 Cr+']]};
const CAT={rent:'Flats & houses for rent',sale:'Flats & houses for sale'};
const SUB={rent:'Flats and houses ready to move in.',sale:'Flats and houses to own, with clear pricing per sq ft.'};

let props=[],settings={},loaded=false;
const F={cat:'rent',q:'',bhk:'',furn:'',type:'',budget:'',sort:'new'};

const trim0=s=>s.replace(/\.?0+$/,'');
const inr=n=>{n=+n||0;if(n>=1e7)return'₹'+trim0((n/1e7).toFixed(2))+' Cr';if(n>=1e5)return'₹'+trim0((n/1e5).toFixed(2))+' L';return'₹'+n.toLocaleString('en-IN')};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fdate=s=>{const[y,m,d]=String(s).slice(0,10).split('-').map(Number);if(!y)return'';return new Date(y,m-1,d).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})};
const bhkLabel=p=>+p.bhk===0?'1 RK':(p.bhk||'?')+' BHK';
const typeOf=p=>['House','Independent house','Villa'].includes(p.type)?'House':'Flat';
const priceHtml=p=>p.kind==='sale'?esc(inr(p.price)):esc(inr(p.price))+'<small> /month</small>';
const psf=p=>p.kind==='sale'&&+p.area>0?'₹'+Math.round(p.price/p.area).toLocaleString('en-IN')+'/sq ft':'';
const digits=s=>String(s||'').replace(/\D/g,'');
const waNum=s=>{let d=digits(s);if(d.length===10)d='91'+d;return d};
const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const safeUrl=u=>{if(typeof u!=='string')return'';u=u.trim();if(/^https:\/\//.test(u))return u;if(/^\/?images\//.test(u))return u.startsWith('/')?u:'/'+u;return''};
const live=()=>props.filter(p=>p.status!=='hidden');
const inCat=p=>(p.kind||'rent')===F.cat;
const noimg=(t='Photos coming soon')=>`<div class="noimg"><svg viewBox="0 0 24 24"><use href="#i-home"/></svg><span>${t}</span></div>`;
const photos=p=>(p.photos||[]).map(x=>safeUrl(typeof x==='string'?x:(x&&(x.image||x.url))||'')).filter(Boolean);
function cover(p){const u=photos(p)[0];return u?`<img src="${esc(u)}" alt="${esc(p.title)}" loading="lazy">`:noimg()}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.remove('hide');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.add('hide'),3200)}

/* ---------- cards ---------- */
function card(p){
  const n=photos(p).length,ps=psf(p),addr=[p.locality,p.city].filter(Boolean).join(', ');
  const f=[`<span class="f" title="Bedrooms">${ic('bed')}${+p.bhk===0?'1RK':esc(p.bhk)}</span>`];if(+p.baths)f.push(`<span class="f" title="Bathrooms">${ic('bath')}${esc(p.baths)}</span>`);if(+p.area)f.push(`<span class="f" title="Area">${ic('area')}${esc((+p.area).toLocaleString('en-IN'))}</span>`);
  return `<article class="card"><button class="ph" type="button" data-open="${esc(p.id)}" aria-label="View ${esc(p.title)}">${cover(p)}
  <span class="badges">${p.status==='rented'?`<span class="badge d">${p.kind==='sale'?'Sold':'Rented out'}</span>`:''}<span class="badge">${esc(typeOf(p))} · ${p.kind==='sale'?'For sale':'For rent'}</span></span>
  ${n>1?`<span class="badge d pc">${n} photos</span>`:''}</button>
  <div class="cb"><div class="meta"><span class="addr">${esc(addr)}</span>${f.join('')}</div><h3>${esc(p.title)}</h3>
  <div class="crow"><div><div class="price">${priceHtml(p)}</div>${ps?`<span class="psf">${esc(ps)}</span>`:''}</div><button class="go" type="button" data-open="${esc(p.id)}" aria-label="Open ${esc(p.title)}">${ic('arrow')}</button></div></div></article>`;
}
function renderMost(){
  const a=live().filter(p=>p.status!=='rented').sort((x,y)=>(!!y.featured-!!x.featured)||((photos(y).length>0)-(photos(x).length>0))||(x._i-y._i)).slice(0,9);
  $('#most').classList.toggle('hide',loaded&&!a.length);
  $('#track').innerHTML=a.map(card).join('');dots();
}
function dots(){const tr=$('#track');const per=Math.max(1,Math.round(tr.clientWidth/((tr.firstElementChild?.offsetWidth||1)+26)));const n=Math.max(1,Math.ceil(tr.children.length/per));const i=Math.min(n-1,Math.round(tr.scrollLeft/Math.max(1,tr.scrollWidth-tr.clientWidth)*(n-1))||0);$('#cdots').innerHTML=Array.from({length:n},(_,k)=>`<i class="${k===i?'on':''}"></i>`).join('');$('#cnav').classList.toggle('hide',n<2)}
function renderLocs(){
  const m={};live().forEach(p=>{const l=(p.locality||'').trim();if(!l)return;(m[l]=m[l]||{n:0,city:p.city,img:''}).n++;if(!m[l].img)m[l].img=photos(p)[0]||''});
  const a=Object.entries(m).sort((x,y)=>y[1].n-x[1].n).slice(0,8);
  $('#localities').classList.toggle('hide',!a.length);
  $('#lgrid').innerHTML=a.map(([l,v])=>`<button class="loc" type="button" data-loc="${esc(l)}">${v.img?`<img src="${esc(v.img)}" alt="" loading="lazy">`:noimg('')}<span><b>${esc(l)}</b><small>${esc(v.city||'')} · ${v.n} home${v.n>1?'s':''}</small></span></button>`).join('');
}
function visible(){
  let a=live().filter(inCat);
  if(F.q){const q=F.q.toLowerCase();a=a.filter(p=>[p.title,p.locality,p.city,p.address,typeOf(p)].join(' ').toLowerCase().includes(q))}
  if(F.bhk){const b=+F.bhk;a=a.filter(p=>b===1?(+p.bhk<=1):b===4?(+p.bhk>=4):+p.bhk===b)}
  if(F.furn)a=a.filter(p=>p.furnishing===F.furn);
  if(F.type)a=a.filter(p=>typeOf(p)===F.type);
  if(F.budget){const[lo,hi]=F.budget.split('-').map(Number);a=a.filter(p=>+p.price>=lo&&+p.price<hi)}
  a.sort(F.sort==='lo'?(x,y)=>x.price-y.price:F.sort==='hi'?(x,y)=>y.price-x.price:(x,y)=>x._i-y._i);
  return a;
}
function fillBudget(sel){const cur=F.budget,b=BUDGET[F.cat];sel.innerHTML=`<option value="">${sel.id==='budgetTop'?'Any':'Any budget'}</option>`+b.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');sel.value=b.some(x=>x[0]===cur)?cur:''}
function renderGrid(){
  $('#listTitle').textContent=CAT[F.cat];
  fillBudget($('#fBudget'));fillBudget($('#budgetTop'));F.budget=$('#fBudget').value;
  $$('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===F.cat));
  const L=live();$('#stCount').textContent=L.length;$('#stLoc').textContent=new Set(L.map(p=>(p.locality||'').trim().toLowerCase()).filter(Boolean)).size;
  if(!loaded){$('#grid').innerHTML='';return}
  const a=visible();
  $('#listSub').textContent=a.length?`${SUB[F.cat]} ${a.length} available.`:SUB[F.cat];
  $('#grid').innerHTML=a.length?a.map(card).join(''):`<div class="empty"><b>${props.length?'No homes match these filters':'New homes are on the way'}</b>${props.length?'Try Rent or Buy, clear a filter or search another locality.':'Check back soon, or message us and we\'ll help you find one.'}</div>`;
}

/* ---------- detail + booking ---------- */
let cur=null,sel={date:'',slot:''};
function slotPast(date,end){const n=new Date();return date===ymd(n)&&n.getHours()>=end-1}
function openDetail(id){
  const p=props.find(x=>x.id===id);if(!p)return;cur=p;sel={date:'',slot:''};
  const ph=photos(p);
  const slides=ph.length?ph.map((u,i)=>`<img src="${esc(u)}" alt="${esc(p.title)} photo ${i+1}">`).join(''):noimg();
  const days=[];const t=new Date();for(let i=0;i<14;i++)days.push(new Date(t.getFullYear(),t.getMonth(),t.getDate()+i));
  const todayFull=SLOTS.every(s=>slotPast(ymd(t),s[1]));
  const spec=[['Type',typeOf(p)],['Configuration',bhkLabel(p)],[p.kind==='sale'?'Price':'Rent',p.kind==='sale'?inr(p.price):inr(p.price)+'/mo'],[p.kind==='sale'?'Maintenance':'Deposit',p.deposit?inr(p.deposit)+(p.kind==='sale'?'/mo':''):'—'],['Size',p.area?(+p.area).toLocaleString('en-IN')+' sq ft':'—'],['Bathrooms',p.baths||'—'],['Furnishing',p.furnishing||'—'],['Floor',p.floor||''],['Available',p.available?fdate(p.available):'Now'],['Preferred',p.tenants||'Anyone']].filter(x=>x[1]!=='');
  const closed=p.status==='rented',ps=psf(p),wa=waNum(settings.whatsapp);
  $('#detailBody').innerHTML=`<button class="x" type="button" data-close="detail" aria-label="Close">×</button>
  <div class="dgrid"><div>
    <div class="gal"><div class="gtrack" id="gtrack" tabindex="0">${slides}</div>
    ${ph.length>1?`<button class="gnav p" type="button" data-g="-1" aria-label="Previous photo">${ic('left')}</button><button class="gnav n" type="button" data-g="1" aria-label="Next photo">${ic('right')}</button>`:''}
    ${ph.length?`<span class="badge gcount" id="gcount">1 / ${ph.length}</span>`:''}</div>
    ${ph.length>1?`<div class="thumbs" id="thumbs">${ph.map((u,i)=>`<button type="button" data-t="${i}" aria-label="Photo ${i+1}" aria-current="${i===0}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`:''}
    <div class="dinfo"><div class="meta">${ic('pin')}<span class="addr">${esc([p.address,p.locality,p.city].filter(Boolean).join(', '))}</span></div><h2>${esc(p.title)}</h2><div class="price">${priceHtml(p)}</div>${ps?`<span class="psf">${esc(ps)}</span>`:''}
      <div class="spec">${spec.map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>
      ${(p.amenities||[]).length?`<b style="font-weight:500">Amenities</b><ul class="ams">${p.amenities.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:''}
      ${p.desc?`<p class="desc">${esc(p.desc)}</p>`:''}
      <div class="share"><button class="btn ghost sm" type="button" id="copyLink">Copy link</button>${wa.length>=11?`<a class="btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent('Hi HB Rental, I have a question about "'+p.title+'" ('+[p.locality,p.city].filter(Boolean).join(', ')+').')}">${ic('wa')}Ask on WhatsApp</a>`:''}</div>
    </div></div>
  <div class="book" id="bookPane">${closed?`<h3>${p.kind==='sale'?'This home is sold':'This home is rented out'}</h3><p style="color:var(--mute)">Browse other homes nearby, or contact us and we'll suggest similar ones.</p><button class="btn" type="button" data-close="detail">See other homes</button>`:`
    <h3>Book a visit</h3><p style="margin:0 0 6px;color:var(--mute);font-size:14px">Free, no obligation. We'll confirm by call or WhatsApp.</p>
    <span class="blabel">Date</span>
    <div class="days" role="group" aria-label="Date">${days.map((d,i)=>`<button type="button" class="day" data-day="${ymd(d)}" aria-pressed="false"${i===0&&todayFull?' disabled':''}><span>${i===0?'Today':d.toLocaleDateString('en-IN',{weekday:'short'})}</span><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-IN',{month:'short'})}</span></button>`).join('')}</div>
    <span class="blabel">Time</span>
    <div class="slots" role="group" aria-label="Time">${SLOTS.map(([s])=>`<button type="button" class="chip" data-slot="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
    <form class="bf" id="bookForm" novalidate>
      <label class="f">Your name<input id="bName" autocomplete="name" required></label>
      <label class="f">Mobile number<input id="bPhone" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile" required></label>
      <label class="f">Anything we should know? <small>Optional</small><textarea id="bNote" rows="2" placeholder="e.g. moving in March, family of 3"></textarea></label>
      <div class="err" id="bErr"></div>
      <button class="btn" type="submit" id="bGo">${ic('cal')}Request visit</button>
    </form>`}
  </div></div>`;
  $('#detail').classList.remove('hide');document.body.style.overflow='hidden';
  const tr=$('#gtrack');tr.addEventListener('scroll',()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);const c=$('#gcount');if(c)c.textContent=(i+1)+' / '+ph.length;$$('#thumbs button').forEach((b,j)=>b.setAttribute('aria-current',j===i))},{passive:true});
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});
  $('#bookForm')?.addEventListener('submit',submitBooking);
  $('#copyLink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]+'#'+p.id);toast('Link copied')}catch(e){toast('Copy not allowed here')}});
  if(location.hash!=='#'+p.id)history.replaceState(null,'','#'+p.id);
}
function refreshSlots(){$$('.slots .chip').forEach(b=>{const s=SLOTS.find(x=>x[0]===b.dataset.slot);const past=sel.date&&slotPast(sel.date,s[1]);b.disabled=!!past;if(past&&sel.slot===s[0]){sel.slot='';b.setAttribute('aria-pressed','false')}})}
function go(d){const tr=$('#gtrack');if(!tr)return;const i=Math.round(tr.scrollLeft/tr.clientWidth)+d;const n=tr.children.length;tr.scrollTo({left:((i+n)%n)*tr.clientWidth,behavior:'smooth'})}
function closeOv(id){$('#'+id).classList.add('hide');if(['detail','owner'].every(x=>$('#'+x).classList.contains('hide')))document.body.style.overflow='';if(id==='detail'){cur=null;if(location.hash&&!['#how','#browse','#localities','#most'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)}}

function waText(t){const n=waNum(settings.whatsapp);return n.length>=11?'https://wa.me/'+n+'?text='+encodeURIComponent(t):''}
async function netlifyForm(name,fields){
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':name,...fields}).toString()});return r.ok}catch(e){return false}
}
function fallbackHtml(title,wa){const contact=[settings.phone&&`Call ${esc(settings.phone)}`,settings.email&&esc(settings.email)].filter(Boolean).join(' · ');return`<div class="msg"><h3>${title}</h3><p>We couldn't send this online right now. Please send it to our team${wa?' on WhatsApp':''}.</p>${wa?`<a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">${ic('wa')}Send on WhatsApp</a>`:''}${contact?`<p style="margin-top:12px">${contact}</p>`:''}</div>`}
async function submitBooking(e){
  e.preventDefault();const err=$('#bErr');err.textContent='';
  const name=$('#bName').value.trim(),phone=digits($('#bPhone').value),note=$('#bNote').value.trim();
  if(!sel.date){err.textContent='Pick a date for your visit.';return}
  if(!sel.slot){err.textContent='Pick a time window.';return}
  if(name.length<2){err.textContent='Enter your name.';return}
  if(phone.length<10){err.textContent='Enter a valid 10-digit mobile number.';return}
  const p=cur,loc=[p.locality,p.city].filter(Boolean).join(', ');
  const btn=$('#bGo');btn.disabled=true;btn.textContent='Sending…';
  const ok=await netlifyForm('visit',{property:p.title,locality:loc,date:fdate(sel.date),slot:sel.slot,name,phone,note});
  const wa=waText(`Hi HB Rental, I'd like to visit "${p.title}" (${loc}).\nDate: ${fdate(sel.date)}\nTime: ${sel.slot}\nName: ${name}\nPhone: ${phone}${note?'\nNote: '+note:''}`);
  $('#bookPane').innerHTML=ok?`<div class="msg good"><h3>Visit requested</h3><p>${esc(fdate(sel.date))}, ${esc(sel.slot)}. Our team will call ${esc(phone)} to confirm.</p>${wa?`<a class="btn ghost" href="${esc(wa)}" target="_blank" rel="noopener">${ic('wa')}Also message us</a>`:''}</div>`:fallbackHtml('One more step',wa);
}

/* ---------- owner lead ---------- */
function openOwner(){
  $('#ownerBody').innerHTML=`<h2>List your property</h2><p style="color:var(--mute);margin:-8px 0 18px">Share a few details and we'll call you to photograph, price and list it.</p>
  <form id="ownForm" class="bf" novalidate><div class="eg" style="grid-template-columns:1fr 1fr">
  <label class="f">Your name<input id="oName" autocomplete="name"></label><label class="f">Mobile number<input id="oPhone" inputmode="tel" autocomplete="tel"></label>
  <label class="f">I want to<select id="oKind"><option value="Rent it out">Rent it out</option><option value="Sell it">Sell it</option></select></label><label class="f">Property type<select id="oType"><option>Flat</option><option>House</option></select></label>
  <label class="f">Locality<input id="oLoc" placeholder="e.g. Powai"></label><label class="f">City<input id="oCity" placeholder="e.g. Mumbai"></label>
  <label class="f" style="grid-column:1/-1">Expected rent or price (₹) <small>Optional</small><input id="oPrice" inputmode="numeric"></label></div>
  <div class="err" id="oErr"></div><button class="btn" type="submit" id="oGo">Send details</button></form>`;
  $('#ownForm').addEventListener('submit',submitOwner);
  $('#owner').classList.remove('hide');document.body.style.overflow='hidden';
}
async function submitOwner(e){
  e.preventDefault();const err=$('#oErr');err.textContent='';
  const L={name:$('#oName').value.trim(),phone:digits($('#oPhone').value),purpose:$('#oKind').value,type:$('#oType').value,locality:$('#oLoc').value.trim(),city:$('#oCity').value.trim(),expected_price:digits($('#oPrice').value)};
  if(L.name.length<2){err.textContent='Enter your name.';return}
  if(L.phone.length<10){err.textContent='Enter a valid 10-digit mobile number.';return}
  if(!L.locality){err.textContent='Enter the locality.';return}
  const b=$('#oGo');b.disabled=true;b.textContent='Sending…';
  const ok=await netlifyForm('owner-lead',L);
  const wa=waText(`Hi HB Rental, I'd like to ${L.purpose.toLowerCase()} — my ${L.type} in ${[L.locality,L.city].filter(Boolean).join(', ')}.${L.expected_price?'\nExpected: '+inr(L.expected_price):''}\nName: ${L.name}\nPhone: ${L.phone}`);
  $('#ownerBody').innerHTML=ok?`<div class="msg good"><h3>Thank you, ${esc(L.name)}</h3><p>Our team will call ${esc(L.phone)} shortly to plan photos and pricing.</p><button class="btn" type="button" data-close="owner">Done</button></div>`:fallbackHtml('Almost there',wa);
}

/* ---------- settings ---------- */
function setPic(el,u,fallback){if(!el)return;const k=u||'none';if(el.dataset.u===k)return;el.dataset.u=k;el.innerHTML=u?`<img src="${esc(u)}" alt="">`:fallback}
function renderSettings(){
  const s=settings,h=safeUrl(s.hero_image),w=safeUrl(s.section_image)||h||(live().map(p=>photos(p)[0]).find(Boolean)||'');
  document.body.classList.toggle('photo',!!h);setPic($('#hpic'),h,'<div class="ph0"></div>');
  const hp=$('#howpic');const badge=hp.querySelector('.badge2').outerHTML;const k=w||'none';if(hp.dataset.u!==k){hp.dataset.u=k;hp.innerHTML=(w?`<img src="${esc(w)}" alt="">`:'<div class="noimg"></div>')+badge}
  const bits=[s.phone&&`Call ${esc(s.phone)}`,s.email&&esc(s.email),s.address&&esc(s.address)].filter(Boolean);
  const wa=waNum(s.whatsapp);if(wa.length>=11){bits.push(`<a href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp us</a>`);$('#fab').href='https://wa.me/'+wa;$('#fab').classList.remove('hide')}else $('#fab').classList.add('hide');
  $('#foot').innerHTML=bits.join(' · ')||'Homes for rent and sale';
}

function route(){const h=location.hash.slice(1);$$('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav==='home'));if(h&&props.some(p=>p.id===h)&&(!cur||cur.id!==h))openDetail(h)}
function renderAll(){renderMost();renderLocs();renderGrid();renderSettings()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
  if(d.open){openDetail(d.open)}
  else if(d.close){closeOv(d.close)}
  else if('owner' in d){openOwner()}
  else if(d.g){go(+d.g)}
  else if(d.c){const tr=$('#track');tr.scrollBy({left:+d.c*tr.clientWidth*.9,behavior:'smooth'})}
  else if(d.t!=null&&t.closest('#thumbs')){const tr=$('#gtrack');tr.scrollTo({left:+d.t*tr.clientWidth,behavior:'smooth'})}
  else if(d.day){sel.date=d.day;$$('.day').forEach(b=>b.setAttribute('aria-pressed',b===t));refreshSlots()}
  else if(d.slot){sel.slot=d.slot;$$('.slots .chip').forEach(b=>b.setAttribute('aria-pressed',b===t))}
  else if(d.cat){F.cat=d.cat;renderGrid()}
  else if(d.loc){F.q=d.loc;$('#q').value=d.loc;const p=live().find(x=>x.locality===d.loc);if(p&&!inCat(p))F.cat=p.kind||'rent';renderGrid();$('#browse').scrollIntoView({behavior:'smooth'})}
  else if(t.id==='fClear'){Object.assign(F,{q:'',bhk:'',furn:'',type:'',budget:'',sort:'new'});$('#q').value='';['#fBhk','#bhkTop','#fFurn','#fType'].forEach(s=>$(s).value='');$('#fSort').value='new';renderGrid()}
});
['detail','owner'].forEach(id=>$('#'+id).addEventListener('click',e=>{if(e.target.id===id)closeOv(id)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){for(const id of ['owner','detail'])if(!$('#'+id).classList.contains('hide')){closeOv(id);break}}});
$('#track').addEventListener('scroll',()=>{clearTimeout(dots.t);dots.t=setTimeout(dots,80)},{passive:true});
const ro=new ResizeObserver(()=>dots());ro.observe($('#track'));
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();F.q=$('#q').value.trim();F.bhk=$('#bhkTop').value;$('#fBhk').value=F.bhk;F.budget=$('#budgetTop').value;renderGrid();$('#browse').scrollIntoView({behavior:'smooth'})});
$('#q').addEventListener('input',e=>{F.q=e.target.value.trim();renderGrid()});
$('#bhkTop').addEventListener('change',e=>{F.bhk=e.target.value;$('#fBhk').value=F.bhk;renderGrid()});
$('#budgetTop').addEventListener('change',e=>{F.budget=e.target.value;renderGrid()});
$('#fBhk').addEventListener('change',e=>{F.bhk=e.target.value;$('#bhkTop').value=F.bhk;renderGrid()});
$('#fFurn').addEventListener('change',e=>{F.furn=e.target.value;renderGrid()});
$('#fType').addEventListener('change',e=>{F.type=e.target.value;renderGrid()});
$('#fBudget').addEventListener('change',e=>{F.budget=e.target.value;renderGrid()});
$('#fSort').addEventListener('change',e=>{F.sort=e.target.value;renderGrid()});
window.addEventListener('hashchange',route);

/* Netlify Identity: send invited/logged-in editors to the admin page */
if(window.netlifyIdentity){window.netlifyIdentity.on('init',u=>{if(!u)window.netlifyIdentity.on('login',()=>{document.location.href='/admin/'})})}

/* ---------- data ---------- */
renderGrid();
(async()=>{
  try{
    const [a,b]=await Promise.all([fetch('/content/listings.json',{cache:'no-cache'}).then(r=>r.json()),fetch('/content/settings.json',{cache:'no-cache'}).then(r=>r.json()).catch(()=>({}))]);
    const list=Array.isArray(a)?a:(a.properties||[]);const used={};
    props=list.map((p,i)=>{let id=p.id?slug(p.id):slug(p.title+'-'+(p.locality||''))||('home-'+i);while(used[id])id+='-'+i;used[id]=1;return{...p,id,_i:i,price:+p.price||0,bhk:+p.bhk||0,baths:+p.baths||0,area:+p.area||0,deposit:+p.deposit||0}});
    settings=b||{};
  }catch(e){$('#listSub').textContent='Listings could not be loaded right now. Please refresh.'}
  loaded=true;renderAll();route();
})();
}
