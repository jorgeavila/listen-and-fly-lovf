/* Listen and Fly × LOVF — simulador de temporada (MXN). Propuestas, no acuerdos. */
(function(){
var $=function(i){return document.getElementById(i)};
var fm=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0});
var MENU=[['Copa de vino · La Cava',120,25],['Picnic · La Auténtica',480,6],['Pizza',180,15],['Tabla de quesos',280,8],['Olivas',70,10],['Cacahuates',45,15],['Bebidas sin alcohol',50,30]];
function menuCopy(){return [];return MENU.map(function(r){return {n:r[0],p:r[1],c:r[2]}})}
var S={menu:menuCopy(),pp:0,pt:0,ppl:300,ticket:150,func:32,mcomp:0,mprecio:0,com:6,cq:'pub',tr:0,iva:16,ivac:16,otros:[],sacm:0,mun:0,lic:0,pc:0,pat:0,patj:0,pauta:0,cont:0,reinv:0,pqp:'sh'};
function m(v){return (v<0?'−$':'$')+fm.format(Math.abs(Math.round(v)))}
function seg(id,key,arr,fmt){var el=$(id);arr.forEach(function(v){var b=document.createElement('button');b.type='button';b.textContent=fmt(v);b.dataset.v=v;b.onclick=function(){S[key]=v;var i=$('i-'+key);if(i)i.value=v;calc()};el.appendChild(b)})}
seg('c-ticket','ticket',[100,150,200,250],function(v){return '$'+v});
seg('c-func','func',[8,16,24,32],function(v){return v});
function menu(){var el=$('c-menu');if(!el)return;el.innerHTML='';S.menu.forEach(function(r,i){
 var row=document.createElement('div');row.className='mnr';
 row.innerHTML='<input class="mnn" type="text" aria-label="Producto"><span class="fld"><i>$</i><input class="mnp" type="number" min="0" inputmode="numeric" aria-label="Precio"></span><span class="fld"><input class="mnc" type="number" min="0" max="100" step="0.5" inputmode="decimal" aria-label="Porcentaje que compra"><i>%</i></span><span class="mnv num"></span><button type="button" class="mnx" aria-label="Quitar producto">×</button>';
 var n=row.querySelector('.mnn'),p=row.querySelector('.mnp'),c=row.querySelector('.mnc');n.value=r.n;p.value=r.p;c.value=r.c;
 n.addEventListener('input',function(){r.n=n.value});
 [[p,'p'],[c,'c']].forEach(function(q){q[0].addEventListener('input',function(){var v=parseFloat(q[0].value);r[q[1]]=isFinite(v)&&v>=0?v:0;calc()})});
 row.querySelector('.mnx').onclick=function(){S.menu.splice(i,1);menu();calc()};
 el.appendChild(row)})}
var ad=$('mn-add');if(ad)ad.onclick=function(){S.menu.push({n:'',p:0,c:0});menu();calc();var l=$('c-menu').lastChild;if(l)l.querySelector('.mnn').focus()};
function otrosR(){var el=$('c-otros');if(!el)return;el.innerHTML='';S.otros.forEach(function(r,i){
 var row=document.createElement('div');row.className='otr';
 row.innerHTML='<input class="mnn" type="text" placeholder="nombre del cargo" aria-label="Nombre del cargo"><span class="fld"><i>$</i><input class="mnp" type="number" min="0" inputmode="numeric" aria-label="Monto por temporada"></span><button type="button" class="mnx" aria-label="Quitar cargo">×</button>';
 var n=row.querySelector('.mnn'),p=row.querySelector('.mnp');n.value=r.n;p.value=r.v;
 n.addEventListener('input',function(){r.n=n.value});
 p.addEventListener('input',function(){var v=parseFloat(p.value);r.v=isFinite(v)&&v>=0?v:0;calc()});
 row.querySelector('.mnx').onclick=function(){S.otros.splice(i,1);otrosR();calc()};
 el.appendChild(row)})}
