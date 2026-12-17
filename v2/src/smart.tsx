import {useState} from 'react';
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
  function generate(){
    reset();
    try{show({p:collect(group,clubs,custom),before:snapshot(),out:true});}
    catch{message('Sprawdź plan, godziny, sale, oznaczenie klasy i zgodę na własne nazwy.');}
  }
  function confirmPlan(){
    if(!preview)return;
    try{
      if(!allowed())throw Error();
      if(preview.out){const code=encode(preview.p);setData(png(code));}
      else{apply(preview.p,preview.before);reset();done();}
    }catch{message('Nie zapisano. Sprawdź wolne miejsce, limit przedmiotów i wczytaj plan ponownie.');}
  }
  const transfer=(save:boolean)=>send(data,save).catch(()=>message('Sprawdź dostęp do zdjęć lub spróbuj ponownie.'));
  const labels=['Skanuj QR aparatem','QR z biblioteki zdjęć','Zrób zdjęcie planu','Plan z biblioteki zdjęć','Wczytaj plik planu'];
  return <div className="smart stack">
    {labels.map((label,i)=>welcome&&i>1?null:<label key={i} className="soft">{label}
      <input type="file" disabled={busy} accept={i===4?'.ku1,.txt,text/plain':'image/*'} capture={i===0||i===2?'environment':undefined}
        onCancel={()=>message('Anulowano. Jeśli aparat się nie otwiera, sprawdź uprawnienia w ustawieniach iOS.')}
        onChange={(e:any)=>{const f=e.target.files?.[0];e.target.value='';if(f)void read(f,i);}}/></label>)}
    {!welcome&&!preview?<details><summary>{'Udostępnij plan klasy'}</summary>
      <p className="note">{'Bez nauczycieli i prywatnych karteczek. Wpisuj wyłącznie informacje dla całej klasy.'}</p>
      <input aria-label={'Klasa'} placeholder={'Klasa (opcjonalnie), np. 4A'} maxLength={5} value={group} onChange={(e:any)=>setGroup(e.target.value)}/>
      {PLAN.some(day=>day.some(l=>l[1].startsWith('c-')))?<label><input type="checkbox" checked={custom} onChange={()=>include(!custom)}/>{'Nazwy własnych przedmiotów są publiczne'}</label>:null}
      {clubs.map((c,i)=><div className="stack" key={i}>
        <select value={c[0]} onChange={(e:any)=>setClubs(clubs.map((x,j)=>i===j?[+e.target.value,x[1],x[2],x[3]]:x))}>{DAYS.map((_,d)=><option value={d} key={d}>{dayName(d)}</option>)}</select>
        {[1,2,3].map(k=><input key={k} type={k===3?'text':'time'} aria-label={[ '','Od','Do','Zajęcia'][k]} value={c[k]} maxLength={40} onChange={(e:any)=>setClubs(clubs.map((x,j)=>j===i?Object.assign([...x] as Club,{[k]:e.target.value}):x))}/>)}
        <button className="soft" onClick={()=>setClubs(clubs.filter((_,j)=>i!==j))}>{'Usuń'}</button></div>)}
      <button className="soft" disabled={clubs.length>=20} onClick={()=>setClubs([...clubs,[0,'15:00','16:00','']])}>{'+ Wspólne zajęcia'}</button>
      <button className="primary" onClick={generate}>{'Podgląd przed udostępnieniem'}</button></details>:null}
    {preview?<><Review p={preview.p}/>
      {!data?<><p>{preview.out?'Upewnij się, że nie ma tu danych prywatnych.':'Zastąpisz plan i dzwonki. Zachowamy prywatne zajęcia i zapiszemy kopię lokalną.'}</p>
        <button className="primary" onClick={confirmPlan}>{preview.out?'Wygeneruj kod QR':'Potwierdź import'}</button></>:<>
        {data.startsWith('KU1:')?<p>{'Plan za duży na QR. Udostępnij plik.'}</p>:<><img alt="QR" src={data}/><button className="soft" onClick={()=>transfer(true)}>{'Zapisz obraz'}</button></>}
        <button className="primary" onClick={()=>transfer(false)}>{'Udostępnij'}</button></>}
      <button className="ghost" onClick={reset}>{'Zamknij'}</button></>:null}
    <div role="status">{busy?'Odczytywanie…':msg}</div>
    {!welcome&&canUndo()?<button className="ghost" onClick={()=>{
      if(!allowed()||!window.confirm('Przywrócić plan sprzed ostatniego importu?'))return;
      try{undo();done();}catch{message('Nie udało się przywrócić planu.');}
    }}>{'Cofnij ostatni import'}</button>:null}
    {!welcome?<details><summary>{'Historia importowania'}</summary>{history().map(x=><p key={x}>{new Date(x).toLocaleString('pl-PL')}</p>)}</details>:null}
  </div>;
}
