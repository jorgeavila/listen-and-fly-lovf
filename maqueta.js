/* Maqueta 3D esquemática del demo piloto: muros, troncos, mallas y público. Sin librerías. */
(function(){
var c=document.getElementById('mq');if(!c||!c.getContext)return;var g=c.getContext('2d');
var yaw=0,pit=.42,dist=27,ty=0,tp=.42,td=27,drag=null,on=false,raf=0,W=0,H=0;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function P(x,y,z){var cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
 var X=x*cy-z*sy,Z=x*sy+z*cy,Y=y-1;var Y2=Y*cp+Z*sp,Z2=Z*cp-Y*sp+dist;var f=Math.min(W*1.25,H*1.9)/Math.max(Z2,1);
 return [W/2+X*f,H*.54-Y2*f,Z2,f]}
/* superficies de proyección: [x1,z1,x2,z2,base,alto,tipo] */
var S=[[-10,6,-4,9,0,3.4,'muro'],[-4,9,5,9,0,3.8,'muro'],[6.2,8.6,10,5,0,3.8,'muro'],
 [-9,2,-8,-3,1.2,3,'malla'],[9,1,8,-4,1.2,3,'malla'],[-4,-7.5,1,-8.5,2,2.4,'malla']];
var T=[[-9,2],[-8,-3],[9,1],[8,-4],[-4,-7.5],[1,-8.5]];
var mounds=[[-5,4,1.7],[-1,5,1.4],[3,4,1.9],[6,2,1.3],[-6,-.5,1.3]];
var people=[];(function(){var s=11;function r(){s=(s*16807)%2147483647;return s/2147483647}
 for(var z=-4.5;z<=4.5;z+=1.5)for(var x=-6;x<=6;x+=1.5)if(r()>.22)people.push([x+r()*.7-.35,z+r()*.6-.3])})();
function hue(u,v,t){var w=Math.exp(-Math.pow((v-.5-.22*Math.sin(u*1.3+t))/.13,2));
 var h=262+55*Math.sin(u*.55+t*.35);return 'hsl('+h+',78%,'+(14+16*(1-v)+44*w)+'%)'}
function poly(p,fill,stroke){g.beginPath();p.forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();
 if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=1;g.stroke()}}
function draw(t){
 g.clearRect(0,0,W,H);
 g.fillStyle='rgba(184,240,181,.16)';
 for(var x=-11;x<=11;x+=1)for(var z=-10;z<=9;z+=1){var q=P(x,0,z);g.fillRect(q[0],q[1],1.5,1.5)}
 var list=[],off=0;
 S.forEach(function(s){var dx=s[2]-s[0],dz=s[3]-s[1],len=Math.hypot(dx,dz),n=Math.ceil(len*2.2),m=8,u0=off;off+=len;
  for(var i=0;i<n;i++)for(var j=0;j<m;j++){(function(i,j){
   var a=i/n,b=(i+1)/n,y0=s[4]+s[5]*j/m,y1=s[4]+s[5]*(j+1)/m;
   var p=[P(s[0]+dx*a,y0,s[1]+dz*a),P(s[0]+dx*b,y0,s[1]+dz*b),P(s[0]+dx*b,y1,s[1]+dz*b),P(s[0]+dx*a,y1,s[1]+dz*a)];
   var col=hue(u0+a*len,j/m,t),al=s[6]==='malla'?.5:.95;
   list.push({z:(p[0][2]+p[2][2])/2,f:function(){g.globalAlpha=al;poly(p,col,s[6]==='malla'?'rgba(255,255,255,.14)':col);g.globalAlpha=1}})})(i,j)}});
 T.forEach(function(k){var a=P(k[0],0,k[1]),b=P(k[0],6,k[1]);list.push({z:(a[2]+b[2])/2-.3,f:function(){
  g.strokeStyle='#8b7f72';g.lineCap='round';g.lineWidth=Math.max(2,.34*a[3]);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}})});
 mounds.forEach(function(m){for(var k=1;k<=3;k++){(function(k){var r=m[2]*(1-k*.25),y=.18*k,p=[];
  for(var i=0;i<20;i++){var an=i/20*6.2832;p.push(P(m[0]+Math.cos(an)*r*1.15,y,m[1]+Math.sin(an)*r*1.15))}
  list.push({z:P(m[0],y,m[1])[2]+.6,f:function(){poly(p,'rgba(52,82,48,.55)','rgba(184,240,181,.22)')}})})(k)}});
 people.forEach(function(k){var x=k[0],z=k[1],mat=[P(x-.55,.02,z-.55),P(x+.55,.02,z-.55),P(x+.55,.02,z+.55),P(x-.55,.02,z+.55)];
  var b=P(x,.35,z),h=P(x,.9,z);list.push({z:b[2],f:function(){poly(mat,'rgba(185,179,218,.2)');
   g.fillStyle='#4d4468';g.beginPath();g.ellipse(b[0],b[1],.3*b[3],.38*b[3],0,0,6.29);g.fill();
   g.fillStyle='#b9b3da';g.beginPath();g.arc(h[0],h[1],.17*h[3],0,6.29);g.fill()}})});
 list.sort(function(a,b){return b.z-a.z});list.forEach(function(o){o.f()});
}
function size(){var d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}
function frame(ms){raf=0;yaw+=(ty-yaw)*.12;pit+=(tp-pit)*.12;dist+=(td-dist)*.12;draw(still?0:ms/1000);if(on)raf=requestAnimationFrame(frame)}
function wake(){if(!raf)raf=requestAnimationFrame(frame)}
size();addEventListener('resize',function(){size();wake()});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on)wake()}).observe(c);else{on=true;wake()}
c.addEventListener('pointerdown',function(e){drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',function(e){if(!drag)return;ty+=(e.clientX-drag[0])*.008;tp=Math.max(.08,Math.min(1.45,tp+(e.clientY-drag[1])*.005));drag=[e.clientX,e.clientY];mark();wake()});
['pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,function(){drag=null})});
var V={frente:[0,.3,25],atras:[Math.PI,.36,27],lado:[1.25,.4,27],arriba:[0,1.45,30]};
var bs=[].slice.call(document.querySelectorAll('[data-vista]'));
function mark(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})}
bs.forEach(function(b){b.onclick=function(){var v=V[b.dataset.vista];ty=v[0];tp=v[1];td=v[2];mark(b);wake()}});
})();

/* video del piloto y de la temporada: corren solo a la vista; un solo audio a la vez */
(function(){var cov=document.querySelector('.cvv');
[].forEach.call(document.querySelectorAll('.pv'),function(box){var v=box.querySelector('video'),b=box.querySelector('button');
 function play(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
 function sync(){b.textContent=v.muted?'activar sonido':'silenciar';b.setAttribute('aria-pressed',!v.muted)}
 v.muted=true;new IntersectionObserver(function(e){if(e[0].isIntersecting)play();else{v.pause();v.muted=true;sync()}},{threshold:.3}).observe(v);
 b.addEventListener('click',function(){v.muted=!v.muted;if(!v.muted){[].forEach.call(document.querySelectorAll('video'),function(o){if(o!==v)o.muted=true});
  var s=document.getElementById('snd');if(s){s.setAttribute('aria-pressed','false');s.querySelector('.sndt').textContent='activar sonido'}}play();sync()});
 sync()});
})();
