/* UX desktop: progreso, índice lateral, escenarios del simulador, barra de reparto y resumen */
(function(){
var $=function(i){return document.getElementById(i)};
var fm=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0});
var money=function(v){return '$'+fm.format(Math.round(v))};

/* ---- barra de progreso ---- */
var pg=document.createElement('div');pg.className='prog';pg.setAttribute('aria-hidden','true');document.body.appendChild(pg);
var tick=false;
function prog(){tick=false;var d=document.documentElement,max=d.scrollHeight-innerHeight;pg.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')'}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});prog();

/* ---- índice lateral (01–07) ---- */
var secs=[].slice.call(document.querySelectorAll('main section[id]')).filter(function(s){return s.querySelector('.sn')});
var nav=document.createElement('nav');nav.className='sidx';nav.setAttribute('aria-label','Índice de secciones');
var ol=document.createElement('ol');ol.style.cssText='list-style:none;margin:0;padding:0;display:contents';
var items=secs.map(function(s){
 var sn=s.querySelector('.sn'),num=(sn.querySelector('b')||{}).textContent||'',name=sn.textContent.replace(num,'').trim();
 var li=document.createElement('li'),a=document.createElement('a');a.href='#'+s.id;
 a.innerHTML='<i></i><span>'+num.replace(/[—\s]/g,'')+'</span><em>'+name+'</em>';
 a.setAttribute('aria-label',num.replace(/[—\s]/g,'')+' '+name);
 li.appendChild(a);ol.appendChild(li);return a});
nav.appendChild(ol);document.body.appendChild(nav);
var cur=-1;
function mark(){var mid=innerHeight*.4,b=-1;secs.forEach(function(s,i){var r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)b=i});
 var fin=document.getElementById('final');nav.classList.toggle('off',!!fin&&fin.getBoundingClientRect().top<innerHeight*.75);
 if(b!==cur){cur=b;items.forEach(function(a,i){a.classList.toggle('on',i===b);if(i===b)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}}
addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});mark();

/* ---- simulador: escenarios, restablecer, reparto ---- */
var BASE={menu:'default',pp:0,pt:0,ppl:150,ticket:150,func:32,mcomp:0,mprecio:0,com:6,cq:'pub',tr:0,iva:16,ivac:16,otros:'default',sacm:0,mun:0,lic:0,pc:0,pat:0,patj:0,pauta:0,cont:0,reinv:0,pqp:'sh'};
var SCN={con:{ppl:100,ticket:150,func:32},base:{},opt:{ppl:150,ticket:200,func:32}};
var scn=document.querySelector('.scn');
function extend(a,b){var o={};for(var k in a)o[k]=a[k];for(k in b)o[k]=b[k];return o}
function pressed(id){if(!scn)return;[].forEach.call(scn.querySelectorAll('[data-scn]'),function(b){if(b.dataset.scn!=='reset')b.setAttribute('aria-pressed',b.dataset.scn===id)})}
function split(lines){return lines.split(' · ').map(function(t){return '<span>'+t+'</span>'}).join('')}
function paint(){
 var fe=window.__fe;if(!fe)return;
 var tot=fe.lf+fe.jb,plf=tot>0?fe.lf/tot*100:50,pjb=100-plf;
 var a=document.querySelector('.sp-lf'),b=document.querySelector('.sp-jb');
 if(a){a.style.width=plf+'%';b.style.width=pjb+'%'}
 if($('sp-lf')){$('sp-lf').textContent='listen and fly '+plf.toFixed(0)+'%';$('sp-jb').textContent='jardín '+pjb.toFixed(0)+'%'}
 ['r-lfd','r-jbd'].forEach(function(id){var el=$(id);if(el&&el.textContent&&!el.querySelector('span'))el.innerHTML=split(el.textContent)});
 if($('s-bruta'))$('s-bruta').textContent=money(fe.bruta);
 var t=$('i-ticket');if(t&&$('s-ticket'))$('s-ticket').textContent='$'+fm.format(+t.value||0);
 if($('s-ctx')){var p=$('i-ppl');$('s-ctx').textContent=(p?p.value:'')+' personas por función'}
}
function apply(o){if(window.__feSet){window.__feSet(o);var cq=$('i-cq');if(cq)cq.value=o.cq;var pp=$('i-pqp');if(pp)pp.value=o.pqp}paint()}
if(scn)scn.addEventListener('click',function(e){var b=e.target.closest('[data-scn]');if(!b)return;var id=b.dataset.scn;
 apply(extend(BASE,id==='reset'?{}:SCN[id]));pressed(id==='reset'?'base':id)});
var fe=document.querySelector('.fe');
if(fe){['input','change','click'].forEach(function(ev){fe.addEventListener(ev,function(e){if(!e.target.closest('.scn')&&(ev!=='click'||e.target.closest('.seg button')))pressed('');setTimeout(paint,0)})})}
paint();

/* ---- respaldo de aparición: nada queda invisible ---- */
setTimeout(function(){document.querySelectorAll('.rv:not(.in)').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')})},2500);
})();
