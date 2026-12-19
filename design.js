// Original, locally rendered artwork for the TAQNAR visual identity.
function orbitArtwork(){
  const n=150,m=20,faces=[],tau=Math.PI*2;
  const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/Math.hypot(...a)),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
  const curve=t=>[(2.05+.72*Math.cos(3*t))*Math.cos(2*t),(2.05+.72*Math.cos(3*t))*Math.sin(2*t),.72*Math.sin(3*t)];
  function rotate([x,y,z]){
    let a=.53,b=-.36,c=-.28;
    [y,z]=[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
    [x,z]=[x*Math.cos(b)+z*Math.sin(b),-x*Math.sin(b)+z*Math.cos(b)];
    return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z];
  }
  function vertex(i,j){
    const t=tau*i/n,v=tau*j/m,p=curve(t),tan=unit(sub(curve(t+.001),curve(t-.001)));
    const u=unit(cross(tan,[0,0,1])),w=unit(cross(tan,u));
    const normal=add(mul(u,Math.cos(v)),mul(w,Math.sin(v)));
    return {p:rotate(add(p,mul(normal,.43))),normal:rotate(normal)};
  }
  const verts=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>vertex(i,j)));
  const light=unit([-.5,-.8,1.4]),half=unit([-.2,-.4,1]);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const q=[verts[i][j],verts[i+1][j],verts[i+1][j+1],verts[i][j+1]];
    const normal=unit(q.map(v=>v.normal).reduce(add));
    const diffuse=Math.max(0,dot(normal,light)),shine=Math.pow(Math.max(0,dot(normal,half)),16);
    const color=[7+22*diffuse+95*shine,46+105*diffuse+88*shine,113+100*diffuse+42*shine].map(x=>Math.min(255,Math.round(x)));
    const pts=q.map(v=>{let k=67*7/(7-v.p[2]*.13);return [(280+v.p[0]*k).toFixed(1),(207+v.p[1]*k).toFixed(1)].join(',')}).join(' ');
    faces.push({z:q.reduce((s,v)=>s+v.p[2],0)/4,svg:'<polygon points="'+pts+'" fill="rgb('+color.join(',')+')" stroke="rgb('+color.join(',')+')" stroke-width=".55"/>'});
  }
  faces.sort((a,b)=>a.z-b.z);
  return '<svg viewBox="0 0 560 420" aria-hidden="true"><defs><radialGradient id="orbGlow"><stop stop-color="#1375d9" stop-opacity=".5"/><stop offset="1" stop-color="#1375d9" stop-opacity="0"/></radialGradient></defs><ellipse cx="280" cy="217" rx="245" ry="185" fill="url(#orbGlow)"/><g fill="none" stroke="#5e9cd9" stroke-width=".7" opacity=".35"><ellipse cx="280" cy="210" rx="252" ry="166" transform="rotate(-18 280 210)"/><ellipse cx="280" cy="210" rx="238" ry="151" transform="rotate(-18 280 210)"/><path d="M28 210h504M280 20v380" stroke-dasharray="3 7"/></g>'+faces.map(x=>x.svg).join('')+'<g fill="#7ddfff"><circle cx="57" cy="125" r="3"/><circle cx="510" cy="270" r="3"/><circle cx="387" cy="43" r="2"/></g></svg>';
}
const orbit=orbitArtwork();
const glyphs=[
  '<path d="m9 7-6 5 6 5m6-10 6 5-6 5M14 4l-4 16"/>',
  '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 17h4"/>',
  '<path d="m12 2 2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z"/>',
  '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v6c0 4 16 4 16 0v-6"/>',
  '<path d="M6 18a4 4 0 0 1-1-7.9 6 6 0 0 1 11.5-2A5 5 0 0 1 18 18H6z"/>',
  '<rect x="2" y="8" width="6" height="8" rx="2"/><rect x="16" y="8" width="6" height="8" rx="2"/><path d="M8 12h8"/>',
  '<path d="M4 4h16v16H4zM4 9h16M9 9v11"/>',
  '<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
  '<path d="m12 2 9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6zM8 12l3 3 5-6"/>'
];
function glyph(i){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+glyphs[i%glyphs.length]+'</svg>'}
catCard=function(c,i){
  return '<article class="card service-card"><div class="icon">'+glyph(i)+'</div><h3>'+tr(c[0])+'</h3><p>'+tr(c[1])+'</p><a class="more" href="#service/'+i+'">'+t('استعرض المجال','Explore field')+'</a></article>';
};
home=function(){
  return '<section class="hero"><div class="wrap hero-inner"><div class="hero-copy"><div class="hero-kicker"><i></i>'+t('تاكنار · حلول تقنية متكاملة','TAQNAR · Technology Solutions')+'</div><h1>'+t('نحوّل الأفكار إلى <em>حلول رقمية</em>','Turning ideas into <em>digital solutions</em>')+'</h1><p>'+t('نصمم ونطور البرمجيات والمنصات الذكية، ونرافق أعمالك من الفكرة إلى التشغيل.','We design and build software and intelligent platforms, supporting your business from concept to operation.')+'</p><div class="hero-actions">'+link('request','btn primary')+link('services','btn ghost')+'</div></div><div class="hero-visual">'+orbit+'<span class="visual-caption">TAQNAR / DIGITAL FORM</span></div></div></section>'+
  '<div class="cap-strip"><div class="wrap cap-inner">'+[[t('هندسة البرمجيات','Software engineering'),'01'],[t('الذكاء الاصطناعي والبيانات','AI & data'),'02'],[t('الحلول السحابية','Cloud solutions'),'03']].map((x,i)=>'<a class="cap-item" href="#service/'+[0,2,4][i]+'"><b>'+x[1]+'</b>'+x[0]+'</a>').join('')+'</div></div>'+
  '<section class="section"><div class="wrap">'+head(t('خدمات تصنع الفرق','Technology capabilities'),t('مجالات تقنية مترابطة لتطوير أعمالك.','Connected capabilities for your business.'),'services')+'<div class="grid">'+categories.slice(0,6).map(catCard).join('')+'</div></div></section>'+
  '<section class="section band"><div class="wrap">'+head(t('حلول لكل قطاع','Solutions by sector'),t('نبدأ بفهم احتياجات القطاع.','Starting with the needs of each sector.'),'sectors')+'<div class="chips">'+sectors.map((s,i)=>'<a class="chip" href="#sectors/'+i+'">'+tr(s)+'</a>').join('')+'</div></div></section>'+
  '<section class="section"><div class="wrap">'+head(t('سابقة الأعمال','Selected work'),t('مجالات خبرة منشورة للمجموعة.','Published areas of group experience.'),'projects')+'<div class="empty">'+t('تظهر المشاريع هنا عند إضافة بيانات الأعمال الفعلية.','Projects will appear here when verified portfolio information is added.')+'</div></div></section>';
};
const styledRender=render;
render=function(){
  styledRender();
  document.querySelectorAll('.card .icon').forEach(el=>{const n=parseInt(el.textContent,10);if(Number.isFinite(n))el.innerHTML=glyph(n-1)});
  const heading=document.querySelector('.page > .wrap > h1');
  if(heading){
    const intro=document.createElement('div');
    intro.className='page-intro';
    heading.parentNode.insertBefore(intro,heading);
    const label=document.createElement('div');
    label.className='intro-label';
    label.textContent=t('تاكنار · الحلول التقنية','TAQNAR · TECHNOLOGY SOLUTIONS');
    intro.append(label,heading);
  }
};
render();