var oa=$('ot-add');if(oa)oa.onclick=function(){S.otros.push({n:'',v:0});otrosR();calc();var l=$('c-otros').lastChild;if(l)l.querySelector('.mnn').focus()};
var ci=$("c-iva");if(ci)[[0,"sin IVA"],[8,"8%"],[16,"16%"]].forEach(function(o){var b=document.createElement("button");b.type="button";b.textContent=o[1];b.dataset.v=o[0];b.onclick=function(){S.iva=S.ivac=o[0];["iva","ivac"].forEach(function(k){var i=$("i-"+k);if(i)i.value=o[0]});calc()};ci.appendChild(b)});
function calc(){
 [['c-ticket','ticket'],['c-func','func']].forEach(function(p){[].forEach.call($(p[0]).children,function(b){b.setAttribute('aria-pressed',+b.dataset.v===S[p[1]])})});
 $('o-ppl').textContent=S.ppl;
 if(ci){[].forEach.call(ci.children,function(b){b.setAttribute('aria-pressed',+b.dataset.v===S.iva&&S.iva===S.ivac)});$('o-iva').textContent=S.iva===S.ivac?(S.iva?S.iva+'% incluido':'sin IVA'):'boleto '+S.iva+'% · merch '+S.ivac+'%'}
 var asisG=S.ppl*S.func, asisP=S.pp*S.func, asis=asisG+asisP, brutaP=asisP*S.pt, bruta=asisG*S.ticket+brutaP;
 var otros=S.otros.reduce(function(a,r){return a+r.v},0), ivaT=bruta*S.iva/(100+S.iva);
 var comD=S.cq==='ded'?S.com:0, ded=ivaT+bruta*(comD+S.sacm+S.mun)/100+S.lic+S.pc+S.tr+otros, neta=Math.max(0,bruta-ded);
 var pjb=S.patj*.7+S.pat*.3, plf=S.pat*.7+S.patj*.3, ptot=S.pat+S.patj;
 var rp=$('r-pat'); if(rp) rp.textContent=ptot?'Total '+m(ptot)+' → Jardín '+m(pjb)+' · Listen and Fly '+m(plf)+'. Quien vende se lleva 70%, el otro 30%.':'Quien vende se lleva 70%, el otro 30%.';
 var gasto=S.menu.reduce(function(a,r){return a+r.p*r.c/100},0);
 [].forEach.call(document.querySelectorAll('#c-menu .mnr'),function(row,i){var r=S.menu[i];if(r)row.querySelector('.mnv').textContent=m((S.ppl+S.pp)*r.p*r.c/100)});
 var og=$('o-gasto');if(og)og.textContent=m(gasto)+' por persona';
 var consB=asis*gasto, merchB=asis*S.mcomp/100*S.mprecio, kc=100/(100+S.ivac), cons=consB*kc, merch=merchB*kc;
 var reinv=neta*S.reinv/100, mk=S.pauta+S.cont+reinv, pjbP=mk*.5, plfP=mk*.5;
 var jb=neta*.5+cons*.7+merch*.3+pjb-pjbP, lf=neta*.5+cons*.3+merch*.7+plf-plfP;
 var cpb=$('r-cpb'); if(cpb) cpb.textContent=mk?'Total '+m(mk)+(reinv?' (incluye '+m(reinv)+' reinvertidos)':'')+' · '+m(mk*.5)+' cada socio · se recupera con '+fm.format(Math.ceil(mk/Math.max(S.ticket,1)))+' boletos ('+(asis?(mk/S.ticket/asis*100).toFixed(1):'0')+'% de la venta)':'Se ajusta según resultados.';
 $('r-bruta').textContent=m(bruta);
 $('r-ctx').textContent=fm.format(asis)+' personas'+(asisP?' (premium '+fm.format(asisP)+' · '+m(brutaP)+')':'')+' · '+S.func+' funciones · $'+S.ticket+(S.cq==='pub'&&S.com?' (público paga '+m(S.ticket*(1+S.com/100))+')':'')+(ded?' · deducciones '+m(ded):'');
 $('r-jb').textContent=m(jb); $('r-lf').textContent=m(lf);
 $('r-jbd').textContent='taquilla '+m(neta*.5)+' · merch '+m(merch*.3)+(ptot?' · patrocinio '+m(pjb):'')+(pjbP?' · promoción −'+m(pjbP):'');
 $('r-lfd').textContent='taquilla '+m(neta*.5)+' · merch '+m(merch*.7)+(ptot?' · patrocinio '+m(plf):'')+(plfP?' · promoción −'+m(plfP):'');
 $('r-res').textContent='Ventas de merch '+m(merchB)+(S.ivac&&merchB?' (sin IVA '+m(merch)+')':'')+(ptot?' · patrocinio '+m(ptot):'')+(ded?' · deducciones '+m(ded)+' (taquilla neta '+m(neta)+')':'')+'. Ingresos brutos de cada socio, antes de sus propios costos.';
 window.__fe={brutaP:brutaP,asisP:asisP,ivaT:ivaT,consB:consB,otros:otros,ded:ded,reinv:reinv,asis:asis,bruta:bruta,neta:neta,cons:cons,gasto:gasto,merch:merch,jb:jb,lf:lf,cpb:mk/asis,mk:mk};
}
var r=$('i-ppl');r.value=S.ppl;r.addEventListener('input',function(){S.ppl=+r.value;calc()});
['pp','pt','ticket','func','mcomp','mprecio','com','iva','ivac','sacm','mun','lic','pc','tr','pat','patj','pauta','cont','reinv'].forEach(function(k){var el=$('i-'+k);if(!el)return;el.value=S[k];el.addEventListener('input',function(){var v=parseFloat(el.value);S[k]=isFinite(v)&&v>=0?v:0;calc()})});
var pp=$('i-pqp');if(pp){pp.value=S.pqp;pp.addEventListener('change',function(){S.pqp=pp.value;calc()})}
var cq=$('i-cq');if(cq){cq.value=S.cq;cq.addEventListener('change',function(){S.cq=cq.value;calc()})}
window.__feSet=function(o){for(var k in o){if(k==='menu'){if(o.menu==='default'){S.menu=menuCopy();menu()}continue}if(k==='otros'){if(o.otros==='default'){S.otros=[];otrosR()}continue}S[k]=o[k];var el=$('i-'+k);if(el)el.value=o[k]}calc();return window.__fe};
menu();otrosR();calc();
})();
