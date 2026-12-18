{
const WA = "263771474600";
const P = {"Chitosan":30,"Kuding Tea":14,"Int-Cleansing Tea":16,"Kidney Tonifyer":36,"Soybean Lecithin":24,"Meal Cellulose":26,"Propolis Caps":35,"Aloe Vera Caps":26,"Zinc":20,"Spirulina":25,"Cardio Power":24,"Deep Sea Fish Oil":31,"Garlic Oil":29,"Lipid Care Tea":17,"Compound Q10":36,"Spirulina Plus":25,"Vitamin E":28,"A-Power":53,"Ginseng RHs":52,"Cordyceps":24,"Multi-Vitamin":30,"Pine Pollen Tea":17,"Blueberry Juice":29,"Ganoderma":29,"Compound Marrow":34,"Balsam Pear Tea":16,"Glucoblock":22,"Bitter Buckwheat Tea":18,"Livergen":35,"Royal Jelly":23,"Joint Health Care":37,"Calcium":26,"SoyPower":23,"I-Power":31,"B-Carotene":26,"Blueberry Super Nutrition":59,"B-Carotene & Lycopene":26,"Parashield":19,"VigPower":34,"Prostacare":46,"Slimming Caps":36,"Pro-Slim Tea":14,"Ginkgo Biloba":29,"Kuding Plus Tea":14,"I-Shine":29,"Ganoderma Coffee":29,"Breast Care Tea":20,"Uterus Cleansing Pill":38,"Clear Lung Tea":17,"Toothpaste":10,"Olive Soap":5,"Kids Calcium":10,"Kids Multi-Vitamin":10,"Kids Zinc":11,"Super Enzyme Q10":36};
const K = [
 ["Immune Care","Immunity",["A-Power","Ginseng RHs","Cordyceps","Spirulina","Multi-Vitamin","Pine Pollen Tea","Blueberry Juice","Propolis Caps","Aloe Vera Caps","Ganoderma","Compound Marrow"]],
 ["Detox Care","Digestion",["Chitosan","Kuding Tea","Int-Cleansing Tea","Kidney Tonifyer","Soybean Lecithin","Meal Cellulose"]],
 ["Digestive Care","Digestion",["Propolis Caps","Int-Cleansing Tea","Meal Cellulose","Aloe Vera Caps","Zinc","Chitosan","Spirulina"]],
 ["Heart & Blood Pressure Support","Heart",["Cardio Power","Deep Sea Fish Oil","Garlic Oil","Lipid Care Tea","Soybean Lecithin","Compound Q10","Spirulina Plus","Vitamin E"]],
 ["Blood Sugar Support","Heart",["Balsam Pear Tea","Glucoblock","Chitosan","Garlic Oil","Meal Cellulose","Spirulina Plus","Bitter Buckwheat Tea"]],
 ["Liver Care","Digestion",["Lipid Care Tea","Livergen","Soybean Lecithin","Multi-Vitamin","Kuding Plus Tea","Cordyceps","Chitosan","Spirulina Plus","Royal Jelly"]],
 ["Joints & Bones","Body",["Joint Health Care","Calcium","Deep Sea Fish Oil","Compound Marrow","SoyPower","Zinc"]],
 ["Eye Care","Body",["I-Power","B-Carotene","Vitamin E","Livergen","Blueberry Juice","Multi-Vitamin"]],
 ["Skin Care","Beauty",["Lipid Care Tea","Blueberry Juice","Royal Jelly","Aloe Vera Caps","Vitamin E","Olive Soap"]],
 ["Acne Care","Beauty",["Olive Soap","Propolis Caps","Royal Jelly","Aloe Vera Caps","Multi-Vitamin"]],
 ["Male Care","Men & Women",["VigPower","Kidney Tonifyer","Cordyceps","Prostacare","Zinc","B-Carotene","Pine Pollen Tea"]],
 ["Women's Fertility Support","Men & Women",["SoyPower","Multi-Vitamin","Zinc","Pine Pollen Tea"]],
 ["Couples' Fertility Support","Men & Women",["VigPower","SoyPower","Zinc","Multi-Vitamin"]],
 ["Breast & Uterine Wellness","Men & Women",["Breast Care Tea","Ganoderma","A-Power","Chitosan","Uterus Cleansing Pill","Ginseng RHs"]],
 ["Menstrual Comfort","Men & Women",["SoyPower","Aloe Vera Caps","Calcium","Spirulina","Breast Care Tea"]],
 ["Slimming Care","Body",["Slimming Caps","Pro-Slim Tea","Chitosan","Int-Cleansing Tea","Spirulina","Meal Cellulose","Kuding Plus Tea","Lipid Care Tea"]],
 ["Stomach & Ulcer Comfort","Digestion",["Chitosan","Meal Cellulose","Propolis Caps","Spirulina"]],
 ["Heartburn & Acidity","Digestion",["Aloe Vera Caps","Meal Cellulose","Chitosan","Zinc","Kuding Plus Tea","Int-Cleansing Tea"]],
 ["Gut Cleanse","Digestion",["Parashield","Spirulina","Multi-Vitamin","Propolis Caps","Kuding Plus Tea","Int-Cleansing Tea"]],
 ["Gallbladder Support","Digestion",["Ganoderma","Calcium","Livergen","Soybean Lecithin"]],
 ["Piles Comfort","Digestion",["Meal Cellulose","Aloe Vera Caps","Spirulina","Kuding Plus Tea"]],
 ["Cellular Wellness","Immunity",["A-Power","Ganoderma","Ginseng RHs","Blueberry Super Nutrition","Spirulina Plus","Vitamin E","Aloe Vera Caps"]],
 ["Antioxidant Protection","Immunity",["Zinc","B-Carotene & Lycopene","Deep Sea Fish Oil","Multi-Vitamin","Meal Cellulose","Blueberry Juice","Garlic Oil","Kuding Plus Tea","Cordyceps"]],
 ["Allergy Support","Immunity",["Ganoderma","A-Power","Spirulina","Ginseng RHs","Pine Pollen Tea"]],
 ["Natural Defence","Immunity",["Propolis Caps","Garlic Oil","Zinc"]],
 ["Intimate Health Support","Immunity",["A-Power","Ginseng RHs","Propolis Caps","Kuding Tea","Chitosan","Parashield"]],
 ["Lungs & Breathing","Body",["Clear Lung Tea","Cordyceps","Ganoderma","Aloe Vera Caps"]],
 ["Memory & Focus","Mind",["Ginkgo Biloba","Compound Marrow","Soybean Lecithin","Kuding Plus Tea"]],
 ["Healthy Ageing Mind","Mind",["Ginkgo Biloba","Soybean Lecithin","Super Enzyme Q10","Livergen","Lipid Care Tea","Multi-Vitamin","Spirulina"]],
 ["Headache Relief Support","Mind",["Kuding Plus Tea","I-Shine","Cardio Power","Ganoderma Coffee"]],
 ["Better Sleep","Mind",["I-Shine","Compound Marrow","Calcium","Pine Pollen Tea","Ginkgo Biloba"]],
 ["Circulation Support","Heart",["Cardio Power","Lipid Care Tea","Deep Sea Fish Oil","Ginkgo Biloba","Multi-Vitamin"]],
 ["Energy & Iron Support","Body",["Spirulina","Multi-Vitamin","Pine Pollen Tea","Propolis Caps"]],
 ["Backache Support","Body",["Compound Marrow","Cordyceps","Calcium","SoyPower"]],
 ["Teeth & Gums","Body",["Compound Q10","Multi-Vitamin","Toothpaste"]],
 ["Inflammation Support","Body",["Garlic Oil","Aloe Vera Caps","Kuding Tea","Propolis Caps","Pine Pollen Tea"]],
 ["Kidney Support","Body",["Cordyceps","VigPower"]],
 ["Children's Care","Family",["Kids Calcium","Deep Sea Fish Oil","Kuding Plus Tea","Soybean Lecithin","Kids Multi-Vitamin","Kids Zinc"]],
 ["Recovery After Alcohol","Family",["Livergen","Lipid Care Tea","Multi-Vitamin","Spirulina"]]
];
const leaf='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/></svg>';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});


