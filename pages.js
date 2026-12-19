const sectorNeeds=[
['الخدمات الرقمية وتكامل الإجراءات الحكومية','Digital public services and integrated workflows'],
['تجارب العملاء وتحليل العمليات المالية','Customer experience and financial analytics'],
['إدارة الخدمات الصحية وتبادل البيانات','Healthcare service management and data exchange'],
['منصات التعلم وإدارة المحتوى التعليمي','Learning platforms and educational content'],
['متابعة الإنتاج والعمليات الصناعية','Production and industrial operations monitoring'],
['التجارة الإلكترونية وإدارة المبيعات','E-commerce and sales management'],
['إدارة الخدمات وتحليل تجربة المشترك','Service management and subscriber experience'],
['تتبع الشحنات وتخطيط العمليات اللوجستية','Shipment tracking and logistics planning'],
['إدارة العقارات وخدمات المستأجرين','Property management and tenant services'],
['أتمتة العمليات وإدارة العملاء بتكلفة مناسبة','Affordable workflow and customer management']
];
const techGroups=[
['لغات البرمجة','Programming languages'],['أطر العمل والمكتبات','Frameworks & libraries'],
['تطوير الويب والجوال','Web & mobile'],['قواعد البيانات','Databases'],
['الحوسبة السحابية','Cloud'],['الأمن السيبراني','Cybersecurity'],
['الذكاء الاصطناعي','Artificial intelligence'],['DevOps والبنية التحتية','DevOps & infrastructure'],
['تحليل البيانات وذكاء الأعمال','Data & BI'],['الاختبار وضمان الجودة','Testing & quality'],
['التكامل وواجهات API','Integration & APIs']
];
const baseRender=render;
function pageBody(title,body){return '<section class="page"><div class="wrap"><div class="crumb">'+link('home')+'</div><h1>'+title+'</h1>'+body+'</div></section>'}
render=function(){
  baseRender();
  const key=location.hash.slice(1),[root,id]=key.split('/'),main=document.getElementById('main');
  if(root==='sectors'){
    if(id!==undefined&&sectors[+id]){
      main.innerHTML=pageBody(tr(sectors[+id]),'<div class="card"><h3>'+t('الاحتياجات والحلول المقترحة','Needs and proposed solutions')+'</h3><p>'+tr(sectorNeeds[+id])+'</p>'+link('request','btn primary')+'</div>');
    }else{
      main.innerHTML=pageBody(tr(names.sectors),'<div class="grid">'+sectors.map((s,i)=>'<article class="card"><h3>'+tr(s)+'</h3><p>'+tr(sectorNeeds[i])+'</p><a class="more" href="#sectors/'+i+'">'+t('تفاصيل القطاع','Sector details')+' ←</a></article>').join('')+'</div>');
    }
  }
  if(root==='tech') main.innerHTML=pageBody(tr(names.tech),'<p class="muted">'+t('تصنيفات التقنيات. تضاف الأسماء والشعارات بعد اعتماد الأدوات المستخدمة فعليًا.','Technology categories. Names and logos can be added after confirming the tools actually used.')+'</p><div class="grid">'+techGroups.map((g,i)=>'<article class="card"><div class="icon">'+String(i+1).padStart(2,'0')+'</div><h3>'+tr(g)+'</h3><p>'+t('لم تضف أدوات معتمدة بعد.','No confirmed tools added yet.')+'</p></article>').join('')+'</div>');
  if(root==='service'&&categories[+id]){
    const c=categories[+id],items=tr(c[2]).split('|').filter(Boolean);
    if(items.length)main.innerHTML=pageBody(tr(c[0]),'<p class="muted">'+tr(c[1])+'</p><div class="grid">'+items.map((s,i)=>'<a class="card" href="#topic/'+id+'/'+i+'"><h3>'+esc(s)+'</h3><span class="more">'+t('تفاصيل الخدمة','Service details')+' ←</span></a>').join('')+'</div>');
  }
  if(root==='topic'){
    const [,a,b]=key.split('/'),c=categories[+a],topic=c&&tr(c[2]).split('|')[+b];
    if(topic)main.innerHTML=pageBody(esc(topic),'<div class="card"><p>'+tr(c[1])+'</p><a class="btn" href="#service/'+a+'">'+tr(c[0])+'</a> '+link('request','btn primary')+'</div>');
  }
};
render();
