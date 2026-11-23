const fontStyle=document.createElement('style');
fontStyle.textContent=`@font-face{font-family:Aguila;src:url('assets/aguila-regular.otf') format('opentype');font-weight:400;font-style:normal;font-display:swap}h1,h2,h3,.trust strong,.procedure-card>span,.quote,.accordion summary{font-family:Aguila,Georgia,'Times New Roman',serif}`;
document.head.appendChild(fontStyle);

const button=document.querySelector('.lang');
let language=localStorage.getItem('dm-lang')||'es';
function applyLanguage(){
  document.documentElement.lang=language;
  document.querySelectorAll('[data-es]').forEach(el=>{el.textContent=el.dataset[language]});
  button?.querySelectorAll('span').forEach((el,i)=>el.classList.toggle('active',(language==='es'&&i===0)||(language==='en'&&i===1)));
}
button?.addEventListener('click',()=>{language=language==='es'?'en':'es';localStorage.setItem('dm-lang',language);applyLanguage()});
applyLanguage();

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const procedures={
  lipo:{
    kicker:{es:'Body definition',en:'Body definition'},
    title:{es:'Liposucción de alta definición',en:'High-definition liposuction'},
    intro:{es:'No se trata solo de reducir volumen, sino de trabajar la forma.',en:'It is not only about reducing volume, but about shaping form.'},
    sections:[
      {title:{es:'¿En qué consiste?',en:'What does it involve?'},body:{es:'Es una modalidad de liposucción orientada a mejorar el contorno mediante la extracción selectiva de grasa subcutánea, prestando especial atención a las transiciones y relieves naturales del cuerpo.',en:'A liposuction approach designed to improve contour through selective removal of subcutaneous fat, with special attention to natural transitions and body relief.'}},
      {title:{es:'Zonas que puede tratar',en:'Areas that may be treated'},body:{es:'Abdomen, cintura, espalda, flancos, brazos y muslos, según la anatomía, la distribución de grasa y la calidad de la piel.',en:'Abdomen, waist, back, flanks, arms and thighs, depending on anatomy, fat distribution and skin quality.'}},
      {title:{es:'Recuperación y resultados',en:'Recovery and results'},body:{es:'La inflamación disminuye progresivamente y los tejidos se adaptan con el tiempo. La cantidad de grasa que puede retirarse siempre tiene límites médicos.',en:'Swelling decreases progressively and tissues adapt over time. The amount of fat that may be removed always has medical limits.'}}
    ]
  },
  ribs:{
    kicker:{es:'B-Waist',en:'B-Waist'},title:{es:'Remodelación costal',en:'Rib remodeling'},
    intro:{es:'La armonía de la cintura comienza con una evaluación de su estructura.',en:'Waist harmony begins with an evaluation of its structure.'},
    sections:[
      {title:{es:'¿En qué consiste?',en:'What does it involve?'},body:{es:'Es una intervención que puede modificar la configuración de las costillas inferiores para buscar un cambio en el contorno de la cintura.',en:'An intervention that may modify the configuration of the lower ribs to seek a change in waist contour.'}},
      {title:{es:'Un enfoque estructural',en:'A structural approach'},body:{es:'Actúa sobre componentes óseos del contorno. No reemplaza la liposucción ni trata depósitos de grasa; la técnica depende de una evaluación anatómica individual.',en:'It acts on structural components of the contour. It does not replace liposuction or treat fat deposits; technique depends on an individual anatomical assessment.'}},
      {title:{es:'Seguridad',en:'Safety'},body:{es:'Requiere especial cautela. La evidencia a largo plazo es limitada y deben explicarse durante la consulta sus posibles riesgos, beneficios y alternativas.',en:'It requires special caution. Long-term evidence is limited, and potential risks, benefits and alternatives must be explained during consultation.'}}
    ]
  },
  mom:{
    kicker:{es:'Athletic Mom',en:'Athletic Mom'},title:{es:'Mommy makeover',en:'Mommy makeover'},
    intro:{es:'Una planeación integral para abordar los cambios corporales posteriores al embarazo.',en:'A comprehensive plan addressing body changes after pregnancy.'},
    sections:[
      {title:{es:'Un plan combinado',en:'A combined plan'},body:{es:'Puede integrar alternativas para el abdomen, el contorno y las mamas. No es una técnica única: la combinación se define según la anatomía, las prioridades y el estado de salud.',en:'It may integrate options for the abdomen, contour and breasts. It is not a single technique: the combination is defined according to anatomy, priorities and health.'}},
      {title:{es:'Objetivo',en:'Goal'},body:{es:'Tratar de manera coordinada cambios como exceso de piel, alteraciones de la pared abdominal, depósitos de grasa o cambios mamarios.',en:'To address changes such as excess skin, abdominal wall alterations, fat deposits or breast changes in a coordinated way.'}},
      {title:{es:'Valoración individual',en:'Individual assessment'},body:{es:'La posibilidad de combinar procedimientos depende de los tiempos quirúrgicos seguros, los antecedentes médicos y las condiciones particulares de cada paciente.',en:'Combining procedures depends on safe operating times, medical history and each patient’s individual circumstances.'}}
    ]
  }
};

