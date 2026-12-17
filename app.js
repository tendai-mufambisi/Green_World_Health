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


const FEAT_PK=["Male Care","Women's Fertility Support","Breast & Uterine Wellness","Detox Care","Heartburn & Acidity","Stomach & Ulcer Comfort","Joints & Bones","Eye Care"];
const CORE=["VigPower","Prostacare","SoyPower","Chitosan","Aloe Vera Caps","Meal Cellulose","Joint Health Care","I-Power"];
const pkCard=([n,c,items])=>{const tot=items.reduce((s,i)=>s+(P[i]||0),0);
  return `<article class="pkg"><span class="cat">${c}</span><h3>${n}</h3><ul>${items.map(i=>`<li><span>${i}</span><span>$${P[i]}</span></li>`).join('')}</ul>
  <div class="foot"><div class="total">$${tot}<small>full package</small></div><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'm interested in the ${n} package ($${tot}). Can you advise me?`)}">Order</a></div></article>`};
const prCard=([n,p])=>`<div class="prod"><div class="ico">${leaf}</div><h4>${n}</h4><div class="row"><span class="price">$${p}</span><a target="_blank" rel="noopener" href="${wa(`Hi Tariro, I'd like to order ${n} ($${p}).`)}">Order →</a></div></div>`;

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
}