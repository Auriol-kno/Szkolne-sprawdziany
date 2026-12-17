import {plural} from './core/kit';
import {useState,useRef,useEffect} from 'react';
import {qrEncode} from './core/qr';
import jsQR from 'jsqr';
import {DAYS, PLAN, HOURS,ENDS} from '../content/plan';
import {canUndo,undo,apply,collect,decode,encode,history,nameOf,snapshot,type Schedule,type Club} from './core/classPlan';
function png(code:string){
  const q=qrEncode(code);if(!q)return code;
  const c=document.createElement('canvas'),n=q.size,k=8;
  c.width=c.height=(n+8)*k;
  const g=c.getContext('2d')!;g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.fillStyle='#160f38';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.m[y][x])g.fillRect((x+4)*k,(y+4)*k,k,k);
  return c.toDataURL();
}
async function scan(file:File){
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=url;await img.decode();
    const scale=Math.min(1,2200/Math.max(img.width,img.height));
    const c=document.createElement('canvas');c.width=img.width*scale;c.height=img.height*scale;
    const g=c.getContext('2d')!;g.drawImage(img,0,0,c.width,c.height);
    return jsQR(g.getImageData(0,0,c.width,c.height).data,c.width,c.height)?.data;
  }finally{URL.revokeObjectURL(url);}
}
async function send(data:string,save:boolean){
  const image=data.startsWith('data:image/'),name=image?'KlasaUp.png':'KlasaUp.ku1.txt';
  const cap=(window as any).Capacitor;
  if(cap?.getPlatform?.()==='ios')return cap.nativePromise('SchoolTools','shareSchedule',{data,save});
  const file=new File([image?Uint8Array.from(atob(data.split(',')[1]),x=>x.charCodeAt(0)):data],name,{type:image?'image/png':'text/plain'});
  if(!save&&navigator.canShare?.({files:[file]}))return navigator.share({files:[file]});
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
const dayName=(d:number)=>DAYS[d];
const subjectName=nameOf;
function Review({p}:{p:Schedule}){
  return <div className="stack"><b>{'Plan klasy'} {p.group}</b>
    {DAYS.map((_,d)=><div key={d}><strong>{dayName(d)}</strong>
      {p.bells.map(([start,end],n)=>{
        const old=PLAN[d].find(l=>l[0]===n),next=p.rows.find(r=>r[0]===d&&r[1]===n);
        if(!old&&!next)return null;
        const desc=(a:string,b:string,id:string,r:string)=>a+(b?'–'+b:' (+45 min)')+' · '+subjectName(id)+(r?' · '+r:'');
        const from=old&&desc(HOURS[n],ENDS[n],old[1],old[2]),to=next&&desc(start,end,next[2],next[3]);
        return <div key={n}>{from&&from!==to?<del>− {from}</del>:null}{to?<div>{from!==to?'＋ ':''}{to}</div>:null}</div>;
      })}
      {p.clubs.filter(c=>c[0]===d).map((c,i)=><div key={i}>＋ {c[1]}–{c[2]} · {c[3]}</div>)}</div>)}
  </div>;
}
type Props={welcome?:boolean;done:()=>void;photo:(f:File)=>Promise<void>;allowed:()=>boolean};
export function Smart({welcome,done,photo,allowed}:Props){
  const [msg,message]=useState(''),[busy,wait]=useState(false),[preview,show]=useState<{p:Schedule;before:string;out:boolean}|null>(null);
  const [group,setGroup]=useState(''),[clubs,setClubs]=useState<Club[]>([]),[custom,include]=useState(false),[data,setData]=useState('');
  function reset(){message('');show(null);setData('');}
  async function read(f:File,mode:number){
    reset();wait(true);
    try{
      if(!allowed()||f.size>(mode===4?24000:25000000))throw Error();
      const code=mode===4?await f.text():await scan(f);
      if(code)show({p:decode(code),before:snapshot(),out:false});
      else if(mode>=2&&mode<4)await photo(f);
      else message('Nie znaleziono QR. Jeśli to zdjęcie planu, wybierz import planu.');
    }catch{message('Nie można odczytać obrazu lub kodu. Sprawdź format i rozmiar.');}
    finally{wait(false);}
  }
  const panel=useRef<HTMLDivElement|null>(null);
  const count=PLAN.reduce((sum,d)=>sum+d.length,0);
  const hasCustom=PLAN.some(day=>day.some(l=>l[1].startsWith('c-')));
  useEffect(()=>{
    if(preview||msg)panel.current?.scrollIntoView({block:'start'});
  },[preview,msg]);
  function generate(){
    reset();
    if(!allowed())return;
    try{
      const p=collect(group,clubs,custom);
      setData(png(encode(p)));
      show({p,before:snapshot(),out:true});
    }catch(error){
      const reason=(error as Error).message;
      message(reason==='group'?'Wpisz klasę, np. 4F, lub zostaw pole puste.':
        reason==='club'?'Sprawdź nazwę i godziny zajęć dodatkowych. Koniec musi być później niż początek.':
        reason==='custom'?'Potwierdź poniżej, że nazwy własnych przedmiotów można udostępnić klasie.':
        'Sprawdź godziny lekcji, powtarzające się numery lekcji i nazwy sal w planie.');
    }
  }
  function confirmPlan(){
    if(!preview||preview.out||!allowed())return;
    try{apply(preview.p,preview.before);reset();done();}
    catch{message('Nie zapisano. Sprawdź wolne miejsce, limit przedmiotów i wczytaj plan ponownie.');}
  }
  async function transfer(save:boolean){
    if(!allowed()||!preview?.out||!data)return;
    if(snapshot()!==preview.before){reset();message('Plan się zmienił. Wygeneruj nowy kod.');return;}
    try{await send(data,save);if(save)message('Zapisano obraz kodu QR.');}
    catch(e){if((e as Error).name!=='AbortError')message('Sprawdź dostęp do zdjęć lub spróbuj ponownie.');}
  }
  const labels=['Zeskanuj QR klasy','Wczytaj QR ze zdjęć','Zrób zdjęcie planu','Wybierz zdjęcie planu','Wczytaj plan z pliku'];
  function picker(i:number){
    return <label key={i} className="soft">{labels[i]}
      <input type="file" aria-label={labels[i]} disabled={busy} accept={i===4?'.ku1,.txt,text/plain':'image/*'} capture={i===0||i===2?'environment':undefined}
        onCancel={()=>message('Anulowano. Jeśli aparat się nie otwiera, sprawdź uprawnienia w ustawieniach iOS.')}
        onChange={(e:any)=>{const f=e.target.files?.[0];e.target.value='';if(f)void read(f,i);}}/></label>;
  }
  return <div className="smart stack" ref={panel}>
    <div role="status">{busy?'Odczytywanie…':msg}</div>
    {preview?<>
      {preview.out?<>
        <strong>{preview.p.group?'Plan klasy '+preview.p.group:'Plan lekcji'} · {preview.p.rows.length} {plural(preview.p.rows.length,'lekcja','lekcje','lekcji')}</strong>
        {data.startsWith('KU1:')?<p>Plan jest za duży na QR. Udostępnij plik, który inni otworzą przez „Wczytaj plan z pliku”.</p>:<>
          <img alt="Kod QR planu lekcji" src={data}/>
          <p className="note">Na drugim telefonie wybierz „Zeskanuj QR klasy”. Możesz też wysłać obraz do grupy klasowej.</p>
          <button className="primary" onClick={()=>transfer(false)}>Udostępnij kod QR</button>
          <button className="soft" onClick={()=>transfer(true)}>Zapisz obraz QR</button>
        </>}
        {data.startsWith('KU1:')?<button className="primary" onClick={()=>transfer(false)}>Udostępnij plik planu</button>:null}
        <details><summary>Sprawdź zawartość planu</summary><Review p={preview.p}/></details>
      </>:<>
        <strong>Sprawdź zmiany w planie</strong>
        <Review p={preview.p}/>
        <p>Import zastąpi plan i godziny lekcji. Zachowamy prywatne zajęcia i zapiszemy kopię lokalną.</p>
        <button className="primary" onClick={confirmPlan}>Potwierdź import</button>
      </>}
      <button className="ghost" onClick={reset}>{preview.out?'Wróć':'Anuluj'}</button>
    </>:<>
      {!welcome?<><strong>Mój plan</strong>
        {count?<><button className="primary" disabled={busy} onClick={generate}>Wygeneruj QR mojego planu</button>
          <p className="note">Kod przekazuje plan jednorazowo, bez nauczycieli i prywatnych karteczek. Po zmianie planu wygeneruj nowy kod.</p>
          {hasCustom?<label><input type="checkbox" checked={custom} onChange={()=>include(!custom)}/> Zgadzam się na udostępnienie nazw własnych przedmiotów klasie.</label>:null}
          <details className="qr-options"><summary>Klasa i wspólne zajęcia (opcjonalnie)</summary>
          <label>Oznaczenie klasy<input placeholder="np. 4F" maxLength={14} value={group} onChange={(e:any)=>setGroup(e.target.value)}/></label>
          <p className="note">Dodaj tylko zajęcia dla całej klasy. Puste wpisy pominiemy.</p>
          {clubs.map((c,i)=><div className="stack qr-club" key={i}>
            <label>Nazwa zajęć<input placeholder="np. Koło szachowe" value={c[3]} maxLength={40} onChange={(e:any)=>setClubs(clubs.map((x,j)=>i===j?[x[0],x[1],x[2],e.target.value]:x))}/></label>
            <label>Dzień<select value={c[0]} onChange={(e:any)=>setClubs(clubs.map((x,j)=>i===j?[+e.target.value,x[1],x[2],x[3]]:x))}>{DAYS.map((day,d)=><option value={d} key={d}>{day}</option>)}</select></label>
            {[1,2].map(k=><label key={k}>{k===1?'Od':'Do'}<input type="time" value={c[k]} onChange={(e:any)=>setClubs(clubs.map((x,j)=>j===i?Object.assign([...x] as Club,{[k]:e.target.value}):x))}/></label>)}
            <button className="soft" onClick={()=>setClubs(clubs.filter((_,j)=>i!==j))}>Usuń zajęcia</button></div>)}
          <button className="soft" disabled={clubs.length>=20} onClick={()=>setClubs([...clubs,[0,'15:00','16:00','']])}>+ Wspólne zajęcia</button>
          <button className="primary" disabled={busy} onClick={generate}>Utwórz kod z tymi opcjami</button>
          </details></>:<><p className="note">Plan jest pusty. Wpisz lekcje lub wczytaj plan od innego ucznia.</p>
          <button className="soft" data-act="plan-setup">Uzupełnij plan lekcji</button></>}
      </>:null}
      <strong>Odbierz plan klasy</strong>
      {picker(0)}{picker(1)}
      {!welcome?<details className="qr-other"><summary>Plan ze zdjęcia lub pliku</summary>{picker(2)}{picker(3)}{picker(4)}</details>:null}
    {!welcome&&canUndo()?<button className="ghost" onClick={()=>{
      if(!allowed()||!window.confirm('Przywrócić plan sprzed ostatniego importu?'))return;
      try{undo();done();}catch{message('Nie udało się przywrócić planu.');}
    }}>{'Cofnij ostatni import'}</button>:null}
    {!welcome?<details><summary>{'Historia importowania'}</summary>{history().map(x=><p key={x}>{new Date(x).toLocaleString('pl-PL')}</p>)}</details>:null}
    </>}
  </div>;
}
