const menu=document.querySelector('.menu-toggle');const navEl=document.querySelector('#mainNav');if(menu&&navEl){menu.addEventListener('click',()=>{navEl.classList.toggle('open');menu.setAttribute('aria-expanded',navEl.classList.contains('open')?'true':'false')})}const search=document.querySelector('#machineSearch');const filters=[...document.querySelectorAll('.filter')];const cards=[...document.querySelectorAll('.product-card[data-category]')];let category='all';function applyFilter(){const q=(search?.value||'').trim().toLowerCase();let shown=0;cards.forEach(card=>{const okCat=category==='all'||card.dataset.category===category;const okText=(card.dataset.name+' '+card.textContent).toLowerCase().includes(q);card.style.display=okCat&&okText?'':'none';if(okCat&&okText)shown++});const count=document.querySelector('#machineCount');if(count)count.textContent=shown+' machines';const empty=document.querySelector('#emptyState');if(empty)empty.style.display=shown?'none':'block'}filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));b.classList.add('active');category=b.dataset.filter;applyFilter()}));if(search)search.addEventListener('input',applyFilter);
// Reveal-on-scroll motion for the refreshed home page.
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.home .reveal').forEach(el => revealObserver.observe(el));
} else {
  document.querySelectorAll('.home .reveal').forEach(el => el.classList.add('visible'));
}
