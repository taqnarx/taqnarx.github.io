// Editorial presentation and the executive's opening page.
names.leadership=['كلمة المدير التنفيذي','Executive message'];
const baseVisualHome=home;
home=function(){
 const photo='<div class="hero-visual visual-photo"><div class="visual-photo-frame"><img src="taqnar-boardroom-team-v1.jpg" alt="'+t('غرفة اجتماعات تحمل شعار تاكنار','Meeting room featuring the TAQNAR logo')+'"><span class="visual-photo-tag">'+t('غرفة الاجتماعات','Meeting room')+'</span></div><span class="visual-photo-index" aria-hidden="true">TAQNAR / 01</span></div>';
 return baseVisualHome().replace(/<div class="hero-visual">[\s\S]*?<\/div>/,photo);
};
function leadershipOpening(){
 const message=executiveMessage().replace(new RegExp('<div class="executive-sign">[^]*?</div>'),'<div class="executive-sign"><strong>'+t('المدير التنفيذي','Chief Executive Officer')+'</strong><span>'+t('الدكتور المستشار / عاطف بن خميس السرحاني','Dr. Atef bin Khamis Al Sarhani')+'</span></div>');
 return '<section class="leadership-page"><div class="wrap leadership-grid">'+
 '<div class="leadership-copy"><div class="leadership-eyebrow"><span></span>'+t('تاكنار · قيادة الشركة','TAQNAR · Leadership')+'</div>'+
 '<h1>'+tr(names.leadership)+'</h1>'+message+
 '<div class="leadership-actions"><a href="#home" class="btn primary">'+t('الدخول إلى الرئيسية','Enter the homepage')+'</a></div></div>'+
 '<figure class="leadership-image"><div class="leadership-image-inner" style="aspect-ratio:4/3"><img src="taqnar-ceo-office.webp" fetchpriority="high" alt="'+t('الدكتور المستشار عاطف بن خميس السرحاني، المدير التنفيذي','Dr. Atef bin Khamis Al Sarhani, Chief Executive Officer')+'"></div>'+
 '<figcaption class="leadership-caption"><strong>'+t('المدير التنفيذي','Chief Executive Officer')+'</strong><span>'+t('الدكتور المستشار / عاطف بن خميس السرحاني','Dr. Atef bin Khamis Al Sarhani')+'</span></figcaption></figure>'+
 '</div></section>';
}
photoGallery=function(){
 const items=[
 ['taqnar-development-team-v1.jpg',t('فريق تطوير البرمجيات','Software development team')],
 ['taqnar-workspace-v1.jpg',t('بيئة العمل التقنية','Technology workspace')]
 ];
 return '<section class="section band"><div class="wrap"><div class="intro-label">'+t('بيئة العمل التقنية','Technology workplace')+'</div><h2>'+t('الفريق وبيئة العمل','Team and workplace')+'</h2><p class="muted">'+t('بيئة العمل والتعاون المهني.','Workplaces and professional collaboration.')+'</p><div class="grid photo-grid visual-gallery">'+items.map(p=>'<figure class="card photo-card"><img loading="lazy" decoding="async" src="'+p[0]+'" alt="'+p[1]+'"><figcaption><strong>'+p[1]+'</strong></figcaption></figure>').join('')+'</div></div></section>';
};
const baseVisualRender=render;
render=function(){
 baseVisualRender();
 const root=location.hash.slice(1).split('/')[0]||'home';
 const nav=document.getElementById('nav');
 nav.insertAdjacentHTML('afterbegin',link('leadership',root==='leadership'?'active':''));
 document.getElementById('footlinks').insertAdjacentHTML('afterbegin',link('leadership'));
 if(root==='leadership') document.getElementById('main').innerHTML=leadershipOpening();
 if(root==='about') document.querySelectorAll('#main .executive-message').forEach(e=>e.remove());
};
if(!location.hash) history.replaceState(null,'','#home');
render();

