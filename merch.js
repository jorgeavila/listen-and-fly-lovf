function $(i){return document.getElementById(i)}
/* merch: tela, luz y 3D */
(function(){
function rg(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var LAF=new Image(),MK=new Image(),ST=new Image(),DS=new Image(),SK=new Image(),GR=new Image(),n=0;SK.onload=GR.onload=function(){go()};SK.src='assets/lovf/0_cielo.png';GR.src='assets/lovf/grano.png';
function go(){if(++n<5)return;var f=document.fonts&&document.fonts.load?document.fonts.load('9px "IBM Plex Mono"'):Promise.resolve();f.then(draw,draw)}function draw(){render()}
LAF.onload=go;MK.onload=go;ST.onload=go;ST.src='assets/star.png';LAF.src='assets/logo-listen-and-fly.png';MK.src='assets/logo-lovf.png';
function tint(img,col,w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(img,0,0,w,h);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,w,h);return c}
function ctxOf(id){var x=$(id).getContext('2d');x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,820,660);return x}
function weave(x,W,H,R,a){x.globalAlpha=a||.1;x.fillStyle='#000';for(var i=0;i<H;i+=3)x.fillRect(0,i,W,.7);for(i=0;i<W;i+=3)x.fillRect(i,0,.7,H);x.globalAlpha=1;
 for(i=0;i<5200;i++){x.fillStyle=R()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.06)';x.fillRect(R()*W,R()*H,1.6,1.1)}}
function shade(x,W,H,k,hiK,f,m){f=f||1;var gw=190,gh=150,h1=function(px,py){px*=f;py*=f;return .9*Math.sin(px*.011+1.2+.004*py)+.6*Math.sin(py*.016-px*.004+2.1)+.5*Math.sin((px+py)*.0068+.7)+.3*Math.sin(px*.03+py*.012+4)+.22*Math.sin(py*.045-px*.02+1.3)},h2=function(px,py){return .8*Math.sin((px*.9+py*.45)*.017+.6*Math.sin(py*.008)+1)+.5*Math.sin((px*.3-py*.95)*.02+2.2+.5*Math.sin(px*.01))+.22*Math.sin((px+py)*.038+.4)},hs=m?h2:h1;
 var sh=document.createElement('canvas');sh.width=gw;sh.height=gh;var sc=sh.getContext('2d'),im=sc.createImageData(gw,gh),hl=document.createElement('canvas');hl.width=gw;hl.height=gh;var hc=hl.getContext('2d'),ih=hc.createImageData(gw,gh);
 var L=[-.5,-.62,.6],ln=Math.hypot(L[0],L[1],L[2]);L=[L[0]/ln,L[1]/ln,L[2]/ln];
 for(var j=0;j<gh;j++)for(var i=0;i<gw;i++){var px=i*W/gw,py=j*H/gh,dx=(hs(px+3,py)-hs(px-3,py))*k,dy=(hs(px,py+3)-hs(px,py-3))*k,nl=Math.hypot(dx,dy,1),d=(-dx*L[0]-dy*L[1]+L[2])/nl,o=(j*gw+i)*4,s=d-.6;
  im.data[o+3]=s<0?Math.min(165,-s*300):0;ih.data[o]=ih.data[o+1]=ih.data[o+2]=255;ih.data[o+3]=s>0?Math.min(105*hiK,s*230*hiK):0}
 sc.putImageData(im,0,0);hc.putImageData(ih,0,0);x.imageSmoothingEnabled=true;x.drawImage(sh,0,0,W,H);x.drawImage(hl,0,0,W,H)}
function fringe(x,R,col){x.strokeStyle=col;x.lineWidth=.9;x.lineCap='round';var M=30,W=760,H=600;
 function th(px,py,dx,dy){var L=7+R()*8,j=(R()-.5)*.35,ca=Math.cos(j),sa=Math.sin(j),ex=px+(dx*ca-dy*sa)*L,ey=py+(dx*sa+dy*ca)*L;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo((px+ex)/2+(R()-.5)*3,(py+ey)/2+(R()-.5)*3,ex,ey);x.stroke()}
 for(var i=0;i<=W;i+=2.1){th(M+i,M+1,0,-1);th(M+i,M+H-1,0,1)}for(i=0;i<=H;i+=2.1){th(M+1,M+i,-1,0);th(M+W-1,M+i,1,0)}}
function mono(x,txt,px,py,size,col,lh){x.font=size+'px "IBM Plex Mono",ui-monospace,Menlo,monospace';x.fillStyle=col;txt.split('\n').forEach(function(l,i){x.fillText(l,px,py+i*(lh||size*1.25))})}
/* paletas oficiales de LOVF (web/src/app/globals.css) */
var PAL={menta:{sky:1,light:'#80bab5',dark:'#15566a',in:'#85f7ff',out:'#47a1f2',haze:'#bfffff',acc:'#b8f0b5',lil:'#dad2ff'},
 lila:{light:'#a39bcf',dark:'#4b4762',in:'#ffd3cf',out:'#fc9e9d',haze:'#ffe0ea',acc:'#f3e6a0',lil:'#f0ebff'},
 coral:{light:'#d98784',dark:'#57393a',in:'#fff3b0',out:'#ffab6b',haze:'#ffe9c0',acc:'#f3e6a0',lil:'#ffe6e2'},
 azul:{light:'#6f8fd8',dark:'#12163f',in:'#e6dcff',out:'#8f86ff',haze:'#d5dcff',acc:'#b8f0b5',lil:'#dbe5ff'},
 aurora:{light:'#3fb8a8',dark:'#1a1240',in:'#9effe0',out:'#b388ff',haze:'#d8fff4',acc:'#b8f0b5',lil:'#e6dcff'},
 atardecer:{light:'#e07a5f',dark:'#3d1a3a',in:'#ffd6a5',out:'#ff6b9a',haze:'#ffe3c9',acc:'#ffd6a5',lil:'#ffe0f0'},
 neon:{light:'#c13bd1',dark:'#0b1033',in:'#7df9ff',out:'#ff4fd8',haze:'#ffd1f5',acc:'#7df9ff',lil:'#ffffff'},
 oliva:{light:'#6f7b70',dark:'#1b2214',in:'#d6ffb8',out:'#3fe04a',haze:'#c9ffc4',acc:'#b8f0b5',lil:'#d6ecea'}};
function hx(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
function mix(a,b,t){var A=hx(a),B=hx(b);return 'rgb('+A.map(function(v,i){return Math.round(v*t+B[i]*(1-t))}).join(',')+')'}
function rgba(c,al){return 'rgba('+hx(c).join(',')+','+al+')'}
function sky(x,W,H,p){if(p.sky){var iw=SK.width,ih=SK.height,s=Math.max(W/iw,H/ih);x.drawImage(SK,(W-iw*s)/2,(H-ih*s)/2,iw*s,ih*s);return}
 var g=x.createLinearGradient(0,0,W,0);[[.12,1],[.25,.94],[.375,.79],[.5,.59],[.625,.38],[.75,.19],[.875,.07],[1,0]].forEach(function(st){g.addColorStop(st[0],mix(p.light,p.dark,st[1]))});
 x.fillStyle=g;x.fillRect(0,0,W,H)}
function grain(x,W,H,al){x.save();x.globalAlpha=al;x.fillStyle=x.createPattern(GR,'repeat');x.fillRect(0,0,W,H);x.restore()}
/* la curva de la montaña azul (misma que el cierre de la página) */
function curve(x,W,H,top,dy){var sx=W/1600,sy=function(y){return H*top+(y-290)/310*H*(1-top)+(dy||0)};
 x.beginPath();x.moveTo(-40*sx,sy(590));x.bezierCurveTo(140*sx,sy(560),220*sx,sy(470),330*sx,sy(400));x.bezierCurveTo(420*sx,sy(345),560*sx,sy(340),760*sx,sy(330));
 x.bezierCurveTo(980*sx,sy(318),1160*sx,sy(290),1340*sx,sy(300));x.bezierCurveTo(1460*sx,sy(306),1560*sx,sy(330),1660*sx,sy(345))}
function glowLine(x,W,H,p,top,fill){
 if(fill){curve(x,W,H,top);x.lineTo(W+40,H+40);x.lineTo(-40,H+40);x.closePath();var f=x.createLinearGradient(0,H*top,0,H);f.addColorStop(0,fill[0]);f.addColorStop(1,fill[1]);x.fillStyle=f;x.fill()}
 x.save();x.filter='blur(16px)';x.strokeStyle=rgba(p.haze,.85);x.lineWidth=22;curve(x,W,H,top);x.stroke();x.restore();
 x.save();x.filter='blur(3px)';x.strokeStyle=p.in;x.lineWidth=6;curve(x,W,H,top);x.stroke();x.restore();
 var lg=x.createLinearGradient(0,H*top,0,H);lg.addColorStop(0,p.in);lg.addColorStop(1,p.out);x.strokeStyle=lg;x.lineWidth=2.4;curve(x,W,H,top);x.stroke()}
function star(x,c,px,py,s){x.drawImage(tint(ST,c,120,120),px-s/2,py-s/2,s,s)}
function cross(x,c,px,py,r){x.strokeStyle=c;x.lineWidth=1.6;x.beginPath();x.moveTo(px-r,py);x.lineTo(px+r,py);x.moveTo(px,py-r);x.lineTo(px,py+r);x.stroke()}
function gradTint(img,w,h,cols){var c=tint(img,'#fff',w,h),x=c.getContext('2d'),g=x.createLinearGradient(0,0,w,0);cols.forEach(function(k,i){g.addColorStop(i/(cols.length-1),k)});x.globalCompositeOperation='source-in';x.fillStyle=g;x.fillRect(0,0,w,h);return c}
/* diseño 1 · LOVF oficial: cielo, línea de luz, 001/002/003 */
function dLOVF(x,p,R,W,H){sky(x,W,H,p);grain(x,W,H,.55);
 glowLine(x,W,H,p,.5,[rgba(p.dark,.0),rgba(p.dark,.45)]);
 weave(x,W,H,R,.07);
 mono(x,'001 —\nLOVE OVER FEAR',40,62,13,p.ink,16);mono(x,'002 —\nLIVING SYSTEMS',300,48,13,p.ink,16);mono(x,'003 —\nGLOBAL NETWORK',540,36,13,p.ink,16);
 mono(x,'CDMX / BERLIN / VANCOUVER /\nSEÚL / NYC',540,82,9,rgba(p.ink,.8),12);
 x.drawImage(tint(MK,p.ink,720,120),W-400,H-170,360,60);
 mono(x,'LOVE OVER FEAR\nLIVING SYSTEMS.',W-400,H-82,13,p.ink,16);
 cross(x,p.acc,130,H*.36,8);cross(x,p.acc,W-150,H*.62,8);
 star(x,p.acc,210,H*.62,46);star(x,p.acc,W-90,H*.44,40);
 x.globalAlpha=.9;x.drawImage(tint(LAF,p.ink,380,88),40,H*.42,150,35);x.globalAlpha=1}
/* diseño 2 · Listen and Fly: la página, fondo negro con degradados y montaña */
function monoC(x,txt,cx,py,size,col){x.font=size+'px "IBM Plex Mono",ui-monospace,Menlo,monospace';x.fillStyle=col;x.fillText(txt,cx-x.measureText(txt).width/2,py)}
function dLF(x,p,R,W,H){x.fillStyle=p.bg;x.fillRect(0,0,W,H);
 var lg=x.createLinearGradient(0,0,W,H);lg.addColorStop(0,rgba(p.dark,.95));lg.addColorStop(.55,rgba(p.dark,.35));lg.addColorStop(1,rgba(p.bg,1));x.fillStyle=lg;x.fillRect(0,0,W,H);
 [[W*.12,H*.15,W*.6,p.in,.38],[W*.92,H*.3,W*.55,p.out,.5],[W*.3,H*.95,W*.65,p.light,.55],[W*.5,H*.42,W*.42,p.haze,.16]].forEach(function(g){var r=x.createRadialGradient(g[0],g[1],0,g[0],g[1],g[2]);r.addColorStop(0,rgba(g[3],g[4]));r.addColorStop(1,rgba(g[3],0));x.fillStyle=r;x.fillRect(0,0,W,H)});
 grain(x,W,H,.35);
 glowLine(x,W,H,p,.66,[rgba(p.out,.35),rgba(p.dark,.9)]);
 weave(x,W,H,R,.1);
 monoC(x,'PRIMERA TEMPORADA · 2027',W/2,52,11,rgba(p.ink,.85));
 var lw=600,lh=lw*162/700;x.save();x.shadowColor=rgba(p.haze,.55);x.shadowBlur=28;x.drawImage(gradTint(LAF,700,162,[p.in,'#ffffff',p.out]),W/2-lw/2,H*.27,lw,lh);x.restore();
 monoC(x,'UN ÁLBUM COMPLETO, DE PRINCIPIO A FIN',W/2,H*.27+lh+34,11,rgba(p.ink,.9));
 star(x,p.acc,W/2-lw/2-6,H*.27+8,26);star(x,p.acc,W/2+lw/2+4,H*.27+lh-6,22);
 mono(x,'JARDÍN BOTÁNICO CULIACÁN',40,H-46,10,rgba(p.ink,.8));
 x.globalAlpha=.85;x.drawImage(tint(MK,p.ink,720,120),W-190,H-66,150,25);x.globalAlpha=1;
 cross(x,p.acc,W-56,52,8);cross(x,p.acc,56,52-4,8)}
var D='lf',P='aurora',cur='mA',NOM={lovf:'LOVF',lf:'Listen and Fly'},C,frAuto=true;
var ROLES=[['light','cielo claro'],['dark','cielo oscuro'],['bg','fondo (listen and fly)'],['in','línea · arriba'],['out','línea · abajo'],['haze','brillo'],['acc','estrellas y cruces'],['lil','logo · degradado'],['ink','texto y logos'],['fr','fleco']];
function autoFr(){return D==='lovf'?C.haze:mix(C.light,C.bg,.6)}
function load(name){var q=PAL[name];C={sky:q.sky||0,ink:'#f4f4f2',bg:'#0a0a0a'};for(var k in q)C[k]=q[k];frAuto=true;C.fr=autoFr()}
function twill(x,W,H,R){x.save();x.globalAlpha=.05;x.strokeStyle='#000';x.lineWidth=.6;for(var i=-H;i<W;i+=2.2){x.beginPath();x.moveTo(i,0);x.lineTo(i+H*.5,H);x.stroke()}x.restore();
 var v=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=v;x.fillRect(0,0,W,H)}
function render(same){var nx=same?cur:(cur==='mA'?'mB':'mA'),x=ctxOf(nx),Rn=rg(D==='lovf'?5:21),W=760,H=600,p=C;
 if(frAuto)C.fr=autoFr();
 fringe(x,Rn,C.fr);
 x.save();x.beginPath();x.rect(30,30,W,H);x.clip();x.translate(30,30);
 (D==='lovf'?dLOVF:dLF)(x,p,Rn,W,H);
 twill(x,W,H,Rn);
 shade(x,W,H,.55,.3,1,D==='lf'?1:0);x.restore();
 if(!same){$(nx).style.opacity=1;$(cur).style.opacity=0;cur=nx}
 [].forEach.call(document.querySelectorAll('[data-md]'),function(b){b.setAttribute('aria-pressed',b.dataset.md===D)});
 [].forEach.call(document.querySelectorAll('[data-mp]'),function(b){b.setAttribute('aria-pressed',b.dataset.mp===P)});
 var MK={fondo:'light',luz:'out',detalle:'acc'};[].forEach.call(document.querySelectorAll('[data-mk]'),function(i){if(document.activeElement!==i)i.value=hexOf(C[MK[i.dataset.mk]])});
 $('mnote').textContent=NOM[D]+' · '+(P==='custom'?'colores propios':'paleta '+P)}
load('aurora');
[].forEach.call(document.querySelectorAll('[data-mp]'),function(b){var q=PAL[b.dataset.mp];b.style.background='linear-gradient(90deg,'+q.light+','+q.dark+')';b.style.boxShadow='inset 0 -3px 0 '+q.out});
document.addEventListener('click',function(e){var b=e.target.closest('[data-md],[data-mp],#m-rand');if(!b)return;
 if(b.id==='m-rand'){var h=Math.random()*360,hs=function(H,S,L){H=(H%360+360)%360;S/=100;L/=100;var k=function(n){return (n+H/30)%12},a=S*Math.min(L,1-L),f=function(n){return Math.round(255*(L-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1)))).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)},o=Math.random()<.5?150:40;
  C.sky=0;C.light=hs(h,35+Math.random()*30,55+Math.random()*15);C.dark=hs(h+20,40,12+Math.random()*12);C.bg=hs(h,25,5);C.in=hs(h+o,90,85);C.out=hs(h+o+20,85,62);C.haze=hs(h+o,90,90);C.acc=hs(h+180,75,78);C.lil=hs(h+o-30,80,90);C.ink='#f4f4f2';frAuto=true;P='custom';render();return}
 if(b.dataset.md)D=b.dataset.md;else{P=b.dataset.mp;load(P)}render()});
function hexOf(c){if(c.charAt(0)==='#')return c;var m=c.match(/\d+/g);return '#'+m.slice(0,3).map(function(v){return (+v).toString(16).padStart(2,'0')}).join('')}
function hm(a,b,t){var A=hx(a),B=hx(b);return '#'+A.map(function(v,i){return Math.round(v*t+B[i]*(1-t)).toString(16).padStart(2,'0')}).join('')}
var rq=0;[].forEach.call(document.querySelectorAll('[data-mk]'),function(i){i.addEventListener('input',function(){var v=i.value,k=i.dataset.mk;
 if(k==='fondo'){C.sky=0;C.light=v;C.dark=hm(v,'#000000',.28);C.bg=hm(v,'#000000',.08)}
 else if(k==='luz'){C.out=v;C.in=hm(v,'#ffffff',.45);C.haze=hm(v,'#ffffff',.35)}
 else{C.acc=v;C.lil=hm(v,'#ffffff',.5)}
 frAuto=true;P='custom';if(!rq)rq=requestAnimationFrame(function(){rq=0;render(true)})})});
})();
/* manta táctil */
(function(){var st=document.querySelector('#merch .stage'),cl=$('cloth'),sh=$('sheen'),wv=$('wv');if(!st)return;
 var u={rx:24,rz:-5,ry:0,s:1},v={rx:0,rz:0},drag=false,rel=0,P={},pd=0,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function cl2(x,a,b){return Math.max(a,Math.min(b,x))}
 function paint(){cl.style.transform='rotateX('+u.rx.toFixed(2)+'deg) rotateZ('+u.rz.toFixed(2)+'deg) rotateY('+u.ry.toFixed(2)+'deg) scale('+u.s.toFixed(3)+')';
  var X=50+u.rz*1.1+u.ry*2,Y=48+(u.rx-24)*1.4;
  sh.style.background='radial-gradient(ellipse 60% 55% at '+X.toFixed(1)+'% '+Y.toFixed(1)+'%,rgba(255,255,255,.2),rgba(255,255,255,0) 70%),linear-gradient('+(100+u.rz*2).toFixed(0)+'deg,rgba(0,0,0,.12),rgba(0,0,0,0) 45%,rgba(0,0,0,.08))';
  wv.style.opacity=cl2((u.s-1)*.55,0,.8)}
 function tick(t){if(!drag){u.rz=cl2(u.rz+v.rz,-75,55);u.rx=cl2(u.rx+v.rx,0,70);v.rz*=.93;v.rx*=.93;
   if(!reduce&&t-rel>3200){var k=.015;u.rx+=(24+2*Math.sin(t/3200)-u.rx)*k;u.rz+=(-5+3*Math.sin(t/4100)-u.rz)*k;u.ry+=(.6*Math.sin(t/5000)-u.ry)*k;u.s+=(1-u.s)*.01}}
  paint();requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
 function dist(){var a=Object.keys(P).map(function(k){return P[k]});return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
 st.addEventListener('pointerdown',function(e){st.setPointerCapture(e.pointerId);P[e.pointerId]={x:e.clientX,y:e.clientY};drag=true;st.classList.add('dg');v.rx=v.rz=0;if(Object.keys(P).length==2)pd=dist()});
 st.addEventListener('pointermove',function(e){var p=P[e.pointerId];if(!p)return;var n=Object.keys(P).length;
  if(n>=2){P[e.pointerId]={x:e.clientX,y:e.clientY};var d=dist();if(pd)u.s=cl2(u.s*d/pd,1,2.6);pd=d;return}
  var dx=e.clientX-p.x,dy=e.clientY-p.y;P[e.pointerId]={x:e.clientX,y:e.clientY};
  u.rz=cl2(u.rz+dx*.35,-75,55);u.rx=cl2(u.rx+dy*.28,0,70);u.ry=cl2(u.ry-dx*.04,-14,14);v.rz=dx*.35*.6;v.rx=dy*.28*.6});
 function up(e){delete P[e.pointerId];pd=0;if(!Object.keys(P).length){drag=false;st.classList.remove('dg');rel=performance.now()}}
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 st.addEventListener('dblclick',function(){u.rx=24;u.rz=-5;u.ry=0;u.s=1;v.rx=v.rz=0;rel=performance.now()});
 st.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();u.s=cl2(u.s*(1-e.deltaY*.01),1,2.6)},{passive:false})})();
