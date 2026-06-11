const menuData={dinner:{heading:"À La Carte",description:"Available Tuesday to Sunday from 18:00.",items:[
  ["Atlantic Scallop","Cauliflower, champagne beurre blanc, Oscietra caviar, dill oil","2 400","Signature"],
  ["Beef Tartare","Smoked yolk, capers, shallot, toasted brioche","1 900","Chef’s Choice"],
  ["Wild Sea Bass","Fennel, mussels, saffron velouté, sea herbs","2 800","Seasonal"],
  ["Duck Breast","Blackberry, celeriac, cocoa jus","2 600","Signature"],
  ["Black Truffle Risotto","Carnaroli rice, aged parmesan, winter truffle","2 300","Seasonal"],
  ["Dry-Aged Tenderloin","Morel, pommes anna, bone marrow jus","3 400","Chef’s Choice"]]},
 tasting:{heading:"The Velvet Journey",description:"Seven seasonal courses · 8 900 per guest.",items:[
  ["I · Arrival","Oyster, green apple, champagne granita","",""],["II · Garden","Heritage beetroot, goat curd, walnut","",""],["III · Coast","Atlantic scallop, caviar, beurre blanc","","Signature"],["IV · Field","Wild sea bass, fennel, saffron","",""],["V · Hearth","Dry-aged beef, morel, pommes anna","","Chef’s Choice"],["VI · Orchard","Pear, verjus, elderflower","","Seasonal"],["VII · Midnight","Dark chocolate, miso caramel, buckwheat","",""]]},
 dessert:{heading:"Desserts",description:"Composed to end the evening with restraint.",items:[
  ["Dark Chocolate & Miso","70% chocolate, miso caramel, buckwheat","1 100","Signature"],["Pear & Champagne","Poached pear, champagne sabayon, verbena","1 000","Seasonal"],["Vanilla Mille-Feuille","Madagascan vanilla, salted caramel","1 200","Chef’s Choice"],["Cheese Selection","European farmhouse cheeses, quince, walnut bread","1 800",""]]},
 wine:{heading:"Wine & Cocktails",description:"A cellar shaped by classic regions and thoughtful producers.",items:[
  ["Champagne Selection","Sommelier’s nightly selection · glass","2 100",""],["Burgundy Chardonnay","Mineral, precise, elegant · glass","1 900",""],["Barolo","Structured, floral, contemplative · glass","2 400",""],["Velvet Martini","Vodka, fino sherry, fig leaf","1 200","Signature"],["Midnight Negroni","Gin, cacao vermouth, bitter orange","1 300",""],["Zero Proof Garden","Verjus, basil, cucumber, sparkling tea","900",""]]}};

const page=document.body.dataset.page;
const nav=[['home','index.html','Home'],['menu','menu.html','Menu'],['gallery','gallery.html','Gallery'],['reserve','reserve.html','Reservations']];
const navLinks=nav.map(([id,url,label])=>`<a class="${page===id?'active':''}" href="${url}">${label}</a>`).join('');
const header=document.querySelector('[data-header]');
if(header)header.innerHTML=`<header class="site-header ${page!=='home'?'inner':''}"><a class="logo" href="index.html">VELVET TABLE</a><nav class="desktop-nav">${navLinks}</nav><div class="header-actions"><a class="button primary" href="reserve.html">Reserve</a><button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button></div></header>`;
const footer=document.querySelector('[data-footer]');
if(footer)footer.innerHTML=`<footer class="site-footer"><div class="footer-main"><div class="footer-brand"><a class="logo" href="index.html">VELVET TABLE</a><p>Contemporary fine dining, seasonal menus and intimate hospitality in the heart of Moscow.</p></div><div class="footer-col"><h4>Explore</h4>${navLinks}</div><div class="footer-col"><h4>Visit</h4><p>24 Grand Avenue<br>Moscow, 125009</p><p>Tue–Sun<br>18:00–00:00</p></div><div class="footer-col"><h4>Contact</h4><a href="tel:+74950000000">+7 495 000 00 00</a><a href="mailto:reserve@velvettable.com">reserve@velvettable.com</a><a href="#">Instagram ↗</a></div></div><div class="footer-bottom"><span>© 2026 VELVET TABLE</span><span>Privacy · Reservation Policy</span></div></footer>`;
const mobile=document.querySelector('[data-mobile-menu]');
if(mobile)mobile.innerHTML=`<aside class="mobile-menu" aria-hidden="true"><div class="mobile-menu-head"><a class="logo" href="index.html">VELVET TABLE</a><button class="mobile-close" aria-label="Close menu">×</button></div><nav class="mobile-links">${navLinks}</nav><div class="mobile-menu-foot"><span>Moscow · 24 Grand Avenue</span><span>Tue–Sun</span></div></aside>`;

