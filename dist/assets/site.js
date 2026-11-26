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
      {title:{es:'¿Qué es la liposucción de alta definición?',en:'What is high-definition liposuction?'},body:{es:'Es una modalidad de liposucción orientada a mejorar el contorno corporal mediante la extracción selectiva de grasa subcutánea. A diferencia de una liposucción enfocada principalmente en reducir depósitos grasos, la alta definición presta especial atención a las transiciones y relieves naturales del cuerpo.',en:'It is a form of liposuction aimed at improving body contour through the selective removal of subcutaneous fat. Unlike liposuction focused mainly on reducing fat deposits, high definition pays special attention to the body’s natural transitions and contours.'}},
      {title:{es:'Zonas que puede tratar',en:'Areas that may be treated'},body:{es:'Abdomen, cintura, espalda, flancos, brazos, muslos y otras zonas que resulten apropiadas después de una valoración.',en:'Abdomen, waist, back, flanks, arms, thighs and other areas considered appropriate after an assessment.'}},
      {title:{es:'Recuperación y resultados',en:'Recovery and results'},body:{es:'Es habitual presentar inflamación, hematomas y sensibilidad durante la recuperación. El resultado se aprecia progresivamente a medida que disminuye la inflamación y los tejidos se adaptan.',en:'Swelling, bruising and sensitivity are common during recovery. Results become progressively visible as swelling decreases and tissues adapt.'}}
    ]
  },
  ribs:{
    kicker:{es:'B-Waist',en:'B-Waist'},title:{es:'Remodelación costal',en:'Rib remodeling'},
    intro:{es:'La armonía de la cintura comienza con una evaluación de su estructura.',en:'Waist harmony begins with an evaluation of its structure.'},
    sections:[
      {title:{es:'¿En qué consiste?',en:'What does it involve?'},body:{es:'Es una intervención que puede modificar la configuración de las costillas inferiores para buscar un cambio en el contorno de la cintura.',en:'An intervention that may modify the configuration of the lower ribs to seek a change in waist contour.'}},
      {title:{es:'La diferencia',en:'The difference'},body:{es:'Actúa sobre componentes estructurales del contorno. No reemplaza la liposucción ni trata depósitos de grasa. La técnica depende de una evaluación anatómica individual.',en:'It acts on structural components of the contour. It does not replace liposuction or treat fat deposits. The technique depends on an individual anatomical assessment.'}},
      {title:{es:'Seguridad',en:'Safety'},body:{es:'Es un procedimiento que requiere especial cautela. La evidencia científica de seguridad y eficacia a largo plazo sigue siendo limitada.',en:'This procedure requires special caution. Scientific evidence regarding long-term safety and effectiveness remains limited.'}}
    ]
  },
  mom:{
    kicker:{es:'Athletic Mom',en:'Athletic Mom'},title:{es:'Mommy makeover',en:'Mommy makeover'},
    intro:{es:'Cada cuerpo tiene una historia y cada paciente merece un enfoque único.',en:'Every body has a story and every patient deserves a unique approach.'},
    sections:[
      {title:{es:'Valoración personalizada',en:'Personalized assessment'},body:{es:'Un espacio para conocer las expectativas, necesidades, antecedentes y objetivos de cada paciente.',en:'A space to understand each patient’s expectations, needs, medical history and goals.'}},
      {title:{es:'Planeación del procedimiento',en:'Procedure planning'},body:{es:'Evaluación de las alternativas disponibles y elaboración de un plan individualizado, teniendo en cuenta las características de cada paciente y el criterio médico.',en:'Assessment of available alternatives and creation of an individualized plan, considering each patient’s characteristics and medical judgment.'}},
      {title:{es:'Seguridad',en:'Safety'},body:{es:'En algunos casos es posible combinar procedimientos. Sin embargo, esto depende de la evaluación médica, tu estado de salud y las condiciones de seguridad necesarias.',en:'In some cases, procedures may be combined. However, this depends on the medical assessment, your health and the necessary safety conditions.'}}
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
  es:{kicker:'Valoración personalizada',intro:'Cada paciente tiene características y objetivos diferentes.',what:'Durante la valoración, el Dr. Daniel Medina evaluará tu caso, escuchará tus expectativas y determinará qué alternativas pueden ser apropiadas para ti.',plan:'Es importante conocer el procedimiento, sus beneficios, riesgos, limitaciones, tiempos de recuperación y cuidados necesarios.',gallery:'Únicamente se utilizarán imágenes autorizadas para su publicación, respetando la privacidad de los pacientes.'},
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
const diplomaViewport=diplomaModal?.querySelector('.diploma-viewport');
const diplomaSlides=[...(diplomaModal?.querySelectorAll('.diploma-slide')||[])];
const diplomaDots=[...(diplomaModal?.querySelectorAll('.diploma-dot')||[])];
const diplomaTrack=diplomaModal?.querySelector('.diploma-track');
if(diplomaTrack&&diplomaSlides.length>1){
  const lastClone=diplomaSlides.at(-1).cloneNode(true);
  const firstClone=diplomaSlides[0].cloneNode(true);
  lastClone.dataset.clone='last';
  firstClone.dataset.clone='first';
  lastClone.setAttribute('aria-hidden','true');
  firstClone.setAttribute('aria-hidden','true');
  diplomaTrack.prepend(lastClone);
  diplomaTrack.append(firstClone);
}
const diplomaPhysicalSlides=[...(diplomaTrack?.querySelectorAll('.diploma-slide')||[])];
let diplomaIndex=0;
let diplomaAnimationFrame=0;
let diplomaSettleTimer=0;
function setDiplomaState(index){
  diplomaIndex=(index+diplomaSlides.length)%diplomaSlides.length;
  diplomaDots.forEach((dot,i)=>{dot.classList.toggle('active',i===diplomaIndex);dot.toggleAttribute('aria-current',i===diplomaIndex)});
  diplomaModal.querySelector('#diploma-counter').textContent=`${diplomaIndex+1} / ${diplomaSlides.length}`;
}
function showDiploma(index,behavior='quick'){
  if(!diplomaViewport||!diplomaSlides.length)return;
  const nextIndex=(index+diplomaSlides.length)%diplomaSlides.length;
  setDiplomaState(nextIndex);
  const physicalIndex=index<0?0:index>=diplomaSlides.length?diplomaPhysicalSlides.length-1:nextIndex+1;
  const destination=diplomaPhysicalSlides[physicalIndex].offsetLeft;
  cancelAnimationFrame(diplomaAnimationFrame);
  if(behavior==='auto'||matchMedia('(prefers-reduced-motion: reduce)').matches){diplomaViewport.scrollLeft=destination;return}
  const start=diplomaViewport.scrollLeft;
  const distance=destination-start;
  const started=performance.now();
  const duration=180;
  const animate=now=>{
    const progress=Math.min(1,(now-started)/duration);
    const eased=1-Math.pow(1-progress,3);
    diplomaViewport.scrollLeft=start+distance*eased;
    if(progress<1)diplomaAnimationFrame=requestAnimationFrame(animate);
    else settleDiplomaLoop();
  };
  diplomaAnimationFrame=requestAnimationFrame(animate);
}
function settleDiplomaLoop(){
  if(!diplomaViewport||diplomaPhysicalSlides.length<3)return;
  const center=diplomaViewport.scrollLeft+diplomaViewport.clientWidth/2;
  let nearest=0;
  diplomaPhysicalSlides.forEach((slide,index)=>{if(Math.abs(slide.offsetLeft+slide.clientWidth/2-center)<Math.abs(diplomaPhysicalSlides[nearest].offsetLeft+diplomaPhysicalSlides[nearest].clientWidth/2-center))nearest=index});
  if(nearest===0)diplomaViewport.scrollLeft=diplomaPhysicalSlides[diplomaSlides.length].offsetLeft;
  else if(nearest===diplomaPhysicalSlides.length-1)diplomaViewport.scrollLeft=diplomaPhysicalSlides[1].offsetLeft;
}
function openDiplomas(index=0){if(!diplomaModal)return;diplomaModal.showModal();document.body.style.overflow='hidden';requestAnimationFrame(()=>showDiploma(index,'auto'))}
document.querySelectorAll('[data-gallery-index]').forEach(trigger=>trigger.addEventListener('click',()=>openDiplomas(Number(trigger.dataset.galleryIndex)||0)));
diplomaModal?.querySelector('.diploma-prev')?.addEventListener('click',()=>showDiploma(diplomaIndex-1));
diplomaModal?.querySelector('.diploma-next')?.addEventListener('click',()=>showDiploma(diplomaIndex+1));
diplomaDots.forEach((dot,index)=>dot.addEventListener('click',()=>showDiploma(index)));
let diplomaScrollFrame;
diplomaViewport?.addEventListener('scroll',()=>{
  cancelAnimationFrame(diplomaScrollFrame);
  clearTimeout(diplomaSettleTimer);
  diplomaScrollFrame=requestAnimationFrame(()=>{
    const center=diplomaViewport.scrollLeft+diplomaViewport.clientWidth/2;
    let nearest=0;
    diplomaPhysicalSlides.forEach((slide,index)=>{if(Math.abs(slide.offsetLeft+slide.clientWidth/2-center)<Math.abs(diplomaPhysicalSlides[nearest].offsetLeft+diplomaPhysicalSlides[nearest].clientWidth/2-center))nearest=index});
    setDiplomaState((nearest-1+diplomaSlides.length)%diplomaSlides.length);
  });
  diplomaSettleTimer=setTimeout(settleDiplomaLoop,90);
},{passive:true});
diplomaViewport?.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showDiploma(diplomaIndex-1)}if(e.key==='ArrowRight'){e.preventDefault();showDiploma(diplomaIndex+1)}});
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