const IMG={"VigPower": "img/p-vigpower.jpg?v=2", "Prostacare": "img/p-prostacare.jpg?v=2", "Kidney Tonifyer": "img/p-kidney-tonifyer.jpg?v=2", "Pine Pollen Tea": "img/p-pine-pollen-tea.jpg?v=2", "SoyPower": "img/p-soypower.jpg?v=2", "Royal Jelly": "img/p-royal-jelly.jpg?v=2", "Kuding Plus Tea": "img/p-kuding-plus-tea.jpg?v=2", "Chitosan": "img/p-chitosan.jpg?v=2", "Aloe Vera Caps": "img/p-aloe-vera-caps.jpg?v=2", "Int-Cleansing Tea": "img/p-int-cleansing-tea.jpg?v=2", "Zinc": "img/p-zinc.jpg?v=2", "B-Carotene & Lycopene": "img/p-b-carotene-lycopene.jpg?v=2", "Deep Sea Fish Oil": "img/p-deep-sea-fish-oil.jpg?v=2", "Spirulina Plus": "img/p-spirulina-plus.jpg?v=2", "Blueberry Juice": "img/p-blueberry-juice.jpg?v=2", "Cordyceps": "img/p-cordyceps.jpg?v=2", "Ganoderma": "img/p-ganoderma.jpg?v=2", "Garlic Oil": "img/p-garlic-oil.jpg?v=2", "Clear Lung Tea": "img/p-clear-lung-tea.jpg?v=2", "Glucoblock": "img/p-glucoblock.jpg?v=2", "Balsam Pear Tea": "img/p-balsam-pear-tea.jpg?v=2", "Lipid Care Tea": "img/p-lipid-care-tea.jpg?v=2", "Soybean Lecithin": "img/p-soybean-lecithin.jpg?v=2", "Cardio Power": "img/p-cardio-power.jpg?v=2", "Compound Q10": "img/p-compound-q10.jpg?v=2", "Ginkgo Biloba": "img/p-ginkgo-biloba.jpg?v=2", "Propolis Caps": "img/p-propolis-caps.jpg?v=2", "A-Power": "img/p-a-power.jpg?v=2"};
const PIMG={"Male Care": "img/pk-male.jpg?v=2", "Detox Care": "img/pk-detox.jpg?v=2", "Heartburn & Acidity": "img/pk-acids.jpg?v=2", "Stomach & Ulcer Comfort": "img/pk-digestive.jpg?v=2", "Digestive Care": "img/pk-digestive.jpg?v=2", "Piles Comfort": "img/pk-piles.jpg?v=2", "Women's Fertility Support": "img/pk-female.jpg?v=2", "Eye Care": "img/pk-eye.jpg?v=2", "Lungs & Breathing": "img/pk-respiratory.jpg?v=2", "Blood Sugar Support": "img/pk-diabetes.jpg?v=2", "Heart & Blood Pressure Support": "img/pk-circulatory.jpg?v=2", "Circulation Support": "img/pk-circulatory.jpg?v=2", "Immune Care": "img/pk-immune.jpg?v=2"};
const FEAT_PK=["Male Care","Women's Fertility Support","Breast & Uterine Wellness","Detox Care","Heartburn & Acidity","Stomach & Ulcer Comfort","Joints & Bones","Eye Care"];
const CORE=["VigPower","Prostacare","Kidney Tonifyer","SoyPower","Royal Jelly","Chitosan","Aloe Vera Caps","Deep Sea Fish Oil"];
const pkCard=([n,c,items])=>{const tot=items.reduce((s,i)=>s+(P[i]||0),0);
  const thumbs=items.filter(i=>IMG[i]).slice(0,4);
  const media=PIMG[n]?`<div class="pk-media"><img src="${PIMG[n]}" alt="Green World ${n} package products" loading="lazy" width="782" height="369"></div>`:thumbs.length?`<div class="pk-media pk-thumbs">${thumbs.map(i=>`<img src="${IMG[i]}" alt="Green World ${i}" loading="lazy">`).join('')}</div>`:'';
  return `<article class="pkg">${media}<span class="cat">${c}</span><h3>${n}</h3><ul>${items.map(i=>`<li><span>${i}</span><span>$${P[i]}</span></li>`).join('')}</ul>
  <div class="foot"><div class="total">$${tot}<small>full package</small></div><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'm interested in the ${n} package ($${tot}). Can you advise me?`)}">Order</a></div></article>`};
