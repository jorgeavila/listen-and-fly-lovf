import re
s=open('index.html').read()
for n in range(7,1,-1):
    s=s.replace(f'<b>0{n} —</b>',f'<b>0{n+1} —</b>')
    s=re.sub(rf'>0{n} ([a-zí]+)</a>',lambda m:f'>0{n+1} {m.group(1)}</a>',s)
s=s.replace('<a href="#jardin">','<a href="#piloto">02 piloto</a><a href="#jardin">')
pil='''<!-- 02 piloto -->
<section id="piloto" class="sec rv">
 <div class="wrap">
  <p class="sn"><b>02 —</b> demo piloto</p>
  <h2>Primero, un piloto.</h2>
  <p class="sub">Una versión compacta, con proyección sobre los muros y mallas entre los troncos, para vivir Listen and Fly antes de la temporada en el estanque y la laguna.</p>
 </div>
 <div class="wrap">
  <figure class="pv"><video muted loop playsinline preload="none" poster="assets/visual/piloto-muros.jpg" src="assets/piloto-muros.mp4" aria-label="Simulación del demo piloto: proyecciones sobre los muros y público en mantas"></video><button type="button" class="pvb" aria-pressed="false">activar sonido</button></figure>
  <p class="note">Simulación conceptual · espacio y aforo por validar.</p>
  <div class="cols three">
   <div><span class="k g">qué probamos</span><p>Visuales, audio, ambiente y la reacción del público, en el lugar.</p></div>
   <div><span class="k g">qué genera</span><p>Contenido real y expectativa en Culiacán antes del estreno.</p></div>
   <div><span class="k g">qué sigue</span><p>La versión grande, en el estanque y la laguna.</p></div>
  </div>
  <h3 class="lz-h">Envolvente: muros y troncos</h3>
  <div class="mqb"><canvas id="mq" role="img" aria-label="Maqueta 3D: muros con proyección, mallas entre troncos y público al centro"></canvas></div>
  <div class="mqv" role="group" aria-label="Vista de la maqueta"><button type="button" data-vista="frente" aria-pressed="true">frente</button><button type="button" data-vista="atras" aria-pressed="false">desde atrás</button><button type="button" data-vista="lado" aria-pressed="false">costado</button><button type="button" data-vista="arriba" aria-pressed="false">arriba</button></div>
  <p class="note">Arrastra para girar. Maqueta esquemática, sin escala.</p>
  <div class="tw"><table>
   <thead><tr><th>piloto</th><th>estado</th></tr></thead>
   <tbody>
    <tr><td>Fecha y número de funciones</td><td><span class="st st-conf">por definir</span></td></tr>
    <tr><td>Aforo</td><td><span class="st st-conf">por definir</span></td></tr>
    <tr><td>Boleto o invitación</td><td><span class="st st-conf">por definir</span></td></tr>
    <tr><td>Mallas en los troncos</td><td><span class="st st-conf">por validar con el Jardín</span></td></tr>
   </tbody></table></div>
 </div>
</section>

'''
i=s.index('<section id="jardin"'); i=s.rfind('<!--',0,i); s=s[:i]+pil+s[i:]
j=s.index('<section id="jardin"'); k=s.index('<div class="tw">',j)
big='''<figure class="pv"><video muted loop playsinline preload="none" poster="assets/visual/poster.jpg" src="assets/loop-estanque.mp4" aria-label="Simulación de la temporada en el estanque y la laguna"></video><button type="button" class="pvb" aria-pressed="false">activar sonido</button></figure>
  <p class="note">La temporada grande: estanque y laguna. Simulación conceptual.</p>
  '''
s=s[:k]+big+s[k:]
s=s.replace('</body>','<script src="maqueta.js"></script>\n</body>')
open('index.html','w').write(s)
c=open('styles.css').read()+'''
/* piloto */
.pv{position:relative;margin:36px 0 0}.pv video{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
.pvb,.mqv button{font:500 12px/1 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.pvb{position:absolute;right:10px;bottom:10px;padding:9px 12px;background:rgba(10,10,10,.6);border:1px solid rgba(184,240,181,.5);color:var(--gr)}
.mqb{margin-top:18px;border:1px solid var(--ln);background:radial-gradient(ellipse at 50% 30%,#17122a,#0a0a0a 70%)}
#mq{display:block;width:100%;height:clamp(300px,56vw,540px);touch-action:pan-y;cursor:grab}
.mqv{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.mqv button{padding:10px 14px;background:transparent;border:1px solid var(--ln);color:var(--mu)}
.mqv button[aria-pressed="true"]{border-color:var(--gr);color:var(--gr)}
'''
open('styles.css','w').write(c)
