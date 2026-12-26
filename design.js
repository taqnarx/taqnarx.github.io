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
const orbit='';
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
  return '<section class="hero"><div class="wrap hero-inner"><div class="hero-copy"><div class="hero-kicker"><i></i>'+t('شركة تاكنار للحلول التقنية','TAQNAR Technology Solutions')+'</div><h1>'+t('نحوّل الأفكار إلى <em>حلول رقمية</em>','Turning ideas into <em>digital solutions</em>')+'</h1><p>'+t('نصمم ونطور البرمجيات والمنصات الذكية، ونرافق أعمالك من الفكرة إلى التشغيل.','We design and build software and intelligent platforms, supporting your business from concept to operation.')+'</p><div class="hero-actions">'+link('request','btn primary')+link('services','btn ghost')+'</div></div><div class="hero-visual">'+orbit+'<span class="visual-caption">TAQNAR / DIGITAL FORM</span></div></div></section>'+
  '<div class="cap-strip"><div class="wrap cap-inner">'+[[t('هندسة البرمجيات','Software engineering'),'01'],[t('الذكاء الاصطناعي والبيانات','AI & data'),'02'],[t('الحلول السحابية','Cloud solutions'),'03']].map((x,i)=>'<a class="cap-item" href="#service/'+[0,2,4][i]+'"><b>'+x[1]+'</b>'+x[0]+'</a>').join('')+'</div></div>'+
  '<section class="section"><div class="wrap">'+head(t('خدمات تصنع الفرق','Technology capabilities'),t('مجالات تقنية مترابطة لتطوير أعمالك.','Connected capabilities for your business.'),'services')+'<div class="grid">'+categories.slice(0,6).map(catCard).join('')+'</div></div></section>'+
  '<section class="section band"><div class="wrap">'+head(t('حلول لكل قطاع','Solutions by sector'),t('نبدأ بفهم احتياجات القطاع.','Starting with the needs of each sector.'),'sectors')+'<div class="chips">'+sectors.map((s,i)=>'<a class="chip" href="#sectors/'+i+'">'+tr(s)+'</a>').join('')+'</div></div></section>'+
  '<section class="section"><div class="wrap">'+head(t('سابقة الأعمال','Selected work'),t('نماذج من مشاريعنا التقنية.','Selected technology projects.'),'projects')+'<div class="empty">'+t('تظهر المشاريع هنا عند إضافة بيانات الأعمال الفعلية.','Projects will appear here when verified portfolio information is added.')+'</div></div></section>';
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
    label.textContent=t('شركة تاكنار للحلول التقنية','TAQNAR Technology Solutions');
    intro.append(label,heading);
  }
};
render();

