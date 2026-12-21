(function(){
function $(i){return document.getElementById(i)}
/* video v20: autoplay silencioso, inline, loop; controles manuales si el navegador bloquea */
var v=$('film'),ply=$('ply');if(v){var userPaused=false;
function ui(){ply.setAttribute('aria-pressed',!v.paused);ply.setAttribute('aria-label',v.paused?'Reproducir':'Pausar')}
function tryPlay(){var p=v.play();if(p&&p.catch)p.catch(function(){ui()})}
v.muted=true;v.defaultMuted=true;v.loop=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
/* iOS y visores en iframe: cargar el MP4 como blob (no depende de rangos ni de data: URIs) */
var srcEl=v.querySelector('source'),src=srcEl?srcEl.getAttribute('src'):v.getAttribute('src');
if(src&&window.fetch&&window.URL&&URL.createObjectURL){fetch(src).then(function(r){return r.blob()}).then(function(b){var u=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));if(srcEl)srcEl.remove();v.src=u;v.load();tryPlay()}).catch(function(){tryPlay()})}
tryPlay();
v.addEventListener('click',function(){if(v.paused){userPaused=false;tryPlay()}else{userPaused=true;v.pause()}ui()});
['play','pause','volumechange'].forEach(function(e){v.addEventListener(e,ui)});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&!userPaused)tryPlay()});
['pointerdown','touchstart','keydown'].forEach(function(ev){addEventListener(ev,function(){if(v.paused&&!userPaused)tryPlay()},{passive:true,once:true})});
ply.onclick=function(){if(v.paused){userPaused=false;tryPlay()}else{userPaused=true;v.pause()}ui()};
ui();}
/* header + índice */
var hd=$('hd'),links=[].slice.call(document.querySelectorAll('.idx a')),ids=links.map(function(a){return a.getAttribute('href').slice(1)});
new IntersectionObserver(function(es){hd.classList.toggle('on',es[0].intersectionRatio<.5)},{threshold:[0,.5,1]}).observe($('inicio'));
var vis={};
var io2=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.intersectionRatio});var b=-1,bv=0;ids.forEach(function(id,i){if((vis[id]||0)>bv){bv=vis[id];b=i}});links.forEach(function(a,i){a.classList.toggle('on',i===b)})},{threshold:[0,.1,.25,.5,.75]});
ids.forEach(function(id){var el=$(id);if(el)io2.observe(el)});
/* presentación interactiva */
var tr=$('dkt');if(tr){var sl=[].slice.call(tr.children),dd=$('dkd');
sl.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=('0'+(i+1)).slice(-2);b.setAttribute('aria-label','Ir a '+(i+1));b.onclick=function(){go(i)};dd.appendChild(b)});
function cur(){return Math.round(tr.scrollLeft/tr.clientWidth)}
function go(i){i=Math.max(0,Math.min(sl.length-1,i));tr.scrollTo({left:i*tr.clientWidth,behavior:'smooth'})}
function mark(){var c=cur();[].forEach.call(dd.children,function(b,i){b.setAttribute('aria-current',i===c)})}
tr.addEventListener('scroll',function(){clearTimeout(tr._t);tr._t=setTimeout(mark,60)});
$('dkp').onclick=function(){go(cur()-1)};$('dkn').onclick=function(){go(cur()+1)};
tr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
mark();}
/* aparición */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.08});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
})();

