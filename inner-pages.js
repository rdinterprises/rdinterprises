(function(){
 const data=window.RD_PRODUCTS||[];
 const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 const activePage=(document.body.dataset.productName||page==='product-detail.html')?'products':page.replace('.html','').replace('index','home');
 document.querySelectorAll('#mainNav a[data-page]').forEach(a=>{const active=a.dataset.page===activePage;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const params=new URLSearchParams(location.search);
 const name=params.get('machine')||'';
 const requestedName=document.body.dataset.productName||name;
 const current=data.find(p=>p.name.toLowerCase()===requestedName.toLowerCase())||data[0];
 const productUrl=p=>(p.slug||'product')+'.html';
 if(document.getElementById('detailName')){
  document.title=current.name+' | R.D. ENTERPRISES';
  document.getElementById('detailCrumb').textContent=current.name;
  document.getElementById('detailCategory').textContent='R.D. Enterprises · '+current.category;
  document.getElementById('detailName').textContent=current.name;
  document.getElementById('detailDescription').textContent=current.description;
  document.getElementById('detailImage').src=current.image;
  document.getElementById('detailImage').alt=current.name;
  document.getElementById('detailThumb').src=current.image;
  document.getElementById('detailThumb').alt=current.name;
  document.getElementById('detailLong').textContent=current.description+' Contact R.D. Enterprises for detailed specifications, available configurations, production capacity, pricing and delivery information.';
  const q=encodeURIComponent('I am interested in '+current.name+'. Please share product details, specifications and pricing.');
  document.getElementById('detailEnquire').href='contact.html?machine='+encodeURIComponent(current.name);
  document.getElementById('detailWhatsApp').href='https://wa.me/918685919343?text='+q;
  const related=data.filter(p=>p.name!==current.name).slice(0,3);
  document.getElementById('relatedMachines').innerHTML=related.map(p=>`<article class="inner-card"><a class="inner-card-img" href="${productUrl(p)}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="inner-card-body"><span class="inner-tag">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><a class="inner-link" href="${productUrl(p)}">View details <b>↗</b></a></div></article>`).join('');
 }
 const productGrid=document.getElementById('productGrid');
 if(productGrid){
  productGrid.innerHTML=data.map(p=>`<article class="inner-card product-entry" data-category="${p.category}" data-name="${p.name.toLowerCase()}"><a class="inner-card-img" href="${productUrl(p)}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="inner-card-body"><span class="inner-tag">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><a class="inner-link" href="${productUrl(p)}">View product details <b>↗</b></a></div></article>`).join('');
 }
 const search=document.getElementById('machineSearch');
 if(search){
  const cards=[...document.querySelectorAll('.product-entry')];
  const count=document.getElementById('machineCount');
  const buttons=[...document.querySelectorAll('.filters .filter')];
  let active=params.get('category')||'all';
  function filter(){
   const query=search.value.trim().toLocaleLowerCase();
   let visible=0;
   cards.forEach(card=>{
    const category=(card.dataset.category||'').trim().toLocaleLowerCase();
    const name=(card.dataset.name||'').toLocaleLowerCase();
    const categoryMatch=active==='all'||category===active.toLocaleLowerCase();
    const searchMatch=!query||name.includes(query)||category.includes(query);
    const show=categoryMatch&&searchMatch;
    card.hidden=!show;
    if(show)visible++;
   });
   count.textContent=visible+' '+(visible===1?'product':'products');
   let empty=document.getElementById('noMachineResults');
   if(!visible){
    if(!empty){
     empty=document.createElement('p');
     empty.id='noMachineResults';
     empty.className='no-machine-results';
     empty.textContent='No machines found. Try another search or category.';
     productGrid.appendChild(empty);
    }
   }else if(empty){empty.remove();}
  }
  buttons.forEach(button=>{
   button.classList.toggle('active',(button.dataset.filter||'all')===active);
   button.setAttribute('aria-pressed',button.classList.contains('active')?'true':'false');
   button.addEventListener('click',()=>{
    buttons.forEach(item=>{
     const selected=item===button;
     item.classList.toggle('active',selected);
     item.setAttribute('aria-pressed',selected?'true':'false');
    });
    active=button.dataset.filter||'all';
    filter();
   });
  });
  search.addEventListener('input',filter);
  filter();
 }
 const form=document.getElementById('enquiryForm');
 if(form){const m=params.get('machine');if(m)form.querySelector('textarea').value='I am interested in '+m+'. Please share more details.';form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const message=['Machinery enquiry from RD Enterprises website','Name: '+f.get('name'),'Phone: '+f.get('phone'),'Email: '+f.get('email'),'Category: '+f.get('machine'),'Requirement: '+f.get('message')].join('\n');window.open('https://wa.me/918685919343?text='+encodeURIComponent(message),'_blank');});}
})();