const prCard=([n,p])=>`<div class="prod">${IMG[n]?`<div class="ph"><img src="${IMG[n]}" alt="Green World ${n}" loading="lazy"></div>`:`<div class="ph ph-empty">${leaf}</div>`}<h4>${n}</h4><div class="row"><span class="price">$${p}</span><a target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'd like to order ${n} ($${p}).`)}">Order →</a></div></div>`;

const gEl=document.getElementById('pkgGrid'),fEl=document.getElementById('filters');
if(gEl){
  if(gEl.dataset.mode==='featured'){gEl.innerHTML=FEAT_PK.map(n=>K.find(k=>k[0]===n)).filter(Boolean).map(pkCard).join('')}
  else{
    const cats=["All",...new Set(K.map(k=>k[1]))];let cur="All";
    const r=()=>{fEl.innerHTML=cats.map(c=>`<button class="chip ${c===cur?'on':''}" data-c="${c}">${c}</button>`).join('');
      gEl.innerHTML=K.filter(k=>cur==="All"||k[1]===cur).map(pkCard).join('')};
    fEl.addEventListener('click',e=>{if(e.target.dataset.c){cur=e.target.dataset.c;r()}});r();
  }
}
const pEl=document.getElementById('prodGrid'),s=document.getElementById('search');
if(pEl){
  if(pEl.dataset.mode==='core'){pEl.innerHTML=CORE.map(n=>prCard([n,P[n]])).join('')}
  else{
    const r=()=>{const q=s.value.trim().toLowerCase();const l=Object.entries(P).filter(([n])=>n.toLowerCase().includes(q)).sort((a,b)=>a[0].localeCompare(b[0]));
      pEl.innerHTML=l.length?l.map(prCard).join(''):'<p class="empty">No product found. Ask Tariro on WhatsApp.</p>'};
    s.addEventListener('input',r);r();
  }
}

