import {kv} from './infra/storage'
import {dailyTime} from './core/playTime'
import {alphabet,answer,code,codes,encode,fresh,key,missions,names,record,worlds,type Save,type Task} from './core/signal'
import {skin} from './signalSkin'
const colors=['#ffd56e','#80caff','#70f6b6','#dfafff','#74fff5']
const guides=[
 'Kropka trwa jeden takt, kreska trzy. Między impulsami zostaw jeden takt, między literami trzy, między słowami siedem. Przytrzymaj klucz przez 0,32 s lub dłużej, aby nadać kreskę. Możesz też wybrać znak osobno.',
 'Każda litera ma jedno słowo. Literuj po kolei, np. LOT to Lima Oscar Tango. Naciśnij Odsłuch, aby usłyszeć słowo po angielsku.',
 'Bit to 0 lub 1. Dodaj wartości świecących pól. 1101 to 8 + 4 + 1 = 13. Kod ASCII ma 7 bitów. Pokazujemy go w bajcie z zerem z lewej. A to 65, B to 66.',
 'W widoku do czytania punkty 1, 2, 3 są po lewej od góry, a 4, 5, 6 po prawej. Poznasz wzrokowo podstawowe litery a–z, bez znaku wielkiej litery. Do nauki czytania dotykiem potrzebna jest wypukła tabliczka.'
]
const stories=['Burza zgasiła latarnię. Przekaż sygnały, by doprowadzić kuter do portu.','Przywróć łączność wieży z załogą. Odbierz i nadaj oznaczenia lotów.','Uruchom obwody, przeprowadź robota i zrestartuj sieć.','Przywróć oznaczenia na trasie od metra do domu.','Wykorzystaj cztery kanały, żeby rozświetlić miasto.']
const button=(id:string,label:string,cls='')=>`<button data-id="${id}" class="${cls}">${label}</button>`
const dots=(s:string,touch=false)=>'<div class="dots">'+[1,4,2,5,3,6].map(n=>{
 const on=s.includes(String(n))
 return touch?`<button data-id="dot${n}" aria-pressed="${on}">${n}</button>`:`<i class="${on?'on':''}" aria-label="Punkt ${n} ${on?'aktywny':'pusty'}">${n}</i>`
}).join('')+'</div>'
const show=(w:number,s:string)=>w===3?dots(s):s
const display=(w:number,x:string)=>w===3?x.toLowerCase():x
const shuffle=(xs:string[])=>{
 for(let i=xs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[xs[i],xs[j]]=[xs[j],xs[i]]}
 return xs
}
export function openSignal(parent=false){
 if(document.getElementById('signal'))return
 const dialog=document.createElement('dialog')
 dialog.id='signal';dialog.setAttribute('aria-label','SIGNAL · Łowcy sygnałów')
 const host=document.createElement('div');dialog.append(host)
 const root=host.attachShadow({mode:'open'})
 root.innerHTML='<style>'+skin+'</style><section><header>'+button('home','◈ SIGNAL')+'<small id="clock"></small>'+button('close','Wyjdź')+'</header><main></main></section>'
 document.body.append(dialog);dialog.showModal()
 const get=(id:string)=>root.getElementById(id)!
 const main=root.querySelector('main')!
 let save:Save=fresh(),broken=false
 try{if(!parent){const s=JSON.parse(kv.getItem(key)||'null');if(s){if(s.v!==1||!s.stats||!s.rounds)throw Error();save=s}}}catch{broken=true}
 let level=0,pos=0,world=0,training=false,paused=false,locked=false,task:Task,input='',options:string[]=[],solved=false
 let audio:AudioContext|undefined,tones:OscillatorNode[]=[],timers:number[]=[],down=0,pointer=-1
 let tuned=false
 let last=performance.now(),screen='',secret='',cipher=0,phrase='',guess='',sound=true
 function stop(){
  timers.forEach(clearTimeout);timers=[];tones.forEach(o=>{try{o.stop()}catch{}});tones=[]
  window.speechSynthesis?.cancel();pointer=-1;get('lamp')?.classList.remove('lit')
 }
 function page(view:string,w:number,html:string){
  stop();screen=view;dialog.style.setProperty('--accent',colors[w]);main.innerHTML=html;dialog.scrollTop=0
 }
 function persist(){
  if(parent)return
  try{kv.setItem(key,JSON.stringify(save))}catch{broken=true;block()}
 }
 function block(){
  locked=true;page('block',0,'<h1>'+(broken?'Problem z zapisem':'Przerwa do jutra')+'</h1><p>'+(broken?'Sprawdź dostępne miejsce. Dotychczasowy zapis pozostał na urządzeniu.':'Dzisiejszy czas na SIGNAL minął. Wrócisz do zapisanego zadania.')+'</p>'+button('close','Do gier','primary'))
 }
 function tick(){
  const now=performance.now(),ms=now-last;last=now
  if(parent){get('clock').textContent='Próba rodzica';return}
  if(locked)return
  try{
   const {remaining}=dailyTime('signal',paused||document.hidden?0:ms)
   get('clock').textContent=isFinite(remaining)?Math.ceil(remaining/60000)+' min':'ŁOWCY SYGNAŁÓW'
   if(!remaining)block()
  }catch{broken=true;block()}
 }
 function skyline(n:number){
  return '<svg viewBox="0 0 320 88" aria-hidden="true">'+Array.from({length:24},(_,i)=>{
   const h=14+(i*37)%57
   return `<path fill="#18384b" d="M${i*13.5} 88v-${h}h12v${h}Z"/>`+Array.from({length:Math.floor(h/10)},(_,j)=>`<path stroke="${i<n?'#ffdb7b':'#42627a'}" stroke-width="3" d="M${i*13.5+3} ${82-j*10}h6"/>`).join('')
  }).join('')+'</svg>'
 }
 function scene(w:number){
  const paths=[
   '<path fill="#ffc75833" stroke="none" d="M75 26 265 2v38Z"/><path d="M48 75 58 34h27l10 41M54 33h34V17H54zm-7-16h48L71 4Z M54 51l35-6M52 62l39-6M3 78q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0"/><circle fill="#fff" cx="73" cy="25" r="4"/>',
   '<path d="M5 77h260M49 77V48h22v29M36 28h48L72 48H48ZM60 28V4m-9 10h18M154 31l34-5 18-21h8l-9 21 29 1 11-9h6l-6 15 6 13h-6l-12-8-28-1 9 23h-8l-18-23-34-2Z"/><path stroke-dasharray="4 6" d="M85 22h52"/>',
   '<rect x="107" y="12" width="56" height="56" rx="8"/><path d="M14 24h48l12 12h33m-83 26h46l12-12h25M163 31h38l15-15h35M163 48h36l12 12h46M119 24h32v32h-32z"/><circle cx="128" cy="37" r="2"/><circle cx="142" cy="37" r="2"/><path d="M128 46h14"/>',
   '<path d="M5 76h260M25 76V24h55v52M30 24L52 7l23 17M112 76V9h46v67M189 76V30h54v46M200 45h32M137 76V42M42 76V45h20v31"/><circle cx="127" cy="25" r="3"/><circle cx="143" cy="25" r="3"/><circle cx="127" cy="34" r="3"/>'
  ]
  return w===4?skyline(5*(level-40)):'<svg viewBox="0 0 270 85" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" style="color:var(--accent)" aria-hidden="true">'+paths[w]+'</svg>'
 }
 function hub(){
  training=false;paused=false
  const n=save.best
  page('home',4,`<div class="hero"><small>SIEĆ MIEJSKA · ${n}/45</small><h1>Łowcy sygnałów</h1><div class="radar" aria-hidden="true"><i></i><b></b></div>${skyline(Math.floor(n*24/45))}
  ${parent?'<p>Wybierz dowolną misję. Próba nie zmienia wyników.</p>':n===45?'<h2>Sieć przywrócona!</h2>':button('play'+n,(save.rounds[n]?'Wznów':'Rozpocznij')+' · '+missions[n].title+' →','primary')}</div>
  ${worlds.map((title,i)=>`<details style="--accent:${colors[i]}" ${Math.floor(n/10)===i?'open':''}><summary>0${i+1}　${title}　<small>${names[i]||'Finał'}</small></summary><p>${stories[i]}</p><div class="list">${missions.map((m,k)=>m.world!==i?'':`<button data-id="play${k}" ${parent||k<=n?'':'disabled'}>${k+1} · ${m.title} ${k<n?'✓':''}</button>`).join('')}</div></details>`).join('')}
  <div class="row">${button('train','Trening')}${button('secret','Tajna wiadomość')}</div>`)
 }
 function reference(w:number){
  return '<details><summary>Instrukcja i tabela znaków</summary><p>'+guides[w]+'</p><div class="ref">'+[...alphabet].map((x,i)=>'<div>'+display(w,x)+' · '+codes[w][i]+'</div>').join('')+'</div></details>'
 }
 function begin(n:number){
  training=false;level=n;pos=save.rounds[n]||0
  const m=missions[n],w=m.tasks[pos].w
  tuned=w!==1||pos>0
  page('intro',w,`<small>MISJA ${n+1} / 45</small><h1>${m.title}</h1>${scene(m.world)}<p>${stories[m.world]}</p><p>${guides[w]}</p>${n===28?'<p>Robot skręca na każdym węźle. Odczytaj P (prawo) lub L (lewo).</p>':''}${reference(w)}${tuned?'':`<label>Dostrój odbiornik do kanału ${n%8+2}<input id="dial" type="range" min="1" max="10" value="1"></label><output id="freq">1</output><div role="status" id="msg"></div>`}${button('go','Połącz →','primary')}`)
 }
 function next(){
  if(training){
   const x=alphabet[Math.floor(Math.random()*26)]
   task={w:world,x,read:Math.random()<.5,bits:8,robot:false,word:x,j:0,k:0}
  }else task=missions[level].tasks[pos]
  const {w,x,bits,read,robot}=task
  input=w===2?'0'.repeat(bits):'';solved=false
  const a=answer(task)
  const pool=robot?['L','P']:w===2&&/^\d+$/.test(x)?Array.from({length:2**bits},(_,i)=>String(i)):read?[...alphabet]:codes[w]
  options=shuffle([a,...shuffle(pool.filter(v=>v!==a)).slice(0,3)])
  render()
 }
 function render(){
  const {w,x,bits,read,robot,word,k}=task
  const s=code(w,x).slice(-bits)
  const width=training?0:missions[level].tasks.length
  const label=training?'Trening':missions[level].title+' · '+(pos+1)+'/'+width
  const q=read?(robot?'Którędy ma jechać robot?':w===2&&/^\d+$/.test(x)?'Jaka to liczba?':'Która to litera?'):['Nadaj znak','Przeliteruj przez radio','Ustaw bity','Zaznacz punkty'][w]
  const weak=!training&&level===17&&read
  const source=weak?s.slice(0,2)+' · · · '+s.slice(-1):read?show(w,s):display(w,x)
  const controls=read||w===1?'<div class="grid">'+options.map((v,i)=>button('pick'+i,robot?(v==='L'?'↰ Lewo':'↱ Prawo'):display(w,v))).join('')+'</div>':
    (w===0?'<output>'+ (input||'…')+'</output><div class="row">'+button('short','· kropka')+button('long','− kreska')+button('undo','Cofnij')+'</div>'+button('key','Przytrzymaj klucz','key'):
    w===3?dots(input,true):'<div class="bits">'+[...input].map((v,i)=>`<button data-id="bit${i}" aria-pressed="${v==='1'}">${2**(bits-i-1)}<br>${v}</button>`).join('')+'</div><p>Suma · '+parseInt(input,2)+'</p>')+button('check','Sprawdź','primary')
  page('task',w,`<div class="row"><small>${label}</small>${button('pause','Pauza')}</div>
   <progress max="${width||1}" value="${training?0:pos}"></progress>
   <div class="scope"><div class="spectrum" aria-hidden="true">${Array.from({length:48},(_,k)=>`<i style="height:${16+80*Math.abs(Math.sin(k*.7)*Math.sin(k*.17))}%;animation-delay:-${k*.09}s"></i>`).join('')}</div><small>${names[w]} / ${read?'ODBIÓR':'NADAWANIE'}</small>
   <h2>${q}</h2><div id="lamp">${source}</div>
   ${weak?'<p>Zakłócenia · rozpoznaj słowo po początku i końcu lub włącz odsłuch.</p>':''}
   ${robot?'<div class="track">'+Array.from({length:width},(_,i)=>i===pos?'◆':i<pos?'━':'·').join(' ')+'</div>':''}
   ${w<2?button('listen','▷ Odsłuch')+button('sound',sound?'Dźwięk wł.':'Dźwięk wył.'):''}</div>
   <div id="desk">${controls}</div><div role="status" id="msg"></div>
   ${reference(w)}`)
  if(w===0&&!read){
   const b=root.querySelector<HTMLButtonElement>('.key')!
   b.oncontextmenu=e=>e.preventDefault()
   b.onkeydown=e=>{if(e.code==='Space'&&!e.repeat){e.preventDefault();down=performance.now();playTone(5)}}
   b.onkeyup=e=>{if(e.code==='Space'){e.preventDefault();stop();add(performance.now()-down>=320?'-':'.')}}
   b.onpointerdown=e=>{if(pointer!==-1)return;e.preventDefault();b.setPointerCapture(e.pointerId);pointer=e.pointerId;down=performance.now();playTone(5)}
   b.onpointercancel=()=>stop()
   b.onpointerup=e=>{if(pointer!==e.pointerId)return;stop();navigator.vibrate?.(16);add(performance.now()-down>=320?'-':'.')}
  }
 }
 function add(s:string){
  if(input.length<4)input+=s
  root.querySelector('output')!.textContent=input||'…'
 }
 function playTone(seconds:number){
  get('lamp').classList.add('lit')
  timers.push(window.setTimeout(()=>get('lamp')?.classList.remove('lit'),seconds*1000))
  if(!sound||!window.AudioContext)return
  audio??=new AudioContext();void audio.resume()
  const o=audio.createOscillator(),gain=audio.createGain()
  gain.gain.value=.065;o.frequency.value=620;o.connect(gain);gain.connect(audio.destination)
  o.start();o.stop(audio.currentTime+seconds);tones.push(o)
 }
 function listen(){
  stop()
  const s=code(task.w,task.x)
  if(task.w===0){
   if(sound&&window.AudioContext){audio??=new AudioContext();void audio.resume()}
   let delay=0
   for(const mark of s){const d=mark==='.'?160:480;timers.push(window.setTimeout(()=>playTone(d/1000),delay));delay+=d+160}
  }else if(sound&&window.speechSynthesis){
   const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=.8
   u.onerror=()=>{if(screen==='task'&&!solved)get('msg').textContent='Skorzystaj z tabeli. Brak głosu.'}
   window.speechSynthesis.speak(u)
  }else get('msg').textContent=s
 }
 function check(value:string){
  if(solved)return
  const {x,w,word,k}=task,a=answer(task),ok=value===a
  record(save,task,ok)
  if(!ok){
   get('msg').textContent='Spróbuj ponownie. '+display(w,x)+' → '+code(w,x).slice(-task.bits)
   if(w===0&&!task.read){input='';add('')}
   persist();return
  }
  stop();solved=true
  let done=false
  if(!training){
   pos++;done=pos===missions[level].tasks.length
   if(done){delete save.rounds[level];save.best=Math.max(save.best,level+1)}
   else save.rounds[level]=pos
  }
  persist();if(locked)return
  get('desk').innerHTML=''
  get('msg').innerHTML=`<h2>✓ ${display(w,x)} · ${code(w,x).slice(-task.bits)}</h2>${word.length>1&&isNaN(Number(word))?'Pakiet · '+display(w,word.slice(0,k+1)):''}${button(done?'done':'next',done?'Zakończ misję':'Dalej →','primary')}`
 }
 function message(receive=false){
  page('secret',cipher,`<small>DWÓCH GRACZY · ${names[cipher]}</small><h1>Tajna wiadomość</h1>
   ${receive?'<p>Przekaż telefon drugiej osobie. Ukośnik oddziela słowa.</p><div class="scope packet">'+secret+'</div>':'<div class="grid">'+names.map((n,i)=>button('cipher'+i,n,i===cipher?'active':'')).join('')+'</div>'}
   <label>${receive?'Rozwiązanie':'Wpisz wiadomość'} · A–Z i spacje, do 36 znaków
   <input id="text" maxlength="36" autocomplete="off" spellcheck="false"></label><p role="status" id="msg"></p>
   ${button(receive?'verify':'send',receive?'Sprawdź':'Zakoduj','primary')}${reference(cipher)}`)
 }
 function pause(){
  if(screen!=='task'||paused)return
  paused=true;page('pause',task.w,'<h1>Pauza</h1>'+button('resume','Wznów','primary'))
 }
 function close(){
  stop();clearInterval(timer);document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',hide)
  void audio?.close();dialog.close();dialog.remove()
 }
 function hide(){if(document.hidden){if(parent)close();else{stop();pause()}}last=performance.now()}
 function click(id:string){
  tick()
  if(id==='close'){close();return}
  if(locked)return
  if(id==='home'){secret=phrase='';hub()}
  else if(id.startsWith('play'))begin(Number(id.slice(4)))
  else if(id==='go'&&!tuned){
   if(Number((get('dial') as HTMLInputElement).value)!==level%8+2){get('msg').textContent='Zakłócenia. Przesuń suwak na wskazany kanał.';return}
   tuned=true;next()
  }else if(id==='go'||id==='next')next()
  else if(id==='pause')pause()
  else if(id==='resume'){paused=false;if(solved&&!training&&pos===missions[level].tasks.length)click('done');else if(solved)next();else render()}
  else if(id==='done'){
   const final=level===44
   page('win',4,`<small>TRANSMISJA ZAKOŃCZONA</small><h1>${final?'Miasto znów świeci!':'Misja wykonana'}</h1>
    ${skyline(Math.ceil((level+1)*24/45))}
    <p>${final?'Cztery kanały działają. Przywracasz łączność w całym mieście!':missions[level].title+' ✓'}</p>
    ${final?'':button('play'+(level+1),'Następna misja →','primary')}${button('home','Centrum')}</div>`)
  }else if(id==='train')page('train',4,'<h1>Trening</h1><p>Losowe znaki bez końca rundy. Wróć do centrum przyciskiem SIGNAL.</p>'+names.map((n,i)=>button('free'+i,n,'primary')).join(''))
  else if(id.startsWith('free')){training=true;world=Number(id.slice(4));next()}
  else if(id==='secret'||id.startsWith('cipher')){if(id!=='secret')cipher=Number(id.slice(6));message()}
  else if(id==='send'||id==='verify'){
   const raw=(get('text') as HTMLInputElement).value.trim()
   if(!/^[a-zA-Z ]{1,36}$/.test(raw)){get('msg').textContent='Użyj liter A–Z bez polskich znaków i cyfr.';return}
   guess=raw.toUpperCase().replace(/ +/g,' ')
   if(id==='send'){phrase=guess;secret=encode(cipher,phrase);guess='';message(true)}
   else if(phrase===guess){phrase=secret=guess='';page('win',cipher,'<h1>Odczytano wiadomość!</h1>'+button('secret','Zamiana ról','primary'))}
   else get('msg').textContent='Sprawdź kolejność liter i odstępy.'
  }else if(id==='listen')listen()
  else if(id==='sound'){stop();sound=!sound;root.querySelector('[data-id=sound]')!.textContent=sound?'Dźwięk wł.':'Dźwięk wył.'}
  else if(id==='check')check(input)
  else if(id.startsWith('pick'))check(options[Number(id.slice(4))])
  else if(id==='short'||id==='long')add(id==='short'?'.':'-')
  else if(id==='undo'){input=input.slice(0,-1);add('')}
  else if(id.startsWith('dot')||id.startsWith('bit')){
   const n=id.slice(3),i=Number(n),dot=id.startsWith('dot')
   const on=dot?!input.includes(n):input[i]==='0'
   input=dot?(on?[...input,n].sort().join(''):input.replace(n,'')):input.slice(0,i)+(on?'1':'0')+input.slice(i+1)
   const b=root.querySelector('[data-id='+id+']')!
   b.setAttribute('aria-pressed',String(on))
   if(!dot){b.lastChild!.textContent=input[i];get('desk').querySelector('p')!.textContent='Suma · '+parseInt(input,2)}
  }
 }
 root.addEventListener('input',e=>{
  const dial=e.target as HTMLInputElement
  if(dial.id==='dial'){
   get('freq').textContent=dial.value
   get('msg').textContent=Number(dial.value)===level%8+2?'Czysty sygnał':'Szum'
  }
 })
 root.addEventListener('click',e=>{const b=(e.target as HTMLElement).closest('button');if(b&&!b.disabled)click(b.dataset.id!)})
 dialog.oncancel=e=>{e.preventDefault();if(screen==='task')pause();else click('close')}
 dialog.onkeydown=e=>e.stopPropagation()
 document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',hide)
 const timer=setInterval(tick,1000)
 if(broken)block();else{hub();tick()}
}
