(function(){
 const data=window.RD_PRODUCTS||[];
 const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 const activePage=page==='product-detail.html'?'products':page.replace('.html','').replace('index','home');
 document.querySelectorAll('#mainNav a[data-page]').forEach(a=>{const active=a.dataset.page===activePage;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const params=new URLSearchParams(location.search);
 const name=params.get('machine')||'';
 const current=data.find(p=>p.name.toLowerCase()===name.toLowerCase())||data[0];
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
  document.getElementById('relatedMachines').innerHTML=related.map(p=>`<article class="inner-card"><a class="inner-card-img" href="product-detail.html?machine=${encodeURIComponent(p.name)}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="inner-card-body"><span class="inner-tag">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><a class="inner-link" href="product-detail.html?machine=${encodeURIComponent(p.name)}">View details <b>↗</b></a></div></article>`).join('');
 }
 const productGrid=document.getElementById('productGrid');
 if(productGrid){
  productGrid.innerHTML=data.map(p=>`<article class="inner-card product-entry" data-category="${p.category}" data-name="${p.name.toLowerCase()}"><a class="inner-card-img" href="product-detail.html?machine=${encodeURIComponent(p.name)}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="inner-card-body"><span class="inner-tag">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><a class="inner-link" href="product-detail.html?machine=${encodeURIComponent(p.name)}">View product details <b>↗</b></a></div></article>`).join('');
 }
 const search=document.getElementById('machineSearch');
 if(search){const cards=[...document.querySelectorAll('.product-entry')],count=document.getElementById('machineCount');let active='all';function filter(){let n=0;cards.forEach(c=>{const ok=(active==='all'||c.dataset.category===active)&&c.dataset.name.includes(search.value.toLowerCase());c.hidden=!ok;if(ok)n++;});count.textContent=n+' products';}search.addEventListener('input',filter);document.querySelectorAll('.filters .filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filters .filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.filter;filter();}));filter();}
 const form=document.getElementById('enquiryForm');
 if(form){const m=params.get('machine');if(m)form.querySelector('textarea').value='I am interested in '+m+'. Please share more details.';form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const message=['Machinery enquiry from RD Enterprises website','Name: '+f.get('name'),'Phone: '+f.get('phone'),'Email: '+f.get('email'),'Category: '+f.get('machine'),'Requirement: '+f.get('message')].join('\n');window.open('https://wa.me/918685919343?text='+encodeURIComponent(message),'_blank');});}
})();