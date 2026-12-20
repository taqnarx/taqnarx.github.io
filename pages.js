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
const techDetails=[
 ['JavaScript · TypeScript · Python · C# · Java · PHP · Go · Swift · Kotlin · Dart','Languages for web, enterprise applications, data and mobile development.'],
 ['React · Next.js · Vue.js · Angular · .NET · Laravel · Django · Spring Boot','Frameworks and libraries for building maintainable applications and services.'],
 ['Flutter · React Native · SwiftUI · Jetpack Compose · HTML5 · CSS3','Cross-platform and native mobile experiences alongside responsive web interfaces.'],
 ['PostgreSQL · MySQL · SQL Server · MongoDB · Redis','Relational and document databases and fast data access for digital products.'],
 ['Microsoft Azure · AWS · Google Cloud','Cloud platforms for hosting, application services and scalable infrastructure.'],
 ['حلول حماية الأصول الرقمية · إدارة المخاطر الرقمية · استمرارية الأعمال','Digital asset protection, digital risk management and business continuity solutions.'],
 ['Python · PyTorch · TensorFlow · scikit-learn','Machine learning, intelligent automation and language-based applications.'],
 ['Docker · Kubernetes · GitHub Actions · Terraform','Application delivery, infrastructure management and development workflows.'],
 ['Power BI · Tableau · Apache Spark · pandas','Data processing, analytics, dashboards and business intelligence.'],
 ['Playwright · Cypress · Jest · JUnit','Automated testing and quality practices across application lifecycles.'],
 ['REST · GraphQL · OpenAPI · Apache Kafka','System integration, service interfaces and event-driven data exchange.']
];
const techDescriptions=[
 ['لغات لتطوير تطبيقات الويب والمؤسسات والبيانات والجوال.','Languages for web, enterprise applications, data and mobile development.'],
 ['أطر ومكتبات لبناء تطبيقات وخدمات قابلة للصيانة والتوسع.','Frameworks and libraries for maintainable, scalable applications.'],
 ['تجارب ويب متجاوبة وتطبيقات جوال أصلية ومتعددة المنصات.','Responsive web and native or cross-platform mobile experiences.'],
 ['قواعد بيانات علائقية ووثائقية وحلول للوصول السريع إلى البيانات.','Relational and document databases and fast data access.'],
 ['منصات لاستضافة التطبيقات وتشغيل الخدمات وتوسيع البنية التحتية.','Cloud hosting, application services and scalable infrastructure.'],
 ['حلول تقنية لدعم حماية الأصول الرقمية وإدارة المخاطر واستمرارية الأعمال.','Solutions supporting digital asset protection, risk management and continuity.'],
 ['التعلم الآلي والأتمتة الذكية وتطبيقات معالجة اللغة.','Machine learning, intelligent automation and language applications.'],
 ['أدوات لدعم تسليم التطبيقات وإدارة البنية التحتية وتدفقات التطوير.','Application delivery, infrastructure management and development workflows.'],
 ['معالجة البيانات والتحليلات ولوحات المؤشرات وذكاء الأعمال.','Data processing, analytics, dashboards and business intelligence.'],
 ['اختبارات مؤتمتة وممارسات جودة عبر دورة حياة التطبيق.','Automated testing and quality practices across application lifecycles.'],
 ['تكامل الأنظمة وواجهات الخدمات وتبادل البيانات عبر الأحداث.','System integration, service interfaces and event-driven data exchange.']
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
  if(root==='tech') main.innerHTML=pageBody(tr(names.tech),'<p class="muted">'+t('منظومة متكاملة من التقنيات لتطوير حلول رقمية مرنة وقابلة للتوسع.','An integrated technology ecosystem for flexible, scalable digital solutions.')+'</p><div class="grid">'+techGroups.map((g,i)=>'<article class="card"><div class="icon">'+String(i+1).padStart(2,'0')+'</div><h3>'+tr(g)+'</h3><p>'+tr(techDescriptions[i])+'</p><div class="tech-stack" dir="'+(lang?'ltr':'rtl')+'">'+(i===5&&!lang?techDetails[i][0]:i===5?techDetails[i][1]:techDetails[i][0])+'</div></article>').join('')+'</div>');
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
