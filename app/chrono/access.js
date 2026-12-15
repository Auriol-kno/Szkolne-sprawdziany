// Jedynie osadzony widok otwierany po potwierdzeniu konta. Brak przełącznika w URL.
const rehearsal=window.frameElement?.dataset?.rehearsal==='parent'
let timeStop=false, lastTick=0, charge=false
function dayStamp(){
 const d=new Date()
 return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
}
function checkTime(){
 if(rehearsal)return
 const ms=performance.now(),delta=charge?Math.max(0,ms-lastTick):0
 lastTick=ms
 charge=!document.hidden&&['play','puzzle','city','upgrade','echo','secret','result','fork'].includes(mode)
 let remaining
 try{
  const raw=localStorage.getItem('chrono-minutes')

  const day=dayStamp(),key='chrono-spent',old=JSON.parse(localStorage.getItem(key)||'{}')
  const used=(old.day===day?Number(old.used):0)+delta
  remaining=raw===null?Infinity:Number(raw)*60000-used
  if(!Number.isFinite(used)||Number.isNaN(remaining)||used<0)throw Error()
  if(delta) localStorage.setItem(key,JSON.stringify({day,used}))
 }catch{remaining=0}
 const el=$('budget')
 if(remaining===Infinity){el.hidden=true;return}
 el.hidden=false
 el.textContent='Pozostało '+Math.ceil(Math.max(0,remaining)/60000)+' min'
 if(remaining<=0&&!timeStop){
  timeStop=true;charge=false;save()
  modal('locked','CHRONO · czas gry','Przerwa do jutra',saved?'Runda zapisana. Dzienny czas gry się skończył. Rodzic może zmienić limit w panelu.':'Sprawdź pamięć urządzenia. Nie udało się potwierdzić zapisu.',embedded?[]:[['Sprawdź limit',()=>location.reload()]])
 }
}
function boot(){
 if(rehearsal){data=fresh();alternate=null;classic=false;list=rounds;lab();return}
 start();checkTime()
 setInterval(checkTime,500)
 addEventListener('pagehide',checkTime)
 document.addEventListener('visibilitychange',checkTime)
}
function lab(){
 data=fresh();alternate=null;classic=false;list=rounds;start(0)
 $('budget').hidden=false;$('budget').textContent='Próba rodzica'
 function tryRound(i,type,legacy=false){
  data=fresh();classic=legacy;list=legacy?chapters:rounds;data.best=list.length-1
  if(!legacy)data.routes={[i]:type}
  start(i)
 }
 const rows=rounds.map((r,i)=>[(1+(i>>1))+'.'+(1+i%2)+' · '+r[1]+' · '+names[Number(itinerary[i])],()=>{
  modal('select','Próba · '+caption(i),r[1],'Oryginalna plansza lub wybrany tryb z pytaniami tej rundy.',[
   ['Otwórz planszę',()=>tryRound(i,Number(itinerary[i])),'primary'],
   ...names.map((n,k)=>[n,()=>tryRound(i,k)]),['Wróć',lab]])
 }])
 modal('lab','Rodzic · bez zapisu','Wybierz planszę','Każda próba zaczyna się od nowa. Wyjście zamyka podgląd.',[
  ['Zakończ próbę',leave,'primary'],...rows,...chapters.map((r,i)=>['Klasyczna '+(i+1)+' · '+r[1],()=>tryRound(i,0,true)])])
}
