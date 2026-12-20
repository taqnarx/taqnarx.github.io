// Editorial presentation and the executive's opening page.
names.leadership=['كلمة المدير التنفيذي','Executive message'];
const baseVisualHome=home;
home=function(){
 const photo='<div class="hero-visual visual-photo"><div class="visual-photo-frame"><img src="taqnar-boardroom.jpg" alt="'+t('تصور غرفة اجتماعات تحمل شعار تاكنار','Concept boardroom featuring the TAQNAR logo')+'"><span class="visual-photo-tag">'+t('غرفة اجتماعات تاكنار · تصور بصري','TAQNAR boardroom · Visual concept')+'</span></div><span class="visual-photo-index" aria-hidden="true">TAQNAR / 01</span></div>';
 return baseVisualHome().replace(/<div class="hero-visual">[\s\S]*?<\/div>/,photo);
};
function leadershipOpening(){
 const message=executiveMessage();
 return '<section class="leadership-page"><div class="wrap leadership-grid">'+
 '<div class="leadership-copy"><div class="leadership-eyebrow"><span></span>'+t('تاكنار · قيادة الشركة','TAQNAR · Leadership')+'</div>'+
 '<h1>'+tr(names.leadership)+'</h1>'+message+
 '<div class="leadership-actions"><a href="#home" class="btn primary">'+t('الدخول إلى الرئيسية','Enter the homepage')+'</a></div></div>'+
 '<figure class="leadership-image"><div class="leadership-image-inner"><img src="taqnar-team-regional.jpg" alt="'+t('اجتماع مهني في مكتب ببغداد، صورة توضيحية','Professional meeting in Baghdad, illustrative image')+'"></div>'+
 '<figcaption><span class="image-line"></span>'+t('فريق العمل · صورة توضيحية','Workplace team · Illustrative image')+'</figcaption></figure>'+
 '</div></section>';
}
photoGallery=function(){
 const items=[
 ['taqnar-boardroom.jpg',t('غرفة اجتماعات تاكنار · تصور بصري','TAQNAR boardroom · Visual concept'),'https://www.pexels.com/photo/modern-office-conference-room-with-natural-light-34823909/'],
 ['taqnar-team-regional.jpg',t('اجتماع مهني · صورة توضيحية','Professional meeting · Illustrative image'),'https://www.pexels.com/photo/professional-business-meeting-in-baghdad-office-34817440/'],
 ['taqnar-team-international.jpg',t('تعاون فريق متعدد الثقافات · صورة توضيحية','International team collaboration · Illustrative image'),'https://www.pexels.com/photo/men-and-women-in-a-business-meeting-7640780/']
 ];
 return '<section class="section band"><div class="wrap"><div class="intro-label">'+t('بيئة العمل التقنية','Technology workplace')+'</div><h2>'+t('الفريق وبيئة العمل','Team and workplace')+'</h2><p class="muted">'+t('مشاهد توضيحية لبيئة العمل والتعاون المهني.','Illustrative scenes of workplaces and professional collaboration.')+'</p><div class="grid photo-grid visual-gallery">'+items.map(p=>'<figure class="card photo-card"><img loading="lazy" src="'+p[0]+'" alt="'+p[1]+'"><figcaption><strong>'+p[1]+'</strong><a href="'+p[2]+'" target="_blank" rel="noopener">Pexels</a></figcaption></figure>').join('')+'</div></div></section>';
};
const baseVisualRender=render;
render=function(){
 baseVisualRender();
 const root=location.hash.slice(1).split('/')[0]||'leadership';
 const nav=document.getElementById('nav');
 nav.insertAdjacentHTML('afterbegin',link('leadership',root==='leadership'?'active':''));
 document.getElementById('footlinks').insertAdjacentHTML('afterbegin',link('leadership'));
 if(root==='leadership') document.getElementById('main').innerHTML=leadershipOpening();
 if(root==='about') document.querySelectorAll('#main .executive-message').forEach(e=>e.remove());
};
if(!location.hash) history.replaceState(null,'','#leadership');
render();