// Group experience and licensed illustrative photography.
const groupAreas=[
[['التحليل والتخطيط المالي','Financial analysis and planning'],['دراسات الجدوى وتحليل الموازنات وتقييم الأداء المالي.','Feasibility studies, budget analysis and financial performance evaluation.']],
[['الأنظمة المحاسبية','Accounting systems'],['تطوير الأنظمة المحاسبية ومراقبة التكاليف وإدارة السجلات.','Accounting system development, cost monitoring and records management.']],
[['إعادة الهيكلة الإدارية والمالية','Financial and administrative restructuring'],['دراسة الهياكل وتحسين الكفاءة ووضع خطط الإصلاح.','Reviewing structures, improving efficiency and planning reforms.']]
];
function groupCards(){return '<div class="grid">'+groupAreas.map((a,i)=>'<article class="card"><div class="intro-label">0'+(i+1)+'</div><h3>'+tr(a[0])+'</h3><p>'+tr(a[1])+'</p></article>').join('')+'</div>'}
function photoGallery(){
 const photos=[['workshop.jpg','ورشة فحص أجهزة الحاسب','Computer equipment workshop','Bulat843','https://www.pexels.com/photo/technician-examining-computer-hardware-components-31725401/'],['team.jpg','فريق يعمل على أجهزة الحاسب','Team working on computers','fauxels','https://www.pexels.com/photo/people-working-in-front-of-the-computer-3184357/'],['presentation.jpg','جلسة عمل أمام شاشة عرض','Team session with a presentation screen','Product School','https://www.pexels.com/photo/people-gathered-inside-one-room-2678468/']];
 return '<section class="section band"><div class="wrap"><div class="intro-label">'+t('بيئة العمل التقنية','Technology workspace')+'</div><h2>'+t('الورشة والفريق','Workshop and team')+'</h2><p class="muted">'+t('صور توضيحية لبيئات العمل التقنية.','Illustrative photos of technology workspaces.')+'</p><div class="grid photo-grid">'+photos.map(p=>'<figure class="card photo-card"><img loading="lazy" src="'+p[0]+'" alt="'+t(p[1],p[2])+'"><figcaption><strong>'+t(p[1],p[2])+'</strong><a href="'+p[4]+'" target="_blank" rel="noopener">'+p[3]+' · Pexels</a></figcaption></figure>').join('')+'</div></div></section>';
}
const previousRender=render;
render=function(){
 previousRender();
 const root=location.hash.slice(1).split('/')[0]||'home';
 const main=document.getElementById('main');
 const note=t('مجالات خبرة منشورة لشركة اللمسات المالية. تفاصيل المشاريع وأسماء العملاء تحتاج اعتمادًا قبل عرضها كأعمال منفذة.','Published areas of experience at Financial Touches. Project details and client names require confirmation before being presented as completed work.');
 const source='<p class="source-note"><a href="https://financialtouches.com/" target="_blank" rel="noopener">'+t('المصدر · شركة اللمسات المالية','Source · Financial Touches')+' ↗</a></p>';
 if(root==='projects'){
  const content=main.querySelector('.page > .wrap');
  if(content){content.querySelectorAll('.empty').forEach(e=>e.remove());content.insertAdjacentHTML('beforeend','<h2>'+t('خبرات المجموعة','Group experience')+'</h2><p class="muted">'+note+'</p>'+groupCards()+source)}
 }
 if(root==='home'){
  const empty=main.querySelector('.empty');
  if(empty)empty.outerHTML='<p class="muted">'+note+'</p>'+groupCards()+source;
  main.insertAdjacentHTML('beforeend',photoGallery());
 }
};
render();