const mb=document.getElementById('menuBtn'),nl=document.getElementById('navLinks');
if(mb&&nl){mb.addEventListener('click',()=>{const o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o)});nl.addEventListener('click',e=>{if(e.target.tagName==='A'){nl.classList.remove('open');mb.setAttribute('aria-expanded','false')}})}

const hs=document.getElementById('homeSearch'),hr=document.getElementById('homeResults'),qk=document.getElementById('quick');
if(hs){
  const SYN={ulcer:["Stomach & Ulcer Comfort","Heartburn & Acidity"],ulcers:["Stomach & Ulcer Comfort","Heartburn & Acidity"],acid:["Heartburn & Acidity","Stomach & Ulcer Comfort"],men:["Male Care","Couples' Fertility Support"],man:["Male Care"],male:["Male Care"],prostate:["Male Care"],women:["Women's Fertility Support","Breast & Uterine Wellness","Menstrual Comfort"],female:["Women's Fertility Support","Breast & Uterine Wellness","Menstrual Comfort"],fertility:["Women's Fertility Support","Couples' Fertility Support","Male Care"],pregnant:["Women's Fertility Support"],fibroid:["Breast & Uterine Wellness"],period:["Menstrual Comfort"],bones:["Joints & Bones","Backache Support"],bone:["Joints & Bones"],joint:["Joints & Bones"],arthritis:["Joints & Bones"],eye:["Eye Care"],eyes:["Eye Care"],sugar:["Blood Sugar Support"],diabetes:["Blood Sugar Support"],bp:["Heart & Blood Pressure Support"],pressure:["Heart & Blood Pressure Support"],weight:["Slimming Care"],slim:["Slimming Care"],sleep:["Better Sleep"],kids:["Children's Care"],children:["Children's Care"],immune:["Immune Care"],detox:["Detox Care","Gut Cleanse"]};
  const QUICK=["Men's health","Women's health","Ulcers","Detox","Bones","Eyes","Fertiliser"];
  qk.innerHTML=QUICK.map(q=>`<button class="chip" data-q="${q}">${q}</button>`).join('');
  qk.addEventListener('click',e=>{if(e.target.dataset.q){hs.value=e.target.dataset.q;run()}});
  const fert=`<a class="res" target="_blank" rel="noopener" href="${wa("Hi Tariro, I'd like to know more about Nutriplant Organic Plus fertiliser.")}"><span><b>Nutriplant Organic Plus</b><small>Organic fertiliser · ask for price</small></span><span class="go">Ask →</span></a>`;
  function run(){
    const q=hs.value.trim().toLowerCase();
    if(!q){hr.innerHTML='';return}
    const words=q.replace(/'s/g,'').split(/\s+/);
    const names=new Set();words.forEach(w=>(SYN[w]||[]).forEach(n=>names.add(n)));
    const pk=(names.size?[...names].map(n=>K.find(k=>k[0]===n)).filter(Boolean):K.filter(k=>k[0].toLowerCase().includes(q)||k[1].toLowerCase().includes(q))).slice(0,6);
    const pr=Object.entries(P).filter(([n])=>n.toLowerCase().includes(q)).slice(0,6);
    const fz=/fert|plant|farm|crop|garden|soil/.test(q);
    let out='';
    if(pk.length)out+='<p class="res-h">Packages</p><div class="res-list">'+pk.map(([n,c,it])=>{const t=it.reduce((s,i)=>s+(P[i]||0),0);return `<a class="res" target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'm interested in the ${n} package ($${t}). Can you advise me?`)}"><span><b>${n}</b><small>${it.length} products · $${t}</small></span><span class="go">Order →</span></a>`}).join('')+'</div>';
    if(pr.length)out+='<p class="res-h">Products</p><div class="res-list">'+pr.map(([n,p])=>`<a class="res" target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'd like to order ${n} ($${p}).`)}"><span><b>${n}</b><small>$${p}</small></span><span class="go">Order →</span></a>`).join('')+'</div>';
    if(fz)out+='<p class="res-h">Agriculture</p><div class="res-list">'+fert+'</div>';
    hr.innerHTML=out||`<p class="empty">Nothing found for "${hs.value.replace(/[<>&"]/g,'')}". <a href="${wa('Hi Tariro, I\'m looking for something for: '+hs.value)}" target="_blank" rel="noopener" style="color:var(--green);font-weight:600">Ask Tariro on WhatsApp →</a></p>`;
  }
  hs.addEventListener('input',run);
}

