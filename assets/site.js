(function(){
var root=document.documentElement;root.classList.add('js');
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(q,c){return (c||document).querySelector(q)},$$=function(q,c){return [].slice.call((c||document).querySelectorAll(q))};

/* header + menu */
var hdr=$('#hdr'),menuBtn=$('#menuBtn'),nav=$('#mainNav');
menuBtn.addEventListener('click',function(){var o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o);menuBtn.setAttribute('aria-label',o?'Close menu':'Open menu')});
$$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')})});

/* active section */
var links={};$$('.nl').forEach(function(a){links[a.dataset.sec]=a});
var secObs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('.nl').forEach(function(a){a.classList.remove('active')});var l=links[e.target.id];if(l)l.classList.add('active')}})},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(links).forEach(function(id){var el=document.getElementById(id);if(el)secObs.observe(el)});


/* brief rows cycle */
var briefs=$$('.brief'),bi=0,bt=null,card=briefs[0]&&briefs[0].parentNode;
function cycle(){briefs.forEach(function(b){b.classList.remove('on')});briefs[bi%briefs.length].classList.add('on');bi++}
if(!RM&&briefs.length){cycle();bt=setInterval(cycle,2200);card.addEventListener('mouseenter',function(){clearInterval(bt);briefs.forEach(function(b){b.classList.remove('on')})});card.addEventListener('mouseleave',function(){bt=setInterval(cycle,2200)})}

/* reveal */
var rvObs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rvObs.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(function(el){RM?el.classList.add('in'):rvObs.observe(el)});

/* compliance ticker */
var rows=$$('.crow'),cnt=$('#cCount'),fill=$('#cFill');
function setC(n){cnt.textContent=n;fill.style.width=(n/12*100)+'%'}
if(RM){rows.forEach(function(r){r.classList.add('on')})}else{setC(0);var done=false;
new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting&&!done){done=true;o.disconnect();rows.forEach(function(r,i){setTimeout(function(){r.classList.add('on');setC(i+1)},140*i)})}})},{threshold:.25}).observe(rows[0].parentNode)}

