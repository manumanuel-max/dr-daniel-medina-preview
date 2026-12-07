const lightbox=document.querySelector('.pp-lightbox');
const lightboxImage=lightbox?.querySelector('img');
document.querySelectorAll('[data-lightbox-src]').forEach(button=>button.addEventListener('click',()=>{
  const image=button.querySelector('img');
  lightboxImage.src=button.dataset.lightboxSrc;
  lightboxImage.alt=image?.alt||'Resultado ampliado';
  lightbox.showModal();
  document.body.style.overflow='hidden';
}));
lightbox?.querySelector('.pp-lightbox-close')?.addEventListener('click',()=>lightbox.close());
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
lightbox?.addEventListener('close',()=>{document.body.style.overflow='';lightboxImage.src=''});
