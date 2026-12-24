/* estructura tipo web LOVF: pantallas con número, un solo video y detalle en hoja */
(function(){
var chs=[].slice.call(document.querySelectorAll('.ch')),v=document.querySelector('.cvv'),st=document.querySelector('.stage0'),
 side=document.querySelector('.side'),num=document.querySelector('.num0'),B=document.body,cur=-1;
if(!chs.length)return;
var SRC={espacio1:'muros-vivo',estanque:'estanque-vivo'},now='muros-vivo';
function play(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
function set(i){if(i===cur)return;cur=i;var c=chs[i],s=SRC[c.id];
 side.textContent=c.dataset.t;num.textContent='·'+c.dataset.n+'·';
 B.classList.toggle('show-v',!!s);B.classList.toggle('cover-on',i===0);
 if(s){if(s!==now){now=s;v.poster='assets/visual/'+s+'.jpg';v.src='assets/'+s+'.mp4'}play()}else v.pause()}
function mark(){var mid=innerHeight/2,b=cur<0?0:cur;chs.forEach(function(c,i){var r=c.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)b=i});
 var f=document.getElementById('final');B.classList.toggle('end',!!f&&f.getBoundingClientRect().top<innerHeight*.5);set(b)}
addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});addEventListener('resize',mark);mark();
var sh=document.querySelector('.sheet'),shb=sh.querySelector('.sh-b'),sht=document.getElementById('sh-t'),open=null,last=null;
[].forEach.call(document.querySelectorAll('.ver'),function(btn){btn.addEventListener('click',function(){
 var k=btn.dataset.s,box=document.getElementById('s-'+k),w=document.createElement('div');
 while(box.firstChild)w.appendChild(box.firstChild);shb.appendChild(w);
 open=k;last=btn;sht.textContent=btn.dataset.h;sh.hidden=false;sh.scrollTop=0;B.classList.add('lock');v.pause();document.getElementById('sh-x').focus()})});
document.getElementById('sh-x').addEventListener('click',function(){var k=open;if(!k)return;var box=document.getElementById('s-'+k),w=shb.firstElementChild;while(w.firstChild)box.appendChild(w.firstChild);w.remove();open=null;sh.hidden=true;B.classList.remove('lock');if(last)last.focus()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&open)document.getElementById('sh-x').click()});
})();
