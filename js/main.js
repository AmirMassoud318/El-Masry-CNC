/* EL MASRY - CNC | كود الموقع. مش محتاج تعدّل هنا: البيانات كلها في js/content.js */
{
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi=(a,e)=>`<span class="ar">${esc(a)}</span><span class="en">${esc(e)}</span>`;
const ph=(a,e)=>`<span class="ph">${bi(a,e)}</span>`;
const S=window.SITE||(typeof SITE!=='undefined'?SITE:{});
const WA=(S.whatsapp||'201000000000').replace(/\D/g,'');
const ico={
 turn:'<path d="M3 13h18M3 21h18" stroke="currentColor" stroke-width="2"/><rect x="4" y="13" width="16" height="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 8l4 5h-4z" fill="#ff6418"/>',
 thread:'<rect x="6" y="10" width="22" height="14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10l-2 14M15 10l-2 14M20 10l-2 14M25 10l-2 14" stroke="#ff6418" stroke-width="2"/>',
 groove:'<path d="M4 10h9v4h6v-4h11v14H19v-4h-6v4H4z" fill="none" stroke="currentColor" stroke-width="2"/>',
 drawing:'<path d="M17 4a13 13 0 1 0 0 26a13 13 0 1 0 0-26" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 8h18" stroke="#ff6418" stroke-width="3"/>',
 sample:'<path d="M17 4l11 6.5v13L17 30L6 23.5v-13z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="17" r="4" fill="#ff6418"/>',
 drill:'<circle cx="17" cy="17" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="9" r="2.5" fill="#ff6418"/><circle cx="24" cy="21" r="2.5" fill="#ff6418"/><circle cx="10" cy="21" r="2.5" fill="#ff6418"/>',
 mill:'<rect x="4" y="9" width="26" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="14" width="14" height="6" rx="3" fill="#ff6418"/>',
 batch:'<rect x="4" y="6" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="20" y="6" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="4" y="20" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="20" y="20" width="10" height="10" fill="#ff6418"/>'
};
$('svc').innerHTML=(S.services||[]).map(s=>`<div class="card"><div class="ico"><svg viewBox="0 0 34 34" style="color:var(--blue2)">${ico[s.icon]||ico.turn}</svg></div><h3>${bi(s.ar,s.en)}</h3><p>${bi(s.ar_text,s.en_text)}</p></div>`).join('');
$('whyg').innerHTML=(S.why||[]).map(w=>`<div><h3>${bi(w.ar,w.en)}</h3><p>${bi(w.ar_text,w.en_text)}</p></div>`).join('');
$('matg').innerHTML=(S.materials||[]).map(m=>`<span class="mat"><i style="background:${esc(m.color||'#bbb')}"></i>${bi(m.ar,m.en)}</span>`).join('')+(S.materials_confirmed?'':`<span class="mat ph" style="border-radius:999px">${bi('القايمة النهائية هتتأكد','Final list to confirm')}</span>`);
$('steps').innerHTML=(S.steps||[]).map(s=>`<div class="step"><h3>${bi(s.ar,s.en)}</h3><p>${bi(s.ar_text,s.en_text)}</p></div>`).join('');
/* contact */
const row=(a,e,val)=>`<div><dt>${bi(a,e)}</dt><dd style="margin:0">${val}</dd></div>`;
const num=n=>n?`<span dir="ltr" style="white-space:nowrap">${esc(n)}</span>`:`<span class="ph" dir="ltr">+20 1XX XXX XXXX</span>`;
let addr=S.address_ar||S.address_en?bi(S.address_ar||S.address_en,S.address_en||S.address_ar):ph('المدينة والعنوان','City and address');
if(S.map_link)addr+=` · <a href="${esc(S.map_link)}" target="_blank" rel="noopener">${bi('افتح الخريطة','Open map')}</a>`;
$('contact').innerHTML=row('واتساب','WhatsApp',S.whatsapp?`<a href="https://wa.me/${WA}" target="_blank" rel="noopener" dir="ltr">+${esc(WA)}</a>`:num(''))
 +row('تليفون','Phone',S.phone?`<a href="tel:${esc(S.phone.replace(/\s/g,''))}">${num(S.phone)}</a>`:num(''))
 +row('العنوان','Address',addr)
 +row('مواعيد العمل','Hours',S.hours_ar||S.hours_en?bi(S.hours_ar||S.hours_en,S.hours_en||S.hours_ar):ph('الأيام والساعات','Days and hours'));
/* hero photo, video, gallery */
if(S.hero_image)$('scene').innerHTML=`<img src="${esc(S.hero_image)}" alt="EL MASRY - CNC">`;
if(S.video){const v=$('vid');v.hidden=false;v.innerHTML=`<video controls preload="metadata" playsinline ${S.video_poster?`poster="${esc(S.video_poster)}"`:''} src="${esc(S.video)}"></video>`;}
const gi='<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="6" y="12" width="44" height="32" rx="5"/><circle cx="28" cy="28" r="9"/><path d="M20 12l3-5h10l3 5"/></svg>';
$('gal').innerHTML=(S.photos||[]).map((p,i)=>`<figure class="has"><img src="${esc(p.file)}" alt="${esc(p.en||p.ar||'Part '+(i+1))}" loading="lazy">${p.ar||p.en?`<figcaption>${bi(p.ar||p.en,p.en||p.ar)}</figcaption>`:''}</figure>`).join('');
$('gal').querySelectorAll('img').forEach((im,i)=>im.addEventListener('error',()=>{const f=im.parentElement;f.className='';f.innerHTML=gi+`<figcaption>${bi('صورة '+(i+1)+' ناقصة','Photo '+(i+1)+' missing')}</figcaption>`;}));
/* language + quote form */
const mats=[['حديد صلب / سبائكي','Carbon / alloy steel'],['استانلس','Stainless steel'],['ألومنيوم','Aluminium'],['حديد زهر','Cast iron'],['نحاس أصفر / أحمر / برونز','Brass / copper / bronze'],['بلاستيك هندسي (نايلون، تفلون، ديلرين)','Engineering plastic (nylon, PTFE, POM)'],['مش متأكد','Not sure']];
const dwg=[['أيوه، رسمة','Yes, a drawing'],['عندي عيّنة','I have a sample'],['صورة بس','Photo only'],['لأ','No']];
const root=document.documentElement;
const fill=()=>{const l=root.dataset.lang==='en'?1:0;
 const m=$('q-mat'),d=$('q-dwg'),mi=m.selectedIndex,di=d.selectedIndex;
 m.innerHTML=mats.map(x=>`<option>${x[l]}</option>`).join('');d.innerHTML=dwg.map(x=>`<option>${x[l]}</option>`).join('');
 m.selectedIndex=Math.max(mi,0);d.selectedIndex=Math.max(di,0);};
const waUrl=t=>'https://wa.me/'+WA+(t?'?text='+encodeURIComponent(t):'');
document.querySelectorAll('a.wa').forEach(a=>a.href=waUrl(''));
const v=id=>$(id).value.trim();
const build=()=>{const en=root.dataset.lang==='en';
 const L=en?['Quote request - EL MASRY - CNC','Name','Mobile','Part','Material','Quantity','Drawing','Needed by']:['طلب عرض سعر - EL MASRY - CNC','الاسم','الموبايل','القطعة','الخامة','الكمية','الرسمة','مطلوبة يوم'];
 const vals=[v('q-name'),v('q-phone'),v('q-part'),v('q-mat'),v('q-qty'),v('q-dwg'),v('q-when')];
 const t=L[0]+'\n'+vals.map((x,i)=>x?L[i+1]+': '+x:'').filter(Boolean).join('\n');
 $('msg').textContent=t;$('send').href=waUrl(t);$('out').classList.add('on');return t;};
const setLang=l=>{root.dataset.lang=l;root.lang=l;root.dir=l==='ar'?'rtl':'ltr';fill();try{localStorage.setItem('elm-lang',l)}catch(e){}if($('out').classList.contains('on'))build();};
$('lang').addEventListener('click',()=>setLang(root.dataset.lang==='ar'?'en':'ar'));
const ids=['q-name','q-phone','q-part','q-qty','q-when'];
try{const s=JSON.parse(localStorage.getItem('elm-draft')||'{}');ids.forEach(i=>{if(s[i])$(i).value=s[i]})}catch(e){}
$('qf').addEventListener('input',()=>{try{const s={};ids.forEach(i=>s[i]=v(i));localStorage.setItem('elm-draft',JSON.stringify(s))}catch(e){}});
$('qf').addEventListener('submit',e=>{e.preventDefault();const ok=v('q-name')&&v('q-phone')&&v('q-part');$('qerr').style.display=ok?'none':'block';if(ok){build();$('out').scrollIntoView({block:'nearest'})}});
$('copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('msg').textContent);b.style.boxShadow='inset 0 0 0 2px #ff6418'}catch(err){const r=document.createRange();r.selectNodeContents($('msg'));const s=getSelection();s.removeAllRanges();s.addRange(r)}});
let start='ar';try{start=localStorage.getItem('elm-lang')||'ar'}catch(e){}
if(location.hash==='#en')start='en';
setLang(start);
}