const siteHeader=document.querySelector('.site-header');
const setHeader=()=>siteHeader?.classList.toggle('scrolled',scrollY>30);
addEventListener('scroll',setHeader,{passive:true});setHeader();
const burger=document.querySelector('.burger'),menu=document.querySelector('.mobile-menu');
function toggleMenu(open){menu?.classList.toggle('open',open);menu?.setAttribute('aria-hidden',String(!open));burger?.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open)}
burger?.addEventListener('click',()=>toggleMenu(true));document.querySelector('.mobile-close')?.addEventListener('click',()=>toggleMenu(false));

function dishMarkup(item){const [name,description,price,badge]=item;return `<article class="menu-dish"><div class="dish-line"><h3>${name}</h3><span class="dish-dots"></span>${price?`<span class="dish-price">${price} ₽</span>`:''}</div><p>${description}</p>${badge?`<span class="dish-badge">${badge}</span>`:''}</article>`}
const list=document.querySelector('[data-menu-list]');
function renderMenu(key){const data=menuData[key];if(!data||!list)return;list.innerHTML=data.items.map(dishMarkup).join('');document.querySelector('[data-menu-heading]').textContent=data.heading;document.querySelector('[data-menu-description]').textContent=data.description;document.querySelectorAll('[data-menu-tab]').forEach(tab=>tab.classList.toggle('active',tab.dataset.menuTab===key))}
document.querySelectorAll('[data-menu-tab]').forEach(tab=>tab.addEventListener('click',()=>renderMenu(tab.dataset.menuTab)));renderMenu('dinner');
const preview=document.querySelector('[data-menu-preview]');if(preview)preview.innerHTML=menuData.dinner.items.slice(0,4).map((item,i)=>`<article class="preview-item reveal"><span>0${i+1}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div><strong class="preview-price">${item[2]} ₽</strong></article>`).join('');

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const toast=document.querySelector('.toast');function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),4200)}
const reservationForm=document.querySelector('[data-reservation-form]');if(reservationForm){const date=reservationForm.querySelector('[type=date]');date.min=new Date().toISOString().slice(0,10);reservationForm.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(reservationForm);showToast(`Thank you, ${data.get('name')}. Your reservation request has been received.`);reservationForm.reset()})}
const lightbox=document.querySelector('[data-lightbox]');if(lightbox){const lbImage=lightbox.querySelector('img'),lbText=lightbox.querySelector('p');document.querySelectorAll('.gallery-grid figure').forEach(figure=>figure.addEventListener('click',()=>{lbImage.src=figure.querySelector('img').src;lbText.textContent=figure.querySelector('img').alt;lightbox.classList.add('open');document.body.style.overflow='hidden'}));const close=()=>{lightbox.classList.remove('open');document.body.style.overflow=''};lightbox.querySelector('button').addEventListener('click',close);lightbox.addEventListener('click',event=>{if(event.target===lightbox)close()});addEventListener('keydown',event=>{if(event.key==='Escape')close()})}