/* loop: MP4 silencioso en línea; data: -> blob para iOS; si no arranca, respaldo animado */
(function(){var v=document.getElementById('lv');if(!v)return;
v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');
var s=v.querySelector('source'),src=s&&s.getAttribute('src');
function go(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
if(src&&src.indexOf('data:')===0&&window.fetch){fetch(src).then(function(r){return r.blob()}).then(function(b){s.remove();v.src=URL.createObjectURL(b);v.load();go()}).catch(go)}else go();
['pointerdown','touchstart','scroll'].forEach(function(e){addEventListener(e,function(){if(v.paused)go()},{passive:true,once:true})});
var fb=v.getAttribute('data-fb');
setTimeout(function(){if(v.currentTime>0||!v.paused&&v.readyState>2)return;
 if(fb){var i=new Image();i.className='loop';i.alt=v.getAttribute('aria-label')||'';i.src=fb;v.replaceWith(i)}},4000);
})();

/* cursor vivo: solo con mouse; si algo falla, queda el cursor normal de estrella */
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var d=document.createElement('div');d.className='cur';d.innerHTML='<i></i>';document.body.appendChild(d);
document.documentElement.classList.add('cur-on');
var x=-99,y=-99,q=false;function draw(){q=false;d.style.transform='translate3d('+x+'px,'+y+'px,0)'}
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;d.classList.add('on');
 var t=e.target.closest&&e.target.closest('a,button,summary,select,label,.chip,[role="button"],.stage');d.classList.toggle('big',!!t);
 var inp=e.target.closest&&e.target.closest('input[type="number"],input[type="text"]');d.style.visibility=inp?'hidden':'';
 if(!q){q=true;requestAnimationFrame(draw)}},{passive:true});
document.addEventListener('mouseleave',function(){d.classList.remove('on')});
})();

/* LOVF · menú de cruz, como la web de LOVF: late hasta el primer clic */
(function(){var hd=document.getElementById('hd'),tg=document.getElementById('tg'),mn=document.getElementById('mn');if(!tg||!mn)return;
var k='lovf-menu';try{if(!localStorage.getItem(k))tg.classList.add('hint')}catch(e){tg.classList.add('hint')}
function set(o){hd.classList.toggle('open',o);tg.setAttribute('aria-expanded',o);tg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')}
tg.addEventListener('click',function(){set(!hd.classList.contains('open'));if(tg.classList.contains('hint')){tg.classList.remove('hint');try{localStorage.setItem(k,'1')}catch(e){}}});
mn.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();

/* LOVF · desierto en capas: se mueve con el scroll y el mouse */
(function(){var z=document.getElementById('cierre');if(!z)return;var cs=[].slice.call(z.querySelectorAll('.cp')),mx=0,tx=0,on=false,raf=0;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
new IntersectionObserver(function(es){on=es[0].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(f)}).observe(z);
z.addEventListener('mousemove',function(e){var r=z.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5});
function f(){raf=0;if(!on)return;var r=z.getBoundingClientRect(),p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));tx+=(mx-tx)*.06;
cs.forEach(function(c){var d=+c.dataset.d;c.style.transform='translate3d('+(-tx*d*6)+'%,'+(p*d*9)+'%,0) scale('+(1+d*.06)+')'});raf=requestAnimationFrame(f)}
})();

/* sonido del video de portada: los navegadores no permiten autoplay con audio,
   así que se activa con el botón o con el primer clic/tecla en la página */
(function(){
  var v=document.querySelector('.cvv'),b=document.getElementById('snd');
  if(!v||!b)return;
  var t=b.querySelector('.sndt'),touched=false;
  function sync(){
    var on=!v.muted;
    b.setAttribute('aria-pressed',on?'true':'false');
    b.setAttribute('aria-label',on?'Silenciar':'Activar sonido');
    t.textContent=on?'silenciar':'activar sonido';
  }
  function setSound(on){
    v.muted=!on;
    if(on){v.volume=1;var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;sync();});}
    sync();
  }
  b.addEventListener('click',function(e){e.stopPropagation();touched=true;setSound(v.muted);});
  function first(e){
    if(touched)return;touched=true;
    if(e.target.closest&&e.target.closest('#snd'))return;
    setSound(true);
  }
  document.addEventListener('pointerdown',first,{once:true,capture:true});
  document.addEventListener('keydown',first,{once:true,capture:true});
  sync();
})();

/* loop sin fade: el archivo trae fade in (0–0.9 s) y fade out (14.2–15 s);
   se reproduce solo el tramo limpio y se salta al inicio antes del fade */
(function(){
  var v=document.querySelector('.cvv');if(!v)return;
  var A=0.9,B=14.2;
  function start(){if(v.currentTime<A)v.currentTime=A;}
  if(v.readyState>=1)start();else v.addEventListener('loadedmetadata',start,{once:true});
  v.addEventListener('ended',function(){v.currentTime=A;v.play();});
  (function tick(){
    if(!v.paused&&v.currentTime>=B)v.currentTime=A;
    requestAnimationFrame(tick);
  })();
})();
