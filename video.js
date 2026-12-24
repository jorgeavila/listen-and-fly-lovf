/* un solo video: primer espacio / el estanque (botones o swipe) */
(function(){
var box=document.querySelector('.hx');if(!box)return;
var v=box.querySelector('video'),tabs=[].slice.call(box.querySelectorAll('.hx-seg button')),line=box.querySelector('.hx-l'),dd=box.querySelectorAll('.hx-f dd'),cur=0;
var E=[{src:'muros-vivo',l:'Un álbum completo, en mantas y rodeados de luz.',f:['en mantas','entre los troncos','compacta']},
       {src:'estanque-vivo',l:'La misma noche, en grande, alrededor del agua.',f:['en mantas','de 5 × 3 m','más robusta']}];
function play(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
function go(i){if(i===cur||!E[i])return;cur=i;
 v.poster='assets/visual/'+E[i].src+'.jpg';v.src='assets/'+E[i].src+'.mp4';play();
 line.textContent=E[i].l;E[i].f.forEach(function(t,k){dd[k].textContent=t});
 tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i)})}
tabs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
var x0=null,y0=0,a=box.querySelector('.hx-v');
a.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
a.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(dx<0?1:0)},{passive:true});
new IntersectionObserver(function(e){if(e[0].isIntersecting)play();else v.pause()},{threshold:.2}).observe(v);
})();
/* desplegables: el menú y los enlaces abren su sección */
(function(){
function open(id){var s=document.getElementById(id),d=s&&s.querySelector('details');if(d){d.open=true;setTimeout(function(){s.scrollIntoView({behavior:'smooth'})},30)}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)open(a.getAttribute('href').slice(1))});
if(location.hash)open(location.hash.slice(1));
})();
