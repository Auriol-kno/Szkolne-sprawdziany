import {useState,useEffect} from 'react'
import {ParentConfirm} from './parentGames'
import {verifier} from './infra/bonus'
import {WEB_URL} from './infra/flags'
import {qrSvg} from './core/qr'
export function WebParent(){
 const [ask,toggle]=useState(false),[code,show]=useState(''),[link,setLink]=useState(''),[error,warn]=useState('')
 useEffect(()=>{if(!code)return
  const hide=()=>{show('');setLink('')}
  const id=setTimeout(hide,120000)
  return ()=>clearTimeout(id)
 },[code])
 async function unlock(){
  toggle(false)
  try{
   const key='ku-parent-web-device'
   let pin=localStorage.getItem(key)
   if(!pin){
    pin=Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v%32]).join('')
    localStorage.setItem(key,pin)
   }
   const digest=await verifier(pin)
   setLink(WEB_URL+'?demo=1#ku30='+digest)
   show(pin.match(/.{4}/g)!.join('-'))
  }catch{warn('Nie udało się odczytać kodu na tym urządzeniu.')}
 }
 return <section className="gr-card parent-confirm"><h3>Wersja web · dodatkowe 30 min</h3>
 <p>Raz dziennie po 15 minutach. Przy pierwszym użyciu otwórz link w przeglądarce dziecka. Kod wpisuje rodzic po wyczerpaniu limitu.</p>
 {error&&<p role="alert">{error}</p>}
 {code?<><div className="pair-qr" dangerouslySetInnerHTML={{__html:qrSvg(link,{label:'Połącz przeglądarkę'})}}/>
 <input readOnly aria-label="Link do połączenia" onFocus={(e:any)=>e.currentTarget.select()} value={link}/>
 <p>Kod tego urządzenia · ukryje się za 2 min</p><strong>{code}</strong>
 <button className="soft" onClick={()=>{show('');setLink('')}}>Ukryj kod</button></>:ask?<ParentConfirm label="Pokaż kod" cancel={()=>toggle(false)} commit={unlock}/>:<button className="soft" onClick={()=>toggle(true)}>Pokaż kod rodzica</button>}</section>
}
