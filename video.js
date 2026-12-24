/* videos de temporada: corren en silencio al verse; un solo audio a la vez */
(function(){
[].forEach.call(document.querySelectorAll('.pv'),function(box){var v=box.querySelector('video'),b=box.querySelector('button');
 function play(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
 function sync(){b.textContent=v.muted?'activar sonido':'silenciar';b.setAttribute('aria-pressed',!v.muted)}
 v.muted=true;new IntersectionObserver(function(e){if(e[0].isIntersecting)play();else{v.pause();v.muted=true;sync()}},{threshold:.3}).observe(v);
 b.addEventListener('click',function(){v.muted=!v.muted;if(!v.muted){[].forEach.call(document.querySelectorAll('video'),function(o){if(o!==v)o.muted=true});
  var s=document.getElementById('snd');if(s){s.setAttribute('aria-pressed','false');s.querySelector('.sndt').textContent='activar sonido'}}play();sync()});
 sync()});
})();

/* temporadas: pestañas y swipe horizontal */
(function(){
var s=document.querySelector('.tmp-s');if(!s)return;
var ps=[].slice.call(s.children),ts=[].slice.call(document.querySelectorAll('.tmp-t button')),cur=0;
function fit(){s.style.height=ps[cur].offsetHeight+'px'}
function mark(i){if(i===cur)return;cur=i;ts.forEach(function(t,k){t.setAttribute('aria-selected',k===i)});fit()}
s.addEventListener('scroll',function(){mark(Math.round(s.scrollLeft/s.clientWidth))},{passive:true});
ts.forEach(function(t,i){t.addEventListener('click',function(){s.scrollTo({left:i*s.clientWidth,behavior:'smooth'});mark(i)})});
if(window.ResizeObserver){var ro=new ResizeObserver(fit);ps.forEach(function(p){ro.observe(p)})}else addEventListener('resize',fit);
fit();
})();