// TAQNAR request and inquiry email drafts.
const taqnarRequestMailbox='taqnar.tech@proton.me';
formPage=function(project){
 const fields=project?[
 ['name','الاسم الكامل','Full name','text',true],['company','اسم الشركة أو الجهة','Company or organization','text',true],['email','البريد الإلكتروني','Email','email',true],['phone','رقم الهاتف','Phone','tel',true],['country','الدولة','Country','text',false],['type','نوع المشروع','Project type','text',true],['field','المجال التقني','Technical field','text',false],['budget','الميزانية التقديرية','Estimated budget','text',false],['timeline','المدة المتوقعة','Expected timeline','text',false]
 ]:[['name','الاسم','Name','text',true],['email','البريد الإلكتروني','Email','email',true],['subject','الموضوع','Subject','text',true]];
 return '<h1>'+tr(names[project?'request':'contact'])+'</h1><div class="card"><p class="notice">'+t('يفتح الزر مسودة في تطبيق بريدك. أرفق المستندات فيها ثم أرسلها إلى تاكنار.','The button opens an email draft. Attach documents there, then send it to TAQNAR.')+'</p><p><a href="mailto:'+taqnarRequestMailbox+'">'+taqnarRequestMailbox+'</a></p><form class="form" data-taqnar-request="'+(project?'project':'contact')+'">'+fields.map(f=>'<label class="field">'+t(f[1],f[2])+'<input name="'+f[0]+'" type="'+f[3]+'"'+(f[4]?' required':'')+'></label>').join('')+'<label class="field wide">'+t('الوصف','Description')+'<textarea name="description" rows="4" required></textarea></label>'+(project?'<label class="wide"><input name="consent" type="checkbox" required> '+t('أوافق على مشاركة بيانات الطلب مع تاكنار للتواصل بشأنه','I agree to share these request details with TAQNAR for follow-up')+'</label>':'')+'<button class="btn primary" type="submit">'+t('فتح رسالة البريد','Open email draft')+'</button></form></div>';
};
document.addEventListener('submit',function(event){
 const form=event.target;
 if(!(form instanceof HTMLFormElement)||!form.dataset.taqnarRequest)return;
 event.preventDefault(); if(!form.reportValidity())return;
 const body=Array.from(form.querySelectorAll('.field')).map(function(label){
  const input=label.querySelector('input, textarea');
  return input&&input.value.trim()?label.firstChild.textContent.trim()+': '+input.value.trim():'';
 }).filter(Boolean).join(String.fromCharCode(10));
 const subject=form.dataset.taqnarRequest==='project'?t('طلب مشروع جديد','New project request'):t('استفسار عام','General inquiry');
 window.location.href='mailto:'+taqnarRequestMailbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
render();

// Direct delivery through FormSubmit; the existing mailbox is used as recipient.
const taqnarSubmission = new URLSearchParams(location.search).get('sent');
if(taqnarSubmission){
 const cleanUrl=new URL(location.href); cleanUrl.searchParams.delete('sent'); history.replaceState(null,'',cleanUrl);
}
formPage=function(project){
 const kind=project?'project':'contact', route=project?'request':'contact';
 const fields=project?[
 ['name','الاسم الكامل','Full name','text',true],['company','اسم الشركة أو الجهة','Company or organization','text',true],
 ['email','البريد الإلكتروني','Email','email',true],['phone','رقم الهاتف','Phone','tel',true],
 ['country','الدولة','Country','text',false],['type','نوع المشروع','Project type','text',true],
 ['field','المجال التقني','Technical field','text',false],['budget','الميزانية التقديرية','Estimated budget','text',false],
 ['timeline','المدة المتوقعة','Expected timeline','text',false]
 ]:[['name','الاسم','Name','text',true],['email','البريد الإلكتروني','Email','email',true],['subject','الموضوع','Subject','text',true]];
 const next='https://taqnarx.github.io/?v=polish1&sent='+kind+'#'+route;
 return '<h1>'+tr(names[route])+'</h1><div class="card">'+
 (taqnarSubmission===kind?'<p class="notice" role="status">'+t('شكرًا لك، تم إرسال طلبك إلى تاكنار.','Thank you. Your request has been sent to TAQNAR.')+'</p>':'')+
 '<p class="notice">'+t('يُرسل النموذج مباشرة إلى بريد تاكنار عبر خدمة FormSubmit.','This form sends directly to TAQNAR through FormSubmit.')+'</p>'+
 '<form class="form" method="POST" enctype="multipart/form-data" action="https://formsubmit.co/'+taqnarRequestMailbox+'" data-direct-request>'+
 '<input type="hidden" name="_subject" value="'+(project?t('طلب مشروع جديد','New project request'):t('استفسار عام','General inquiry'))+'">'+
 '<input type="hidden" name="_next" value="'+next+'"><input type="hidden" name="_template" value="table">'+
 '<label class="field wide">'+t('جهة الاستقبال','Receiving office')+'<select name="office" required><option value="riyadh">'+t('مكتب الرياض','Riyadh office')+'</option><option value="amman">'+t('فرع عمّان','Amman branch')+'</option></select></label>'+
 fields.map(f=>'<label class="field">'+t(f[1],f[2])+'<input name="'+f[0]+'" type="'+f[3]+'" maxlength="250"'+(f[4]?' required':'')+'></label>').join('')+
 '<label class="field wide">'+t('الوصف','Description')+'<textarea name="description" rows="5" maxlength="10000" required></textarea></label>'+
 (project?'<label class="field wide">'+t('مرفق اختياري، حتى 10 ميجابايت','Optional attachment, up to 10 MB')+'<input type="file" name="attachment" accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"></label>':'')+
 '<label class="wide"><input name="consent" type="checkbox" value="yes" required> '+t('أوافق على إرسال بياناتي إلى تاكنار عبر خدمة FormSubmit للتواصل بشأن الطلب.','I agree to send my details to TAQNAR through FormSubmit for follow-up.')+'</label>'+
 '<p class="wide" data-file-error role="alert" hidden></p><button class="btn primary" type="submit">'+t('إرسال الطلب','Send request')+'</button></form></div>';
};
document.addEventListener('submit',function(event){
 const form=event.target;
 if(!(form instanceof HTMLFormElement)||!form.hasAttribute('data-direct-request'))return;
 const office=form.elements.namedItem('office')?.value;
 form.action='https://formsubmit.co/'+(office==='amman'?'taqnar.tech+jo@proton.me':taqnarRequestMailbox);
 const file=form.querySelector('input[type="file"]')?.files[0], error=form.querySelector('[data-file-error]');
 if(file&&file.size>10*1024*1024){event.preventDefault();error.textContent=t('حجم المرفق يتجاوز 10 ميجابايت.','The attachment exceeds 10 MB.');error.hidden=false;}
 else{error.hidden=true;}
});
render();
