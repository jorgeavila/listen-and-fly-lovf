/* portada: video en su lugar, selector (toque o deslizar) y tarjetas con puntos */
(function(){
var v=document.querySelector('.cvv'),cv=document.getElementById('inicio'),pl=document.getElementById('pl'),B=document.body;
if(!v||!cv)return;
var SRC={espacio1:'muros-vivo',estanque:'estanque-vivo'},now='muros-vivo',vis=true,tabs=[].slice.call(cv.querySelectorAll('.tabs button'));
v.muted=true;
function play(){var p=v.play();if(p&&p.then)p.then(function(){pl.hidden=true}).catch(function(){if(v.paused)pl.hidden=false})}
v.addEventListener('playing',function(){pl.hidden=true});
pl.addEventListener('click',play);
/* si el equipo frenó el arranque (ahorro de batería), el primer toque lo arranca */
['touchend','click'].forEach(function(ev){document.addEventListener(ev,function(){if(vis&&v.paused)play()},{passive:true})});
function pick(k){var s=SRC[k];if(!s)return;
 tabs.forEach(function(t){var on=t.dataset.k===k;t.setAttribute('aria-selected',on);document.getElementById(t.dataset.k).hidden=!on});
 if(s!==now){now=s;v.poster='assets/visual/'+s+'.jpg';v.src='assets/'+s+'.mp4';v.load()}play()}
tabs.forEach(function(t){t.addEventListener('click',function(){pick(t.dataset.k)})});
var x=null,y=null;
cv.addEventListener('touchstart',function(e){var p=e.changedTouches[0];x=p.clientX;y=p.clientY},{passive:true});
cv.addEventListener('touchend',function(e){if(x===null)return;var p=e.changedTouches[0],dx=p.clientX-x,dy=p.clientY-y;x=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)pick(dx<0?'estanque':'espacio1')},{passive:true});
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)play();else v.pause()},{threshold:.25}).observe(v);
function mark(){B.classList.toggle('scrolled',cv.getBoundingClientRect().top<-40)}
addEventListener('scroll',mark,{passive:true});mark();
[].forEach.call(document.querySelectorAll('.car'),function(car){
 var cards=[].slice.call(car.children),d=document.createElement('div');d.className='puntos';d.setAttribute('aria-hidden','true');
 cards.forEach(function(){d.appendChild(document.createElement('i'))});car.after(d);
 function upd(){var max=car.scrollWidth-car.clientWidth,i=max>0?Math.round(car.scrollLeft/max*(cards.length-1)):0;
  [].forEach.call(d.children,function(e,n){e.classList.toggle('on',n===i)});d.hidden=max<4}
 car.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});
})();