const deck=document.getElementById('deck');
if(deck){
  const D=[["Male Care","Men's health"],["Women's Fertility Support","Women's health"],["Detox Care","Detox"],["Heartburn & Acidity","Acidity"],["Stomach & Ulcer Comfort","Ulcers"],["Eye Care","Eyes"]];
  const cards=D.map(([n,tag])=>{const k=K.find(x=>x[0]===n);if(!k)return null;const it=k[2],t=it.reduce((s,i)=>s+(P[i]||0),0);
    const el=document.createElement('article');el.className='dcard';el.setAttribute('aria-roledescription','slide');
    el.innerHTML=`<div class="dp"><img src="${PIMG[n]}" alt="Green World ${n} products" draggable="false"></div><div class="db"><span class="dt">${tag}</span><h3>${n}</h3><ul>${it.slice(0,3).map(i=>`<li><span>${i}</span><span>$${P[i]}</span></li>`).join('')}</ul><div class="df"><div><b>$${t}</b><small>${it.length} products · full package</small></div><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'm interested in the ${n} package ($${t}). Can you advise me?`)}">Ask Tariro</a></div></div>`;
    deck.appendChild(el);return el}).filter(Boolean);
  const dots=document.getElementById('deckDots');let order=cards.map((_,i)=>i),busy=false;
  dots.innerHTML=cards.map((_,i)=>`<button aria-label="Show package ${i+1}"></button>`).join('');
  const paint=()=>{order.forEach((ci,p)=>{cards[ci].dataset.pos=p;cards[ci].setAttribute('aria-hidden',p?'true':'false');cards[ci].querySelectorAll('a').forEach(x=>x.tabIndex=p?-1:0)});[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===order[0]))};
  const next=()=>{if(busy)return;busy=true;const f=cards[order[0]];f.classList.add('out');order.push(order.shift());order.forEach((ci,p)=>{if(cards[ci]!==f)cards[ci].dataset.pos=p});[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===order[0]));setTimeout(()=>{f.classList.add('tuck');f.classList.remove('out');paint();setTimeout(()=>{f.classList.remove('tuck');busy=false},600)},450)};
  const prev=()=>{if(busy)return;busy=true;const f=cards[order[order.length-1]];f.classList.add('in');setTimeout(()=>{order.unshift(order.pop());paint();f.classList.remove('in');setTimeout(()=>busy=false,550)},450)};
  const go=i=>{const steps=(order.indexOf(i)+order.length)%order.length;if(!steps)return;order=order.slice(steps).concat(order.slice(0,steps));paint()};
  const toFront=ci=>{if(busy||order[0]===ci)return;busy=true;const f=cards[order[0]];f.classList.add('out');
    order=[ci].concat(order.filter(x=>x!==ci&&x!==order[0]),[order[0]]);
    order.forEach((c,p)=>{if(cards[c]!==f)cards[c].dataset.pos=p});[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===order[0]));
    setTimeout(()=>{f.classList.add('tuck');f.classList.remove('out');paint();setTimeout(()=>{f.classList.remove('tuck');busy=false},600)},450)};
  let moved=false;
  deck.addEventListener('click',e=>{if(moved){moved=false;return}const c=e.target.closest('.dcard');if(!c||c.dataset.pos==='0')return;e.preventDefault();toFront(cards.indexOf(c));reset()});
  paint();
  document.getElementById('deckNext').onclick=()=>{next();reset()};document.getElementById('deckPrev').onclick=()=>{prev();reset()};
  dots.onclick=e=>{const i=[...dots.children].indexOf(e.target);if(i>=0){toFront(i);reset()}};
  let sx=null;deck.addEventListener('pointerdown',e=>{sx=e.clientX});deck.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){moved=true;dx<0?next():prev();reset()}});
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let tm=null,paused=false;
  const reset=()=>{clearInterval(tm);if(!still)tm=setInterval(()=>{if(!paused&&!document.hidden)next()},4000)};
  deck.addEventListener('mouseenter',()=>paused=true);deck.addEventListener('mouseleave',()=>paused=false);
  deck.addEventListener('focusin',()=>paused=true);deck.addEventListener('focusout',()=>paused=false);
  reset();
}

