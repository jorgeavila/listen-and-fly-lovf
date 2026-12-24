/* portada: un solo video con selector (toque o deslizar); capítulos a la vista, sin abrir ni cerrar */
(function(){
var chs=[].slice.call(document.querySelectorAll('.ch')),v=document.querySelector('.cvv'),st=document.querySelector('.stage0'),
 side=document.querySelector('.side'),num=document.querySelector('.num0'),B=document.body,cur=-1;
if(!chs.length)return;
var SRC={espacio1:'muros-vivo',estanque:'estanque-vivo'},now='muros-vivo',cv=chs[0],tabs=[].slice.call(cv.querySelectorAll('.tabs button'));
function play(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
function pick(k){var s=SRC[k];if(!s)return;
 tabs.forEach(function(t){var on=t.dataset.k===k;t.setAttribute('aria-selected',on);document.getElementById(t.dataset.k).hidden=!on});
 if(s!==now){now=s;v.poster='assets/visual/'+s+'.jpg';v.src='assets/'+s+'.mp4';if(cur<1)play()}}
tabs.forEach(function(t){t.addEventListener('click',function(){pick(t.dataset.k)})});
var x=null,y=null;
function down(e){var p=e.changedTouches[0];x=p.clientX;y=p.clientY}
function up(e){if(x===null)return;var p=e.changedTouches[0],dx=p.clientX-x,dy=p.clientY-y;x=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)pick(dx<0?'estanque':'espacio1')}
[cv,st].forEach(function(el){el.addEventListener('touchstart',down,{passive:true});el.addEventListener('touchend',up,{passive:true})});
/* el video se mueve con la portada */
function mark(){var h=innerHeight,b=0;chs.forEach(function(c,i){if(c.getBoundingClientRect().top<=h*.4)b=i});
 var y0=cv.getBoundingClientRect().top;st.style.translate='0 '+Math.min(0,y0)+'px';
 var f=document.getElementById('final');B.classList.toggle('end',!!f&&f.getBoundingClientRect().top<h*.5);
 if(b!==cur){cur=b;var c=chs[b];side.textContent=c.dataset.t;num.textContent='·'+c.dataset.n+'·';
  B.classList.toggle('show-v',b===0);if(b===0)play();else v.pause()}
 B.classList.toggle('scrolled',y0<-40)}
addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});addEventListener('resize',mark);mark();
})();