const modal=document.querySelector('#procedure-modal');
function openProcedure(key){
  const data=procedures[key]; if(!modal||!data)return;
  modal.querySelector('.modal-kicker').textContent=data.kicker[language];
  modal.querySelector('.modal-title').textContent=data.title[language];
  modal.querySelector('.modal-intro').textContent=data.intro[language];
  modal.querySelector('.modal-detail').innerHTML=data.sections.map(s=>`<section><strong>${s.title[language]}</strong><p>${s.body[language]}</p></section>`).join('');
  modal.showModal(); document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-procedure]').forEach(card=>card.addEventListener('click',()=>openProcedure(card.dataset.procedure)));
modal?.querySelector('.modal-close')?.addEventListener('click',()=>modal.close());
modal?.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal?.addEventListener('close',()=>{document.body.style.overflow=''});
modal?.querySelector('.modal-copy .button')?.addEventListener('click',()=>modal.close());

const next=document.querySelector('.review-next'),prev=document.querySelector('.review-prev');

// Keep the loader brief and remove it entirely after the first reveal.
window.addEventListener('load',()=>setTimeout(()=>{
  const loader=document.querySelector('.site-loader');
  loader?.classList.add('loaded');
  setTimeout(()=>loader?.remove(),650);
},520));

// Portfolio-inspired localized glow, kept subtle for the medical brand.
document.querySelectorAll('.procedure-card,.category-panel,.trust-item').forEach(card=>{
  card.classList.add('glow-card');
  card.addEventListener('pointermove',event=>{
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--mx',`${event.clientX-rect.left}px`);
    card.style.setProperty('--my',`${event.clientY-rect.top}px`);
  });
});

// All secondary procedures behave like the featured cards.
const genericText={
  es:{kicker:'Procedimiento personalizado',intro:'Cada caso comienza con una valoración médica individual.',what:'La indicación, la técnica y el alcance del procedimiento se definen según tu anatomía, antecedentes y objetivos.',plan:'Durante la consulta se revisan alternativas, beneficios, limitaciones, riesgos y tiempos estimados de recuperación.',gallery:'La galería está preparada para incorporar casos autorizados de antes y después.'},
  en:{kicker:'Personalized procedure',intro:'Every case begins with an individual medical assessment.',what:'The indication, technique and scope are defined according to your anatomy, medical history and goals.',plan:'During consultation, alternatives, benefits, limitations, risks and estimated recovery times are reviewed.',gallery:'The gallery is ready to include authorized before-and-after cases.'}
};
document.querySelectorAll('.procedure-links li').forEach((item,index)=>{
  const slug=`secondary-${index}`;
  const category=item.closest('.category-panel')?.querySelector('h2')?.textContent||'';
  const title=item.textContent.trim();
  procedures[slug]={
    kicker:{es:category,en:category},title:{es:title,en:title},
    intro:{es:genericText.es.intro,en:genericText.en.intro},
    sections:[
      {title:{es:'¿En qué consiste?',en:'What does it involve?'},body:{es:genericText.es.what,en:genericText.en.what}},
      {title:{es:'Planeación y seguridad',en:'Planning and safety'},body:{es:genericText.es.plan,en:genericText.en.plan}},
      {title:{es:'Resultados reales',en:'Real results'},body:{es:genericText.es.gallery,en:genericText.en.gallery}}
    ]
  };
  item.dataset.procedure=slug; item.tabIndex=0; item.setAttribute('role','button');
  item.setAttribute('aria-label',`${title}: abrir información`);
  item.addEventListener('click',()=>openProcedure(slug));
  item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProcedure(slug)}});
});

