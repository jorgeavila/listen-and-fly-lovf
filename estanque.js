/* Vista aérea del estanque · mismo montaje del video de portada visto desde arriba.
   Foto girada 180°: las cinco pantallas quedan en la cabecera, el público en mantas alrededor del agua. Loop de 15 s con la música de la portada. */
(function(){
 var box=document.querySelector('.aer');if(!box)return;
 var cv=box.querySelector('canvas'),x=cv.getContext('2d');
 var IW=655,IH=468,E=118,WW=IW,WH=IH+E,LOOP=15;
 var img=new Image(),grain=new Image(),lf=new Image(),ready=0;
 img.onload=grain.onload=function(){if(++ready===2)start()};
 img.src='assets/visual/estanque.jpg';grain.src='assets/lovf/grano.png';lf.src='assets/logo-listen-and-fly.png';
 // foto girada: (x,y) -> (IW-x, IH-y+E)
 function rot(p){return [IW-p[0],IH-p[1]+E]}
 var POND=[[262,106],[390,106],[380,470],[254,470]]; // agua (ya girada): arriba-izq, arriba-der, abajo-der, abajo-izq
 var TOPY=POND[0][1];
 // pantallas: mismo orden que el video, de izquierda a derecha
 var SC=[
  {x:150,y:96,w:64,k:'lineas'},
  {x:228,y:80,w:58,k:'luna'},
  {x:324,y:70,w:96,k:'bosque'},
  {x:420,y:80,w:60,k:'rejilla'},
  {x:500,y:96,w:70,k:'anillo'}];
 SC.forEach(function(s){s.c=document.createElement('canvas');s.c.width=160;s.c.height=96;s.g=s.c.getContext('2d')});
 var SCOL={lineas:'255,70,60',luna:'120,150,255',bosque:'255,120,200',rejilla:'170,120,255',anillo:'255,140,90'};
 // público: mantas con 2-3 personas, repartidas en todos los pastos
 var R=(function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}})(11),M=[];
 function zona(x0,x1,y0,y1,dx,dy,prem){for(var y=y0;y<y1;y+=dy){for(var xx=x0;xx<x1-6;xx+=dx){if(R()<.22)continue;
  M.push({x:xx+(R()-.5)*7,y:y+(R()-.5)*6,w:dx-6,h:dy-7,r:(R()-.5)*.35,n:2+(R()<.35?1:0),p:prem&&(prem==='l'?xx+dx>=x1-50:xx<x0+46),f:R()*6.28,tone:R()})}}}
 zona(104,170,126,292,14,15);      // pasto izquierdo
 zona(20,104,126,186,14,15);       // pasto izquierdo, orilla
 zona(484,580,126,296,14,15);      // pasto derecho
 zona(110,250,100,118,14,15,'l');  // explanada frente a pantallas · primera fila junto al agua
 zona(402,560,100,118,14,15,'r');
 M.forEach(function(m){var b=SC[0],d=1e9;SC.forEach(function(sc){var dd=Math.abs(sc.x-m.x);if(dd<d){d=dd;b=sc}});m.c=m.tone<.5?SCOL[b.k]:"255,205,140"});
 // luces de guía en las orillas del agua
 var LT=[];[[POND[0],POND[3]],[POND[1],POND[2]]].forEach(function(e){for(var i=0;i<=40;i++){var u=i/40;LT.push({x:e[0][0]+(e[1][0]-e[0][0])*u,y:e[0][1]+(e[1][1]-e[0][1])*u,f:R()*6.28,b:R()<.5})}});
 // partículas de luz
 var PT=[];for(var i=0;i<140;i++)PT.push({x:R()*WW,y:R()*WH,v:.2+R()*.8,f:R()*6.28});
 var W,H,dpr,s,ox,oy,on=true,raf=0,t0=performance.now(),reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var aud=null,btn=box.querySelector('.snd'),txt=btn&&btn.querySelector('.sndt');
 function size(){dpr=Math.min(2,window.devicePixelRatio||1);var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  s=Math.max(W/WW,H/WH);var cx=322;ox=W/2-cx*s;oy=-12*s;ox=Math.min(0,Math.max(W-WW*s,ox));oy=Math.min(0,Math.max(H-WH*s,oy))}
 function X(v){return ox+v*s}function Y(v){return oy+v*s}
 function pond(){x.beginPath();POND.forEach(function(p,i){x[i?'lineTo':'moveTo'](X(p[0]),Y(p[1]))});x.closePath()}
 // contenido de cada pantalla, como en el video
 function paint(sc,t,beat){var g=sc.g,w=160,h=96,T=t*6.2832;
  if(sc.k==='lineas'){g.fillStyle='#1a0d24';g.fillRect(0,0,w,h);for(var i=0;i<3;i++){var o=((t*2+i/3)%1)*w*1.6-w*.3;var lg=g.createLinearGradient(o,0,o+40,h);lg.addColorStop(0,'rgba(255,60,40,0)');lg.addColorStop(.5,'rgba(255,90,60,.95)');lg.addColorStop(1,'rgba(255,60,40,0)');g.strokeStyle=lg;g.lineWidth=4;g.beginPath();g.moveTo(o,0);g.lineTo(o+50,h);g.stroke()}}
  else if(sc.k==='luna'){var bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#141c4a');bg.addColorStop(1,'#2a2f7a');g.fillStyle=bg;g.fillRect(0,0,w,h);var rg=g.createRadialGradient(w*.5-8,h*.45-8,4,w*.5,h*.48,34);rg.addColorStop(0,'#e8ecff');rg.addColorStop(.6,'#8fa2e8');rg.addColorStop(1,'rgba(90,110,220,0)');g.fillStyle=rg;g.beginPath();g.arc(w*.5,h*.48,34,0,6.283);g.fill();g.strokeStyle='rgba(30,40,80,.5)';g.lineWidth=2;for(var j=0;j<4;j++){g.beginPath();g.arc(w*.5+Math.sin(T+j)*6,h*.48,10+j*6,0,6.283);g.stroke()}}
  else if(sc.k==='bosque'){var b2=g.createLinearGradient(0,0,w,0);b2.addColorStop(0,'hsl('+(20+30*Math.sin(T))+',90%,55%)');b2.addColorStop(.5,'hsl('+(320+20*Math.sin(T*2))+',80%,55%)');b2.addColorStop(1,'hsl(265,70%,45%)');g.fillStyle=b2;g.fillRect(0,0,w,h);g.fillStyle='rgba(30,12,10,.85)';g.fillRect(w*.18,0,9,h);g.fillRect(w*.7,0,11,h);g.strokeStyle='rgba(235,245,255,'+(.7+.3*beat)+')';g.lineWidth=3;g.beginPath();g.ellipse(w*.6,h*1.05,w*.45,h*.28,0,Math.PI*1.05,Math.PI*1.95);g.stroke()}
  else if(sc.k==='rejilla'){g.fillStyle='#2a1460';g.fillRect(0,0,w,h);g.strokeStyle='rgba(200,170,255,.55)';g.lineWidth=1;for(var a=0;a<12;a++){var yy=h*.45+Math.pow(((a/12)+t)%1,2)*h*.6;g.beginPath();g.moveTo(0,yy);g.lineTo(w,yy);g.stroke()}for(var c2=-6;c2<=6;c2++){g.beginPath();g.moveTo(w/2,h*.45);g.lineTo(w/2+c2*30,h);g.stroke()}for(var p=0;p<30;p++){g.fillStyle='rgba(220,200,255,'+(.4+.6*Math.random())+')';g.fillRect(Math.random()*w,Math.random()*h*.5,1.5,1.5)}}
  else{var b3=g.createRadialGradient(w/2,h/2,5,w/2,h/2,w*.7);b3.addColorStop(0,'#3a1450');b3.addColorStop(1,'#a03ca0');g.fillStyle=b3;g.fillRect(0,0,w,h);var rr=26+4*Math.sin(T*2)+6*beat;g.shadowColor='#ffb060';g.shadowBlur=14;g.strokeStyle='rgba(255,170,90,.95)';g.lineWidth=6;g.beginPath();g.ellipse(w/2,h/2,rr*1.3,rr*.8,0,0,6.283);g.stroke();g.shadowBlur=0;g.fillStyle='#1a0820';g.beginPath();g.ellipse(w/2,h/2,rr*1.05,rr*.6,0,0,6.283);g.fill()}
 }
 function frame(now){
  var sec=aud&&!aud.paused?aud.currentTime:((now-t0)/1000);var t=(sec%LOOP)/LOOP,T=t*6.2832;
  var beat=Math.pow(Math.max(0,Math.sin(sec*Math.PI*(96/60))),8);
  x.setTransform(dpr,0,0,dpr,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.shadowBlur=0;
  x.fillStyle='#04050b';x.fillRect(0,0,W,H);
  // foto girada 180°, de noche
  x.save();x.translate(X(IW),Y(E+IH));x.rotate(Math.PI);x.filter='saturate(.55) brightness(.5) contrast(1.15)';x.drawImage(img,0,0,IW*s,IH*s);x.filter='none';x.restore();
  x.fillStyle='rgba(5,8,24,.38)';x.fillRect(0,0,W,H);
  // la foto se funde con la cabecera oscura
  var sg=x.createLinearGradient(0,Y(E-10),0,Y(E+40));sg.addColorStop(0,'rgba(4,5,11,1)');sg.addColorStop(1,'rgba(4,5,11,0)');x.fillStyle=sg;x.fillRect(0,Y(E-10),W,50*s);
  // agua oscura con reflejo de las pantallas
  x.save();pond();x.clip();x.fillStyle='rgba(3,6,16,.55)';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';
  SC.forEach(function(sc,i){var c=SCOL[sc.k],cx=X(sc.x+(324-sc.x)*.55)+Math.sin(T*3+i)*2*s,top=Y(TOPY);x.save();x.translate(cx,top);x.scale(1,4.2);var rg=x.createRadialGradient(0,0,0,0,0,sc.w*.55*s);rg.addColorStop(0,'rgba('+c+','+(.38+.18*beat)+')');rg.addColorStop(1,'rgba('+c+',0)');x.fillStyle=rg;x.fillRect(-sc.w*.6*s,-sc.w*.6*s,sc.w*1.2*s,sc.w*1.2*s);x.restore()});
  for(var k=0;k<14;k++){var yy=Y(TOPY+((t*1.5+k/14)%1)*330);x.fillStyle='rgba(200,210,255,.06)';x.fillRect(X(250),yy,150*s,Math.max(1,s*.5))}
  x.restore();
  // luz de las pantallas sobre el piso
  x.globalCompositeOperation='lighter';
  SC.forEach(function(sc){var c=SCOL[sc.k],g=x.createRadialGradient(X(sc.x),Y(sc.y+16),2,X(sc.x),Y(sc.y+16),sc.w*1.1*s);g.addColorStop(0,'rgba('+c+','+(.32+.15*beat)+')');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(X(sc.x-sc.w*1.2),Y(sc.y-40),sc.w*2.4*s,sc.w*2*s)});
  // láseres desde detrás de la pantalla central
  var lx=X(320),ly=Y(46);
  for(var l=0;l<6;l++){var a=Math.PI/2+(l-2.5)*.26+Math.sin(T*2+l)*.14,len=380*s;var lg=x.createLinearGradient(lx,ly,lx+Math.cos(a)*len,ly+Math.sin(a)*len*.55);lg.addColorStop(0,'rgba(235,240,255,.55)');lg.addColorStop(1,'rgba(235,240,255,0)');x.strokeStyle=lg;x.lineWidth=Math.max(1,s*.55);x.beginPath();x.moveTo(lx,ly);x.lineTo(lx+Math.cos(a)*len,ly+Math.sin(a)*len*.55);x.stroke()}
  var bm=x.createLinearGradient(0,0,0,ly);bm.addColorStop(0,'rgba(210,220,255,0)');bm.addColorStop(1,'rgba(210,220,255,'+(.25+.25*beat)+')');x.fillStyle=bm;x.fillRect(lx-3*s,0,6*s,ly);
  // pantallas
  x.globalCompositeOperation='source-over';
  SC.forEach(function(sc){paint(sc,t,beat);var w=sc.w*s,h=sc.w*.42*s,x0=X(sc.x)-w/2,y0=Y(sc.y)-h;
   x.fillStyle='rgba(0,0,0,.6)';x.fillRect(x0+2,y0+h,w,Math.max(2,s));
   x.shadowColor='rgba('+SCOL[sc.k]+',.8)';x.shadowBlur=22*s*.5;x.drawImage(sc.c,x0,y0,w,h);x.shadowBlur=0;
   x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=1;x.strokeRect(x0,y0,w,h)});
  // luces de guía en las orillas
  LT.forEach(function(p){var tw=.5+.5*Math.sin(T*8+p.f);x.fillStyle=p.b?'rgba(140,170,255,'+(.35+.5*tw)+')':'rgba(255,200,120,'+(.35+.5*tw)+')';x.fillRect(X(p.x)-1,Y(p.y)-1,2,2)});
  // público en mantas
  var pr=Math.max(1.3,.8*s);
  M.forEach(function(m){x.save();x.translate(X(m.x+m.w/2),Y(m.y+m.h/2));x.rotate(m.r);
   x.fillStyle=m.p?'rgba(218,210,255,.2)':'rgba('+(m.tone<.5?'242,232,210':'190,200,230')+',.07)';x.fillRect(-m.w*s/2,-m.h*s/2,m.w*s,m.h*s);
   for(var q=0;q<m.n;q++){var px=-m.w*s/2+m.w*s*(q+.5)/m.n+(q%2?1:-1)*.4*s,py=(q%2?.15:-.1)*m.h*s,lit=.55+.35*Math.sin(T*4+m.f+q);
    x.fillStyle='rgba('+m.c+','+(.28*lit+.12)+')';x.beginPath();x.ellipse(px,py+.5*s,1.05*s,1.45*s,0,0,6.283);x.fill();
    x.fillStyle='rgba(255,225,190,'+(.5+.35*lit)+')';x.beginPath();x.arc(px,py-.75*s,Math.max(1,.62*s),0,6.283);x.fill()}
   if(m.f<1.2){x.fillStyle='rgba(255,190,110,'+(.6+.4*Math.sin(T*9+m.f*5))+')';x.beginPath();x.arc(m.w*s*.38,m.h*s*.3,pr*.5,0,6.283);x.fill()}
   x.restore()});
  // partículas
  x.globalCompositeOperation='lighter';
  PT.forEach(function(p){var yy=(p.y+sec*8*p.v)%WH;var a=.2+.3*Math.sin(T*4+p.f);x.fillStyle='rgba(220,225,255,'+Math.max(0,a)+')';x.fillRect(X(p.x),Y(yy),1.2,1.2)});
  // grano y viñeta
  x.globalCompositeOperation='overlay';x.globalAlpha=.3;x.fillStyle=x.createPattern(grain,'repeat');x.save();x.translate((sec*37)%64,(sec*23)%64);x.fillRect(-64,-64,W+128,H+128);x.restore();
  x.globalAlpha=1;x.globalCompositeOperation='source-over';
  var vg=x.createRadialGradient(W/2,H*.45,Math.min(W,H)*.35,W/2,H*.45,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=vg;x.fillRect(0,0,W,H);
  if(W>=760&&lf.complete&&lf.naturalWidth){var lw=Math.min(150,W*.26),lh=lw*lf.naturalHeight/lf.naturalWidth;x.globalAlpha=.9;x.drawImage(lf,W-lw-20,H-lh-20-(W<760?52:64),lw,lh);x.globalAlpha=1}
  if(on&&!reduce)raf=requestAnimationFrame(frame);
 }
 function start(){size();frame(performance.now());
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){on=e[0].isIntersecting;cancelAnimationFrame(raf);if(on&&!reduce)raf=requestAnimationFrame(frame);if(!on&&aud&&!aud.paused){aud.pause();setBtn(false)}}).observe(box)}
  window.addEventListener('resize',function(){size();if(reduce)frame(performance.now())})}
 function setBtn(p){if(!btn)return;btn.setAttribute('aria-pressed',p?'true':'false');btn.setAttribute('aria-label',p?'Silenciar':'Activar sonido');if(txt)txt.textContent=p?'silenciar':'activar sonido'}
 if(btn)btn.addEventListener('click',function(){
  if(!aud){aud=new Audio('assets/loop-estanque.mp4');aud.loop=true;aud.addEventListener('timeupdate',function(){if(aud.currentTime>14.15)aud.currentTime=.9})}
  if(aud.paused){var b0=document.getElementById('snd');if(b0&&b0.getAttribute('aria-pressed')==='true')b0.click();
   aud.currentTime=Math.min(14,Math.max(.9,((performance.now()-t0)/1000)%LOOP));aud.play().then(function(){setBtn(true)}).catch(function(){})}
  else{t0=performance.now()-aud.currentTime*1000;aud.pause();setBtn(false)}
 });
 var b0=document.getElementById('snd');if(b0)b0.addEventListener('click',function(){if(aud&&!aud.paused){aud.pause();setBtn(false)}});
})();