/* enquiry form */
var form=$('#enq');
function picked(){return $$('.chip[data-svc]').filter(function(b){return b.getAttribute('aria-pressed')==='true'}).map(function(b){return b.dataset.svc})}
$$('.chip[data-svc]').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true')})});
$$('.enq').forEach(function(a){a.addEventListener('click',function(){$$('.chip[data-svc]').forEach(function(b){if(b.dataset.svc===a.dataset.pick)b.setAttribute('aria-pressed','true')})})});
var FORM_ENDPOINT='https://api.web3forms.com/submit',FORM_KEY='2688bfda-d26d-42da-82dd-27f289859ab9';
form.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return ((form.elements[n]&&form.elements[n].value)||'').trim()};
 var msg=$('#formMsg'),btn=$('#sendBtn');
 if(g('_honey'))return;
 if(window.__lastSent&&Date.now()-window.__lastSent<30000){msg.className='err';msg.textContent='Your requirement was just sent. Please wait a few seconds before sending another.';return}
 var subject='Website enquiry – '+(picked().join(', ')||'General')+' – '+(g('company')||g('name'));
 var body='Services: '+(picked().join(', ')||'-')+'\nApprox. headcount: '+g('headcount')+'\nSite location: '+g('location')+'\n\nName: '+g('name')+'\nCompany: '+g('company')+'\nPhone: '+g('phone')+'\nEmail: '+g('email')+'\n\n'+g('message');
 var mailto='mailto:contact@tcsms.in?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 var data={access_key:FORM_KEY,subject:subject,from_name:'TCSMS Website',botcheck:'','Name':g('name'),'Company':g('company'),'Phone':g('phone'),'Email':g('email'),'Services needed':picked().join(', ')||'-','Approx. headcount':g('headcount'),'Site location':g('location'),'Message':g('message')};
 if(g('email')){data.email=g('email');data.replyto=g('email')}
 btn.disabled=true;var label=btn.textContent;btn.textContent='Sending…';msg.className='';msg.textContent='';
 fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
 .then(function(r){return r.json().catch(function(){return {}}).then(function(j){return {ok:r.ok,j:j}})})
 .then(function(res){if(res.ok&&(res.j.success===true||res.j.success==='true')){window.__lastSent=Date.now();msg.className='ok';msg.textContent='Thank you — your requirement has been sent to contact@tcsms.in. Our team will get back to you shortly.';form.reset();$$('.chip[data-svc]').forEach(function(b,k){b.setAttribute('aria-pressed',k===0?'true':'false')})}else{throw new Error((res.j&&res.j.message)||'failed')}})
 .catch(function(){msg.className='err';msg.innerHTML='We couldn’t send this automatically. <a href="'+mailto.replace(/"/g,'&quot;')+'">Email it to contact@tcsms.in</a> or call <a href="tel:+919840845067">+91 98408 45067</a>.'})
 .then(function(){btn.disabled=false;btn.textContent=label})});


/* service details modal */
var SVC=[{"id": "svc-security", "mpos": "center 38%", "title": "Security Services", "pick": "Security", "vision": "To become a trusted and leading integrated facility and manpower solutions provider, recognized for excellence, reliability and professionalism.", "approach": ["We aspire to create safer, cleaner, greener and more efficient working environments by delivering quality services, empowering people and building lasting partnerships with our clients."]}, {"id": "svc-housekeeping", "mpos": "center 30%", "title": "Housekeeping & Cafeteria Services", "pick": "Housekeeping & cafeteria", "vision": "To become a trusted and leading provider of Housekeeping and Cafeteria Services, recognized for maintaining high standards of cleanliness, hygiene, food quality, safety and professionalism.", "approach": ["We aspire to create cleaner, healthier and more welcoming environments through dedicated housekeeping professionals, skilled cafeteria staff, effective supervision, modern cleaning practices and quality food service management. Our commitment is to deliver hygienic, nutritious and satisfying cafeteria services alongside reliable and efficient housekeeping solutions.", "Our goal is to exceed client expectations by providing customized, cost-effective and high-quality services while building long-lasting relationships based on trust, transparency, customer satisfaction and service excellence."]}, {"id": "svc-gardening", "mpos": "center 20%", "title": "Gardening & Landscaping Services", "pick": "Gardening & landscaping", "vision": "To become a trusted and leading gardening and landscaping service provider, recognized for creativity, quality, reliability and excellence in maintaining beautiful, healthy and sustainable green spaces.", "approach": ["We aspire to transform outdoor spaces into attractive, refreshing and environmentally friendly environments through professional gardening, landscaping, lawn maintenance, plantation and horticultural care.", "With our young, dynamic and dedicated team, we are committed to promoting greener surroundings, enhancing natural beauty and delivering customized solutions that exceed our clients' expectations."]}, {"id": "svc-manpower", "mpos": "center 11%", "title": "Manpower Support Services", "pick": "Manpower", "vision": "To become a trusted and leading provider of skilled, semi-skilled and unskilled manpower solutions, recognized for excellence, reliability, professionalism and workforce management.", "approach": ["We aspire to empower businesses across industries by providing the right people with the right skills for the right roles.", "Through our young, dynamic and dedicated team, we strive to deliver quality manpower solutions, support operational excellence and build long-lasting partnerships with our clients."]}, {"id": "svc-payroll", "mpos": "center 4%", "title": "Payroll Management Services", "pick": "Payroll", "vision": "To become a trusted and leading payroll management service provider, recognized for accuracy, efficiency, transparency, and excellence in delivering comprehensive payroll solutions that support business growth and employee satisfaction.", "approach": ["We aspire to simplify and streamline payroll operations by providing reliable salary processing, employee compensation management, statutory compliance, tax calculations, payslip generation, attendance tracking, and payroll reporting.", "With our skilled and dedicated team, we are committed to ensuring timely salary disbursements, maintaining data confidentiality, minimizing payroll errors, and delivering customized payroll management solutions that exceed our clients' expectations."]}, {"id": "svc-epfo", "mpos": "center 0%", "title": "EPFO & ESI Compliance Services", "pick": "EPFO & ESI", "vision": "To become a trusted and leading provider of EPFO and ESI compliance services, recognized for accuracy, transparency, reliability, and excellence in managing employee statutory benefits and regulatory requirements.", "approach": ["We aspire to simplify statutory compliance by providing comprehensive EPF and ESI registration, monthly contribution calculations, ECR preparation and filing, challan generation, payment assistance, employee registration, KYC updates, and compliance documentation.", "With our experienced and dedicated team, we are committed to ensuring timely filings, maintaining accurate records, supporting statutory inspections, and helping businesses meet all applicable EPFO and ESIC regulations efficiently while delivering reliable and customized compliance solutions."]}];
var dlg=$('#svcModal'),mi=0,lastFocus=null;
function svcCard(i){return document.getElementById(SVC[i].id)}
function show(i,dir){mi=(i+SVC.length)%SVC.length;var d=SVC[mi],c=svcCard(mi);
 $('#mNum').textContent=('0'+(mi+1)).slice(-2);$('#mTitle').textContent=d.title;$('#mVision').textContent=d.vision;
 var ap=$('#mApproach');ap.innerHTML='';d.approach.forEach(function(t){var p=document.createElement('p');p.textContent=t;ap.appendChild(p)});
 var tg=$('#mTags');tg.innerHTML='';$$('span',c.querySelector('div[style*="padding: 28px"] > div[style*="flex-wrap"]')).forEach(function(x){var t=document.createElement('span');t.textContent=x.textContent;tg.appendChild(t)});
 var md=$('#mMedia');md.innerHTML='';md.appendChild(c.firstElementChild.cloneNode(true));var im=md.querySelector('img');if(im){im.loading='eager';im.parentNode.style.cssText='';im.style.objectPosition=d.mpos||'center 25%'}
 $('#mEnq').dataset.pick=d.pick;

 var body=$('#mBody');body.scrollTop=0;$('#mPrev').setAttribute('aria-label','Previous: '+SVC[(mi-1+SVC.length)%SVC.length].title);$('#mNext').setAttribute('aria-label','Next: '+SVC[(mi+1)%SVC.length].title);if(dir&&!RM){body.classList.remove('anim-next','anim-prev');void body.offsetWidth;body.classList.add(dir>0?'anim-next':'anim-prev')}}
function openM(i){lastFocus=document.activeElement;show(i,0);if(!dlg.open){dlg.showModal();document.body.classList.add('m-open')}$('#mBody').focus({preventScroll:true})}
function closeM(){if(dlg.open)dlg.close()}
dlg.addEventListener('close',function(){document.body.classList.remove('m-open');if(lastFocus&&lastFocus.focus)lastFocus.focus()});
$('#mClose').addEventListener('click',closeM);
dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.classList.contains('m-stage'))closeM()});
$('#mPrev').addEventListener('click',function(){show(mi-1,-1)});$('#mNext').addEventListener('click',function(){show(mi+1,1)});
dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();show(mi+1,1)}else if(e.key==='ArrowLeft'){e.preventDefault();show(mi-1,-1)}});
var tx=null,ty=null;dlg.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
dlg.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){show(mi+(dx<0?1:-1),dx<0?1:-1)}tx=null},{passive:true});
$('#mEnq').addEventListener('click',function(){var pk=this.dataset.pick;$$('.chip[data-svc]').forEach(function(b){if(b.dataset.svc===pk)b.setAttribute('aria-pressed','true')});closeM()});
SVC.forEach(function(d,i){var c=svcCard(i);c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-haspopup','dialog');c.setAttribute('aria-label',d.title+' — view details');
 c.addEventListener('click',function(e){if(e.target.closest('.enq'))return;openM(i)});
 c.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();openM(i)}})});