// Diploma and career gallery.
const diplomaModal=document.querySelector('#diploma-modal');
const diplomaImages=['diploma-1.jpg','diploma-2.jpg','diploma-3.jpg','diploma-4.jpg','diploma-5.jpg'];
let diplomaIndex=0;
function showDiploma(index){
  if(!diplomaModal)return;
  diplomaIndex=(index+diplomaImages.length)%diplomaImages.length;
  diplomaModal.querySelector('.diploma-stage img').src=`assets/${diplomaImages[diplomaIndex]}`;
  diplomaModal.querySelector('#diploma-counter').textContent=`${diplomaIndex+1} / ${diplomaImages.length}`;
}
function openDiplomas(index=0){if(!diplomaModal)return;showDiploma(index);diplomaModal.showModal();document.body.style.overflow='hidden'}
document.querySelectorAll('[data-gallery-index]').forEach(trigger=>trigger.addEventListener('click',()=>openDiplomas(Number(trigger.dataset.galleryIndex)||0)));
diplomaModal?.querySelector('.diploma-prev')?.addEventListener('click',()=>showDiploma(diplomaIndex-1));
diplomaModal?.querySelector('.diploma-next')?.addEventListener('click',()=>showDiploma(diplomaIndex+1));
diplomaModal?.querySelector('.diploma-close')?.addEventListener('click',()=>diplomaModal.close());
diplomaModal?.addEventListener('click',e=>{if(e.target===diplomaModal)diplomaModal.close()});
diplomaModal?.addEventListener('close',()=>{document.body.style.overflow=''});

// Reviews rotate automatically and remain keyboard-accessible.
const reviewSlides=[...document.querySelectorAll('.review-slide')];
let reviewIndex=0;
function showReview(index,direction=1){
  if(!reviewSlides.length)return;
  const current=reviewSlides[reviewIndex];
  reviewIndex=(index+reviewSlides.length)%reviewSlides.length;
  const incoming=reviewSlides[reviewIndex];
  current?.classList.remove('active','is-rotating');
  incoming.classList.add('active');
  incoming.animate([{opacity:0,transform:`translateX(${direction*44}px)`},{opacity:1,transform:'translateX(0)'}],{duration:520,easing:'ease',fill:'both'});
}
let reviewTimer=reviewSlides.length>1?setInterval(()=>showReview(reviewIndex+1,1),5600):null;
function manualReview(step){if(reviewTimer)clearInterval(reviewTimer);showReview(reviewIndex+step,step);if(reviewSlides.length>1)reviewTimer=setInterval(()=>showReview(reviewIndex+1,1),5600)}
next?.addEventListener('click',()=>manualReview(1));prev?.addEventListener('click',()=>manualReview(-1));

// Official contact destinations supplied by the client.
document.querySelectorAll('.whatsapp-float').forEach(link=>link.href='https://wa.me/573171398481?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20una%20valoraci%C3%B3n%20con%20el%20Dr.%20Daniel%20Medina');