document.querySelectorAll('.tile[data-q]').forEach(t=>t.addEventListener('click',e=>{const hs2=document.getElementById('homeSearch');if(!hs2)return;e.preventDefault();hs2.value=t.dataset.q.replace("'s",'');hs2.dispatchEvent(new Event('input'));document.querySelector('.finder').scrollIntoView({behavior:'smooth'})}));
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
  const tag=()=>document.querySelectorAll('main section:not(.hero) h2, .tile, .step, .pkg, .prod, .info, .farm-photo, .avatar, .disclaimer').forEach((el,i)=>{if(!el.classList.contains('rv')){el.classList.add('rv');el.style.transitionDelay=((i%4)*70)+'ms';io.observe(el)}});
  tag();new MutationObserver(tag).observe(document.querySelector('main'),{childList:true,subtree:true});
}

const spotsEl=document.getElementById('spots'),card=document.getElementById('spotCard');
if(spotsEl&&card){
  const S=[["Eyes","Eye Care",50,8.3,"r"],["Lungs","Lungs & Breathing",42,25,"l"],["Heart","Heart & Blood Pressure Support",58,27,"r"],["Stomach & ulcers","Stomach & Ulcer Comfort",50,36,"l"],["Detox","Detox Care",50,44.5,"r"],["Men's health","Male Care",43,52.5,"l"],["Women's health","Women's Fertility Support",57,52.5,"r"],["Joints & bones","Joints & Bones",35,78,"l"]];
  spotsEl.innerHTML=S.map(([l,,x,y,s],i)=>`<button class="hs ${s}" style="left:${x}%;top:${y}%" data-i="${i}" aria-label="${l}"><span>${l}</span></button>`).join('');
  const btns=[...spotsEl.children];let cur=-1,auto=null;
  const show=i=>{if(i===cur)return;cur=i;const [l,n]=S[i];const k=K.find(x=>x[0]===n);if(!k)return;const it=k[2],t=it.reduce((s,x)=>s+(P[x]||0),0);
    btns.forEach((b,j)=>b.classList.toggle('on',j===i));
    const th=it.filter(x=>IMG[x]).slice(0,4);
    const media=PIMG[n]?`<div class="sp"><img src="${PIMG[n]}" alt="Green World ${n} products"></div>`:`<div class="sp th">${th.map(x=>`<img src="${IMG[x]}" alt="Green World ${x}">`).join('')}</div>`;
    const html=`${media}<div class="sb"><span class="st">${l}</span><h3>${n}</h3><ul>${it.slice(0,3).map(x=>`<li><span>${x}</span><b>$${P[x]}</b></li>`).join('')}</ul><div class="sf"><div><b>$${t}</b><small>${it.length} products · full package</small></div><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'm interested in the ${n} package ($${t}). Can you advise me?`)}">Ask Tariro</a></div></div>`;
    if(!card.innerHTML){card.innerHTML=html;return}
    card.classList.add('swap');setTimeout(()=>{card.innerHTML=html;card.classList.add('swap');requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.remove('swap')))},300)};
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start=()=>{clearInterval(auto);if(!still)auto=setInterval(()=>{if(!document.hidden)show((cur+1)%S.length)},3800)};
  spotsEl.addEventListener('click',e=>{const b=e.target.closest('.hs');if(!b)return;show(+b.dataset.i);clearInterval(auto);setTimeout(start,12000)});
  spotsEl.addEventListener('mouseover',e=>{const b=e.target.closest('.hs');if(b&&matchMedia('(hover:hover)').matches){show(+b.dataset.i);clearInterval(auto)}});
  spotsEl.addEventListener('mouseleave',()=>start());
  show(5);start();
}
}