$$('a[href^="#svc-"]:not(.brief)').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href').slice(1);var i=SVC.findIndex(function(d){return d.id===id});if(i>-1){e.preventDefault();openM(i)}})});
/* brief rows: scroll to the service card and highlight it */
$$('a.brief').forEach(function(a){a.addEventListener('click',function(e){var c=document.getElementById(a.getAttribute('href').slice(1));if(!c)return;e.preventDefault();
 c.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});c.classList.remove('flash');void c.offsetWidth;c.classList.add('flash');setTimeout(function(){c.focus({preventScroll:true})},RM?0:600)})});
/* scroll-driven: header, fab, top */
var fab=$('#fab'),top=$('#toTop'),hero=$('#top'),contact=$('#contact'),inContact=false;
new IntersectionObserver(function(es){inContact=es[0].isIntersecting;onScroll()},{threshold:.15}).observe(contact);
function onScroll(){var y=window.scrollY;hdr.classList.toggle('scrolled',y>8);
 var showF=y>hero.offsetTop+hero.offsetHeight-200&&!inContact;fab.classList.toggle('show',showF);fab.setAttribute('aria-hidden',!showF);fab.tabIndex=showF?0:-1;
 var showT=y>1200;top.classList.toggle('show',showT);top.tabIndex=showT?0:-1}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:RM?'auto':'smooth'})});
})();
