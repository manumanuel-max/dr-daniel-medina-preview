const button=document.querySelector('.lang');let language=localStorage.getItem('dm-lang')||'es';
function applyLanguage(){document.documentElement.lang=language;document.querySelectorAll('[data-es]').forEach(el=>{el.textContent=el.dataset[language]});if(button){button.querySelectorAll('span').forEach((el,i)=>el.classList.toggle('active',(language==='es'&&i===0)||(language==='en'&&i===1)))}}
button?.addEventListener('click',()=>{language=language==='es'?'en':'es';localStorage.setItem('dm-lang',language);applyLanguage()});applyLanguage();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
