const I={
 "13521": "images/exterior-wide.jpg",
 "13523": "images/dining-counter.jpg",
 "13525": "images/burger-plate.jpg",
 "13527": "images/dining-room-clouds.jpg",
 "13529": "images/hot-chocolate.jpg",
 "13531": "images/entrance.jpg",
 "13533": "images/porch-windows.jpg",
 "13535": "images/dining-room.jpg",
 "13537": "images/painted-sky.jpg"
};
document.querySelectorAll('[data-i]').forEach(e=>e.src=I[e.dataset.i]);
const $=s=>document.querySelector(s),nv=$('#nv');
addEventListener('scroll',()=>nv.classList.toggle('on',scrollY>60),{passive:true});
$('#bg').onclick=()=>{const o=$('#lk').classList.toggle('on');$('#bg').setAttribute('aria-expanded',o)};
document.querySelectorAll('#lk a').forEach(a=>a.onclick=()=>$('#lk').classList.remove('on'));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&(x.target.classList.add('v'),io.unobserve(x.target))),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const C=['Breakfast Combos','3 Egg Omelets','French Toast',"Lite Eater’s"],
E='Each 2 large eggs with your choice of hash browns, country potatoes or fresh fruit, and a biscuit &amp; gravy, toast or English muffin.',
O=' Served with hash browns, country potatoes or fresh fruit, and a biscuit &amp; gravy, toast or English muffin.';
const M=[[0,'Bacon &amp; Eggs',E,15],[0,'Sausage Links &amp; Eggs',E,15],[0,'Corned Beef Hash &amp; Eggs',E,15],[0,'Country Fried Steak &amp; Eggs',E,16],[0,'Pork Chop &amp; Eggs',E,20],
[1,'Ultimate Omelet','Ham, bacon, sausage, bell pepper, onion, tomato, mushroom, jack &amp; cheddar cheese.'+O,19],[1,'Denver Omelet','Ham, bell pepper, onion &amp; Swiss cheese.'+O,15],[1,'Veggie Omelet','Spinach, mushroom, bell pepper, onion, tomato &amp; jack cheese.'+O,15],[1,'Meat Lover Omelet','Ham, bacon, sausage &amp; cheddar cheese.'+O,16],[1,'Chili Bean Omelet','Homemade chili beans, onions &amp; cheddar cheese.'+O,15],[1,'Bacon, Avocado &amp; Tomato Omelet','Bacon, avocado, tomato &amp; cheddar cheese.'+O,16],
[2,'French Toast, 3 Slices','3 slices of French toast, 2 eggs, and 2 bacon strips or 2 sausage links.',14.25],[2,'French Toast, 4 Slices','4 slices of French toast, 2 eggs, and 2 bacon strips or 2 sausage links.',16.25],
[3,'Lite Eater’s: Egg, Potatoes &amp; Toast','1 egg, potatoes &amp; toast.',11.5],[3,'Lite Eater’s: Pancake &amp; Egg','1 pancake, 1 egg &amp; 2 bacon strips or 2 sausage links.',12],[3,'Lite Eater’s: French Toast &amp; Egg','1 slice of French toast, 1 egg &amp; 2 bacon strips or 2 sausage links.',12]];
const f=n=>'$'+n.toFixed(2);let cat=-1;
function rm(){$('#ch').innerHTML=['All',...C].map((c,i)=>`<button class="chip ${i-1==cat?'on':''}" data-c="${i-1}">${c}</button>`).join('');
$('#mg').innerHTML=M.map((m,i)=>m[0]==cat||cat<0?`<article class="card"><div class="fb">${C[m[0]]}</div><div class="cb"><h3>${m[1]}</h3><p>${m[2]}</p><div class="row"><span class="pc">${f(m[3])}</span><button class="add" data-a="${i}">Add to cart</button></div></div></article>`:'').join('');}
$('#ch').onclick=e=>{const c=e.target.dataset.c;if(c!=null){cat=+c;rm()}};
const cart={};
$('#mg').onclick=e=>{const a=e.target.dataset.a;if(a!=null){cart[a]=(cart[a]||0)+1;rc();e.target.textContent='Added ✓';setTimeout(()=>e.target.textContent='Add to cart',900)}};
function rc(){let n=0,s=0;$('#items').innerHTML=Object.keys(cart).map(k=>{const q=cart[k],m=M[k];n+=q;s+=q*m[3];return`<div class="it"><h4>${m[1]} · ${f(m[3]*q)}</h4><div class="q"><button data-d="${k}" aria-label="Less">−</button><b>${q}</b><button data-u="${k}" aria-label="More">+</button><button class="rm" data-r="${k}">Remove</button></div></div>`}).join('')||'<p style="padding:20px 0">Your cart is empty.</p>';
$('#cn').textContent=n;$('#sb').textContent=f(s)}
$('#items').onclick=e=>{const d=e.target.dataset;if(d.u)cart[d.u]++;if(d.d&&--cart[d.d]<1)delete cart[d.d];if(d.r)delete cart[d.r];rc()};
$('#fab').onclick=()=>$('#dr').classList.add('on');$('#cx').onclick=()=>$('#dr').classList.remove('on');
const G=['13531','13525','13527','13537','13529','13533','13535','13521','13523'];let gi=0;
$('#gl').innerHTML=G.map((k,i)=>`<button data-g="${i}" aria-label="Open photo ${i+1}"><img src="${I[k]}" alt="Runway Cafe photo ${i+1}" loading="lazy"></button>`).join('');
const lb=$('#lb'),show=i=>{gi=(i+G.length)%G.length;lb.querySelector('img').src=I[G[gi]]};
$('#gl').onclick=e=>{const b=e.target.closest('[data-g]');if(b){show(+b.dataset.g);lb.classList.add('on')}};
lb.onclick=e=>{const c=e.target.className;if(c=='x'||e.target==lb)lb.classList.remove('on');if(c=='pv')show(gi-1);if(c=='nx')show(gi+1)};
addEventListener('keydown',e=>{if(e.key=='Escape'){lb.classList.remove('on');$('#dr').classList.remove('on')}if(lb.classList.contains('on')){if(e.key=='ArrowLeft')show(gi-1);if(e.key=='ArrowRight')show(gi+1)}});
rm();rc();
