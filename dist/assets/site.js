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
next?.addEventListener('click',()=>document.querySelector('.review-slide')?.animate([{opacity:.35,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:350}));
prev?.addEventListener('click',()=>document.querySelector('.review-slide')?.animate([{opacity:.35,transform:'translateX(-12px)'},{opacity:1,transform:'none'}],{duration:350}));