// Proposed technical solutions. Reference numbers refer to the private source document.
const proposedSolutions=[{"ar":"منصة رحلة الموظف والتحسين المستمر – عِلم","en":"Elm Employee Journey and Continuous Improvement","description":["نفّذت تاكنار للحلول التقنية المشروع بالتعاون مع شركتها الشقيقة شركة اللمسات المالية، لصالح شركة مدد التي تعاملت مع شركة عِلم، المستفيد النهائي. تشمل المنصة إدارة مساهمات الموظفين والتحديات والنقاط والشارات ولوحات المتصدرين، مع مسارات المراجعة والاعتماد والتقارير الإدارية.","TAQNAR Technology Solutions delivered this project in collaboration with its sister company Financial Touches, for Madad Company, which worked with Elm as the end beneficiary. The platform covers employee contributions, challenges, points, badges and leaderboards, with review and approval workflows and management reporting."],"client":["شركة مدد","Madad Company"],"beneficiary":["شركة عِلم","Elm"]},{"ar":"منصة المكتب القانوني الذكي المتكامل","en":"Integrated Smart Law Office Platform","client":["مكتب مدارات للمحاماة والاستشارات القانونية - الرياض","Madarat Law and Legal Consulting Office - Riyadh"],"description":["منصة لإدارة القضايا وملفات العملاء والمواعيد والمستندات وسير العمل القانوني، مع لوحات متابعة تساعد الفريق على تنظيم المهام ومراقبة تقدم القضايا.","A platform for managing cases, client files, appointments, documents and legal workflows, with dashboards to organize tasks and track case progress."]},{"ar":"منصة دراسة الجدوى الصناعية","en":"Industrial Feasibility Platform","description":["تجمع بيانات الطاقة الإنتاجية والتكاليف والإيرادات لمقارنة سيناريوهات إنشاء المصنع أو توسعته.","Compare plant establishment and expansion scenarios using capacity, cost and revenue data."],"client":["شركة الفارعة المحدودة","Al Fariyah Ltd."]},{"ar":"لوحة كفاءة الإنتاج والتكاليف","en":"Production Efficiency Dashboard","description":["تربط بيانات خطوط الإنتاج والأقسام بلوحات تقارن التكلفة والربحية والأداء بين الفروع.","Compare production-line costs, profitability and performance across departments and branches."],"client":["شركة مصنع تقنية الأسمدة","Fertilizer Technology Factory Company"]},{"ar":"نظام تحليل الأداء المالي","en":"Financial Performance System","description":["يعرض القوائم والمؤشرات المالية ويتيح تحليل الربحية ومقارنة الأداء عبر الفترات.","Explore financial statements, profitability and performance indicators across reporting periods."],"client":["شركة هتان للتجارة","Hattan Trading Company"]},{"ar":"منصة متابعة المخاطر المالية","en":"Financial Risk Register","description":["تنظم تسجيل المخاطر المالية وتقييم أثرها ومتابعة خطط التخفيف والمسؤوليات.","Record financial risks, assess their impact and track mitigation plans and owners."],"client":["شركة الفوزان للمقاولات","Al Fawzan Contracting Company"]},{"ar":"نظام إدارة دورة حياة المشاريع","en":"Project Lifecycle System","description":["ينظم أفكار المشاريع ومراحل التأسيس والمهام والموافقات ومتابعة التقدم.","Organize project ideas, setup stages, tasks, approvals and progress."],"client":["شركة إنماء الجوف","Inmaa Al Jouf Company"]},{"ar":"منصة رصد مؤشرات السوق","en":"Market Intelligence Platform","description":["تجمع المؤشرات المالية والاقتصادية في لوحة متابعة مع تقارير دورية ومقارنات زمنية.","Collect financial and economic indicators in a dashboard with periodic reports and trend comparisons."],"client":["شركة المالي للتجارة","Al Mali Trading Company"]},{"ar":"نظام الموازنات والانحرافات","en":"Budget and Variance System","description":["يدير إعداد الموازنات ومقارنتها بالمصروفات الفعلية وإظهار الانحرافات للمراجعة.","Prepare budgets, compare actual spending and highlight variances for review."],"client":["مؤسسة الرزق الطيب للتجارة","Al Rizq Al Tayeb Trading Establishment"]},{"ar":"منصة توقع التدفقات النقدية","en":"Cash Flow Forecasting Platform","description":["تعرض التدفقات المتوقعة والفعلية وتتيح بناء سيناريوهات السيولة لفترات مختلفة.","View actual and projected cash flows and compare liquidity scenarios over time."],"client":["مؤسسة همسة الشرق للتجارة","Hamsat Al Sharq Trading Establishment"]},{"ar":"نظام التخطيط المالي الاستراتيجي","en":"Strategic Financial Planning System","description":["يدعم إعداد خطط مالية متعددة السنوات وربط الأهداف بالمؤشرات ومراجعة التقدم.","Link multi-year financial plans to objectives and progress indicators."],"client":["شركة النجمة للتجارة","Al Najma Trading Company"]},{"ar":"نظام إعداد التقارير والقوائم المالية","en":"Financial Reporting System","description":["يجمع البيانات المحاسبية وينظم إعداد القوائم والتقارير ومراجعتها وإصدارها.","Consolidate accounting data and manage preparation and review of financial statements."],"client":["جمعية رعاية المعاقين بطريف","Turaif Disability Care Association"]},{"ar":"منصة متابعة الجدوى الزراعية","en":"Agricultural Feasibility Platform","description":["تربط بيانات الإنتاج والتكاليف والإيرادات المتوقعة بدراسات الجدوى ومتابعة المشروع الزراعي.","Connect production, cost and revenue data to feasibility analysis and agricultural project tracking."],"client":["شركة زاوية العالم للتجارة والزراعة","Zawiyat Al Alam Trading and Agriculture"]},{"ar":"منصة تحليل المحافظ الاستثمارية","en":"Investment Portfolio Analytics","description":["تعرض مكونات المحافظ وأداء الأدوات المالية وتتيح المقارنة وإعداد تقارير المتابعة.","Explore portfolio holdings and instrument performance with comparisons and monitoring reports."],"client":["شركة الموارد الإنمائية","Al Mawarid Al Inmaiyah Company"]},{"ar":"نظام تخطيط ميزانيات المشاريع","en":"Project Budget Planning System","description":["يربط تقديرات التكلفة بالمراحل الزمنية ويتيح مقارنة البدائل ومتابعة إعادة التخطيط.","Link estimated costs to project schedules and compare budget scenarios."],"client":["شركة الحبتور للمشاريع الهندسية","Al Habtoor Engineering Projects"]},{"ar":"منصة تحليل المعاملات والتقارير","en":"Transaction Analytics Platform","description":["تنظم استيراد المعاملات من الأنظمة المحاسبية وتحليلها وإعداد تقارير قابلة للتصفية.","Import and analyze transactions from accounting systems and produce filterable reports."],"client":["مدارس منارات الهدى الأهلية","Manarat Al Huda Private Schools"]},{"ar":"منصة تحليل جدوى المشاريع الكبرى","en":"Major Project Analytics","description":["تجمع بيانات الأداء والسيولة وتتيح مقارنة السيناريوهات ودعم قرارات تطوير المشروع.","Combine performance and liquidity data to compare development scenarios for major projects."],"client":["شركة بتروجت","Petrojet"]},{"ar":"نظام التشغيل المالي الدوري","en":"Recurring Finance Operations","description":["ينظم مهام المتابعة المحاسبية وتوقعات التدفق النقدي الدورية مع إشعارات المهام.","Organize recurring accounting tasks and periodic cash flow forecasts."],"client":["مجموعة نهضة الجوف المحدودة","Nahdat Al Jouf Group"]},{"ar":"منصة إدارة المحفظة العقارية والمشاريع","en":"Real Estate Portfolio Platform","description":["تجمع بيانات المشاريع العقارية وتقدم لوحات للمراحل والمخاطر وتحليل البيانات ومتابعة التطوير.","Consolidate real estate projects, milestones, risks and performance data in a portfolio dashboard."],"client":["شركة أساس مكين العقارية","Asas Makeen Real Estate"]}];
function proposalCards(limit){
 return '<div class="grid">'+proposedSolutions.slice(0,limit).map((p,i)=>'<article class="card"><div class="intro-label">'+t('مشروع تقني','Technology project')+'</div><p class="project-client">'+(p.beneficiary?t('العميل المباشر · ','Direct client · '):t('الجهة · ','Organization · '))+tr(p.client)+'</p>'+(p.beneficiary?'<p class="project-client">'+t('المستفيد النهائي · ','End beneficiary · ')+tr(p.beneficiary)+'</p>':'')+'<h3>'+t(p.ar,p.en)+'</h3><p>'+tr(p.description)+'</p></article>').join('')+'</div>';
}
function photoGallery(){
 const photos=[['pexels-34817440.jpg','فريق في اجتماع عمل','Team at work','khezez','https://www.pexels.com/photo/professional-business-meeting-in-baghdad-office-34817440/'],['taqnar-meeting-v5.jpg','غرفة اجتماعات بشعار تاكنار','Meeting room with TAQNAR signage','khezez · modified','https://www.pexels.com/photo/professional-women-collaborating-in-modern-office-35730223/']];
 return '<section class="section band"><div class="wrap"><div class="intro-label">'+t('بيئة العمل التقنية','Technology workspace')+'</div><h2>'+t('الفريق وبيئة العمل','Team and workplace')+'</h2><p class="muted">'+t('بيئة العمل التقنية.','Technology workspaces.')+'</p><div class="grid photo-grid">'+photos.map(p=>'<figure class="card photo-card"><img loading="lazy" src="'+p[0]+'" alt="'+t(p[1],p[2])+'"><figcaption><strong>'+t(p[1],p[2])+'</strong><a href="'+p[4]+'" target="_blank" rel="noopener">'+p[3]+' · Pexels</a></figcaption></figure>').join('')+'</div></div></section>';
}
const previousRender=render;
render=function(){
 previousRender();
 const root=location.hash.slice(1).split('/')[0]||'home',main=document.getElementById('main');
 const note='<p class="muted">'+t('نماذج من المشاريع التقنية التي نفذتها تاكنار.','Selected technology projects delivered by TAQNAR.')+'</p>';
 if(root==='projects'){
  const content=main.querySelector('.page > .wrap');
  if(content){content.querySelectorAll('.empty').forEach(e=>e.remove());content.insertAdjacentHTML('beforeend','<h2>'+t('المشاريع التقنية','Technology projects')+'</h2>'+note+proposalCards(proposedSolutions.length))}
 }
 if(root==='home'){
  const empty=main.querySelector('.empty');
  if(empty)empty.outerHTML=note+proposalCards(3);
  main.insertAdjacentHTML('beforeend',photoGallery());
 }
};
render();
