import {useEffect,useState} from 'react'
import {dailyTime} from './core/playTime'

function left(id:string,ms=0){
  try{return Math.ceil(dailyTime(id,ms).remaining/1000)}catch{return -1}
}
export function PlayGate({id,children}:{id:string;children?:any}){
  const [seconds,set]=useState(()=>left(id))
  useEffect(()=>{
    let last=performance.now(),active=!document.hidden&&left(id)>0
    function tick(){
      const now=performance.now()
      const rest=left(id,active?now-last:0)
      active=!document.hidden&&rest>0
      last=now
      set(rest)
    }
    const timer=setInterval(tick,500)
    document.addEventListener('visibilitychange',tick)
    window.addEventListener('pagehide',tick)
    return ()=>{
      clearInterval(timer)
      document.removeEventListener('visibilitychange',tick)
      window.removeEventListener('pagehide',tick)
      if(active)left(id,performance.now()-last)
    }
  },[id])
  if(seconds<=0)return <section className="play-closed" role="status"><h2>Przerwa w grze</h2>
    <p>{seconds<0?'Nie udało się odczytać czasu. Sprawdź pamięć urządzenia.':'Dzienny limit tej gry został wykorzystany. Rodzic może zmienić go w panelu.'}</p>
    <button className="soft" data-act="home-go" data-v="games">Wróć do gier</button></section>
  return <>{Number.isFinite(seconds)&&<div className="play-clock">Pozostało {Math.floor(seconds/60)} min {seconds%60} s</div>}{children}</>
}
