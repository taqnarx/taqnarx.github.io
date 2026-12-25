/* Progressive enhancements for the existing bilingual site. */
(() => {
  const paths = {
    code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/>',
    web:'<rect x="3" y="4" width="18" height="15" rx="2"/><path d="M3 8h18m-14-2h1m2 0h1"/>',
    ai:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 2v4m6-4v4m-6 12v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M9 12l2 2 4-4"/>',
    data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v6c0 4 16 4 16 0v-6"/>',
    cloud:'<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11-2 5 5 0 0 0 0 10z"/>',
    connect:'<rect x="3" y="8" width="7" height="8" rx="2"/><rect x="14" y="8" width="7" height="8" rx="2"/><path d="M10 12h4"/>',
    shield:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-6"/>',
    building:'<path d="m3 9 9-6 9 6H3zm2 2v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',
    finance:'<path d="M3 20h18M6 16v-5m5 5V7m5 9V4m4 12V9"/>',
    health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    education:'<path d="m2 9 10-5 10 5-10 5-10-5zm4 3v5c4 3 8 3 12 0v-5m4-3v7"/>',
    industry:'<path d="M3 21V10l6 3V8l6 4V4h4l2 17H3zm3-4h2m3 0h2m3 0h2"/>',
    commerce:'<path d="M3 9h18l-2-5H5L3 9zm1 3v9h16v-9M3 9v2c0 3 4 3 5 0 1 3 5 3 6 0 1 3 5 3 7 0V9"/>',
    telecom:'<path d="M12 11v10m-4 0h8m-7-11a4 4 0 0 1 6 0M6 7a8 8 0 0 1 12 0M3 4a12 12 0 0 1 18 0"/>',
    logistics:'<path d="M3 6h12v11H3zM15 10h4l3 4v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    estate:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 10h2m3 0h2m-7 4h2m3 0h2m-5 7v-4h3v4"/>',
    people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    layers:'<path d="m3 8 9-5 9 5-9 5-9-5zm0 5 9 5 9-5m-18 5 9 5 9-5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 3"/>'
  };
  const services=['code','web','ai','data','cloud','connect','layers','target','shield','ai','building','target','shield'];
  const sectorsIcons=['building','finance','health','education','industry','commerce','telecom','logistics','estate','people'];
  function icon(name){
    return '<span class="icon polish-icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+(paths[name]||paths.layers)+'</svg></span>';
  }
  function cardIcon(card,name){
    const old=card.querySelector('.icon');
    if(old) old.outerHTML=icon(name);
    else card.insertAdjacentHTML('afterbegin',icon(name));
  }
  function sectorCards(){
    return '<div class="sector-grid">'+sectors.map((s,i)=>
      '<article class="card sector-card">'+icon(sectorsIcons[i])+'<h3>'+tr(s)+'</h3><p>'+tr(sectorNeeds[i])+'</p>'+
      '<a class="more" href="#sectors/'+i+'">'+t('استعرض القطاع','Explore sector')+'</a></article>').join('')+'</div>';
  }
  function whySection(){
    const values=[
      ['target','فهم الأعمال أولًا','Business-first discovery','نبدأ بتحليل الاحتياجات وتحديد أهداف قابلة للمتابعة قبل تصميم الحل.','We clarify needs and measurable goals before designing a solution.'],
      ['layers','هندسة قابلة للتوسع','Scalable engineering','نراعي تكامل الأنظمة وقابلية الصيانة في قرارات التصميم والتطوير.','We consider integration and maintainability throughout design and development.'],
      ['clock','وضوح التنفيذ','Delivery clarity','نقسم العمل إلى مراحل واضحة ونراجع التقدم والجودة مع أصحاب المصلحة.','We organize delivery into clear stages and review progress and quality with stakeholders.']
    ];
    return '<section class="section why-section"><div class="wrap"><div class="section-head"><div><div class="intro-label">'+t('القيمة المؤسسية','Enterprise value')+'</div><h2>'+t('لماذا تاكنار؟','Why TAQNAR?')+'</h2><div class="muted">'+t('منهجية تقنية تربط احتياجات الأعمال بجودة التنفيذ.','A technology approach connecting business needs to delivery quality.')+'</div></div></div><div class="grid">'+values.map(v=>
      '<article class="card value-card">'+icon(v[0])+'<h3>'+t(v[1],v[2])+'</h3><p>'+t(v[3],v[4])+'</p></article>').join('')+'</div></div></section>';
  }
  function editorial(){
    const photos=[
      ['software-team.jpg','فريق يعمل على تطوير البرمجيات','Software development workspace','https://www.pexels.com/photo/7988079/'],
      ['cloud-infrastructure.jpg','البنية التحتية ومراكز البيانات','Infrastructure and data centers','https://www.pexels.com/photo/4508751/']
    ];
    return '<section class="section"><div class="wrap"><div class="section-head"><div><div class="intro-label">'+t('مجالات العمل','Technical practice')+'</div><h2>'+t('من البرمجيات إلى البنية التحتية','From software to infrastructure')+'</h2></div></div><div class="tech-editorial">'+photos.map(p=>
      '<figure><img loading="lazy" decoding="async" src="'+p[0]+'" alt="'+t(p[1],p[2])+'"><figcaption>'+t(p[1],p[2])+'<a href="'+p[3]+'" target="_blank" rel="noopener noreferrer">Pexels</a></figcaption></figure>').join('')+'</div></div></section>';
  }
  const beforePolish=render;
  function metadata(root){
    const titles={leadership:t('كلمة المدير التنفيذي','Executive message'),home:t('الرئيسية','Home'),
      about:t('من نحن','About'),services:t('خدماتنا','Services'),service:t('الخدمات التقنية','Technology services'),
      sectors:t('حلول القطاعات','Industry solutions'),projects:t('سابقة الأعمال','Selected projects'),
      tech:t('التقنيات','Technologies'),contact:t('تواصل معنا','Contact'),request:t('طلب مشروع جديد','Request a project'),
      login:t('تسجيل الدخول','Sign in')};
    const brand=t('شركة تاكنار للحلول التقنية','TAQNAR Technology Solutions');
    document.title=(titles[root]||brand)+' | '+brand;
    const description=document.querySelector('meta[name="description"]');
    if(description) description.content=t(
      'شركة تاكنار للحلول التقنية في الرياض، تقدم حلول هندسة البرمجيات والذكاء الاصطناعي والبيانات والحوسبة السحابية وتكامل الأنظمة.',
      'TAQNAR Technology Solutions in Riyadh provides software engineering, AI, data, cloud and systems integration services.');
  }
  render=function(){
    beforePolish();
    const root=(location.hash.slice(1).split('/')[0]||'leadership');
    const main=document.getElementById('main');
    metadata(root);
    if(root==='contact'){
      [...main.querySelectorAll('h1')].slice(1).forEach(h=>{
        const sub=document.createElement('h2');
        sub.textContent=t('أرسل استفسارًا','Send an inquiry');
        h.replaceWith(sub);
      });
    }
    if(root==='login'){
      const notice=main.querySelector('.notice');
      if(notice) notice.textContent=t('بوابة الدخول غير مفعّلة حاليًا. للتواصل بشأن حسابك، استخدم صفحة تواصل معنا.','Sign-in is currently unavailable. Please contact TAQNAR for account assistance.');
    }
    if(root==='home'){
      const chips=main.querySelector('.section.band .chips');
      if(chips) chips.outerHTML=sectorCards();
      const hero=main.querySelector('.hero');
      if(hero) hero.insertAdjacentHTML('afterend',whySection());
      main.insertAdjacentHTML('beforeend',editorial());
    }
    main.querySelectorAll('.service-card').forEach((card,i)=>{
      const link=card.querySelector('a[href^="#service/"]');
      const n=link?Number(link.getAttribute('href').split('/')[1]):i;
      cardIcon(card,services[n]||'layers');
    });
    if(root==='sectors'&&!location.hash.includes('/')){
      main.querySelectorAll('.grid>.card').forEach((card,i)=>{
        card.classList.add('sector-card');cardIcon(card,sectorsIcons[i]||'building');
      });
    }
  };
  render();
})();
