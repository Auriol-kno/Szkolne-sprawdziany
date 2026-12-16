import {Body,Observer,Equator,Horizon,Illumination,Libration,MoonPhase,SearchMoonPhase,SearchRiseSet,Seasons,SearchLunarApsis} from 'astronomy-engine'
export const cities:Record<string,number[]>={
 Warszawa:[52.23,21.01],Białystok:[53.13,23.16],Bydgoszcz:[53.12,18],Gdańsk:[54.35,18.65],Katowice:[50.26,19.02],Kielce:[50.87,20.63],Kraków:[50.06,19.94],Lublin:[51.25,22.57],Łódź:[51.76,19.46],Olsztyn:[53.78,20.48],Opole:[50.67,17.92],Poznań:[52.41,16.93],Rzeszów:[50.04,22],Szczecin:[53.43,14.55],Toruń:[53.01,18.61],Wrocław:[51.11,17.04],'Zielona Góra':[51.94,15.51],Zakopane:[49.3,19.95],Suwałki:[54.11,22.93],Ustrzyki:[49.43,22.59]}
export function site(city:string){const [lat,lon]=cities[city];return new Observer(lat,lon,0)}
export const hour=3600000,day=24*hour,rad=Math.PI/180
const local=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
export const stamp=(t:number)=>local.format(t).replace(' ','T')
export function polish(s:string){
 const t=Date.parse(s+':00Z')
 let u=t
 for(let i=0;i<3;i++)u+=t-Date.parse(stamp(u)+':00Z')
 return u
}
export const fmt=(t:number)=>new Intl.DateTimeFormat('pl-PL',{timeZone:'Europe/Warsaw',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(t)
export const yearOf=(t:number)=>Number(stamp(t).slice(0,4))
export const phaseNames=['Nów','Przybywający sierp','Pierwsza kwadra','Przybywa do pełni','Pełnia','Ubywa po pełni','Ostatnia kwadra','Ubywający sierp']
export const phaseTips=['Zwykle niewidoczny.','Po zachodzie Słońca.','Po południu i wieczorem.','Wieczorem i w pierwszej części nocy.','Od zachodu Słońca do poranka.','Późnym wieczorem i nad ranem.','Po północy i rano.','Przed wschodem Słońca.']
export const phaseIndex=(angle:number)=>Math.floor((angle+2)/90)*2%8+(angle%90>=2&&angle%90<88?1:0)
export function calendar(y:number){
 const start=polish(y+'-01-01T00:00')
 const times:number[]=[]
 for(let t=start;;){
  const next=SearchMoonPhase(180,new Date(t),32)!.date.getTime()
  if(yearOf(next)>y)break
  times.push(next);t=next+26*day
 }
 const equinox=Seasons(y).sep_equinox.date.getTime()
 const harvest=times.reduce((a,b)=>Math.abs(a-equinox)<Math.abs(b-equinox)?a:b)
 const hunter=times[times.indexOf(harvest)+1]
 return times.map((t,i)=>{
  const m=+stamp(t).slice(5,7)-1
  const blue=i>0&&stamp(times[i-1]).slice(0,7)===stamp(t).slice(0,7)
  const name=t===harvest?12:t===hunter?13:blue?14:m
  return {t,m,blue,name}
 })
}
export function position(t:number,o:Observer,body=Body.Moon){
 const d=new Date(t),eq=Equator(body,d,o,true,true)
 return Horizon(d,o,eq.ra,eq.dec,'normal')
}
export function direction(az:number){
 return ['N','NE','E','SE','S','SW','W','NW'][Math.round(az/45)%8]+' '+Math.round(az)%360+'°'
}
export function moon(t:number){
 const d=new Date(t),a=MoonPhase(d),lib=Libration(d)
 return {a,lib,p:phaseIndex(a),lit:Illumination(Body.Moon,d).phase_fraction}
}
export function events(t:number,city:string){
 const o=site(city),date=stamp(t).slice(0,10)
 const start=polish(date+'T00:00')
 function crossing(dir:number){
  const v=SearchRiseSet(Body.Moon,o,dir,new Date(start),1.2)?.date.getTime()
  return v&&stamp(v).startsWith(date)?fmt(v)+' · '+direction(position(v,o).azimuth):'Brak tego dnia'
 }
 let best=0,alt=0
 for(let i=0;i<=24;i++){
  const u=polish(date+'T16:00')+i*hour/4
  const h=position(u,o).altitude
  if(h>alt&&position(u,o,Body.Sun).altitude< -4){alt=h;best=u}
 }
 const at=(a:number)=>SearchMoonPhase(a,new Date(t+1000),32)!.date.getTime()
 return {rise:crossing(1),set:crossing(-1),best:best?fmt(best)+' · '+direction(position(best,o).azimuth)+' · '+Math.round(alt)+'° nad horyzontem':'Brak dogodnego okna między 16 a 22.',full:at(180),newMoon:at(0),apsis:SearchLunarApsis(new Date(t))}
}
