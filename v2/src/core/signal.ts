export const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export const codes=[
 '.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..',
 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu',
 [...alphabet].map(x=>x.charCodeAt(0).toString(2).padStart(8,'0')).join(' '),
 '1 12 14 145 15 124 1245 125 24 245 13 123 134 1345 135 1234 12345 1235 234 2345 136 1236 2456 1346 13456 1356'
].map(x=>x.split(' '))
export const worlds=['Ostatnia latarnia','Wieża kontroli','Wnętrze komputera','Miasto dotyku','BLACKOUT']
export const names=['Morse','NATO','Bity','Braille']
export const key='signal-v1'
export const fresh=()=>({v:1,best:0,rounds:{} as Record<number,number>,stats:{} as Record<string,number[]>})
export type Save=ReturnType<typeof fresh>
export function code(w:number,x:string){
 if(w===2&&/^\d+$/.test(x))return Number(x).toString(2).padStart(8,'0')
 return codes[w][alphabet.indexOf(x)]
}
export function encode(w:number,text:string){
 return text.trim().toUpperCase().split(/ +/).map(s=>[...s].map(x=>code(w,x)).join(' ')).join(' / ')
}
// Kolejne pakiety wprowadzają litery, potem sygnały całych słów.
const plans=[
 ['Pierwsze błyski|ETTE ETT TEET','Sygnał z morza|SOS OSO SOS','Boja na fali|ANIM MANA MINA','Kod kutra|KURD KRA KURS','Remont lampy|GLWP PORT LUPA','Mgła na cyplu|BFHV FALA BRZEG','Daleki nadajnik|CJQXYZ CYKL JAZ','Echo burzy|SZTORM WIATR MASZT','Kierunek powrotu|ZATOKA LATARNIA DOM','Ratunek na wyspie|SOS WYSPA PORT SOS'],
 ['Próba mikrofonu|ABC CAB BAC','Kontrola pasa|DEF FED EDA','Identyfikacja|GHI HIGH GIGA','Łączność z załogą|JKL KAJ LAJK','Zgubiony znak|MNO MONO OKNO','Trasa lotu|PQR PORT ROPA','Radio w chmurach|STU START USTA','Zakłócenia|VWX XWV WARTA','Drugi kanał|YZ ZNAK ZARYS','Lotnisko działa|RADAR PILOT PAS START'],
 ['Lampki 1 i 2|0 1 2 3 2 0 3 1','Włącz czwórkę|4 5 6 7 3 6 5 7','Most ośmiu|8 9 10 12 13 14 11 15','Pięć bitów|16 18 21 24 31 27 19 30','Rejestr pamięci|32 33 37 44 48 59 63 50','Zasilanie rdzenia|64 66 75 82 96 107 120 127','Pełny bajt|128 129 144 160 193 204 240 255','Litery ASCII|ABC DOM KOD','Robot na trasie|P L P P L L P L P P','Restart sieci|BIT BAJT RESET ONLINE'],
 ['Pierwszy punkt|ABC CAB ABA','Oznaczenia drzwi|DEF FADE CAFE','Przystanek|GHI GIGA IG','Wejście do metra|JKL KIJ LAJK','Sala muzeum|MNO OKNO MONA','Kierunek parku|PQR PARK POMPA','Panel windy|STU STOP MOST','Oznakuj wyjście|VWX WODA WITAJ','Ulica nad rzeką|YZ ZAMEK RYNEK','Miasto dostępne|WINDA METRO PARK DOM'],
 ['Zanik zasilania|SOS SEKTOR B','Numer stacji|2 4 8 16 32 42','Znajdź terminal|HALA B PANEL','Przekaż hasło|ISKRA START','Przywróć światło|SOS 42 PANEL START']
]
export const missions=plans.flatMap((rows,world)=>rows.map((row,i)=>{
 const [title,line]=row.split('|')
 const tasks=line.split(' ').flatMap((word,j)=>{
  const w=world<4?world:[0,2,3,1,[0,2,3,1][j]][i]
  return (/^\d+$/.test(word)?[word]:[...word]).map((x,k)=>({
   w,x,read:world===4?(i===4?j%2===0:i<3):world===2&&i===8?true:(j+k+i)%2===1,
   bits:world===2&&i<6?i+2:8,robot:world===2&&i===8,word,j,k
  }))
 })
 return {title,world,tasks}
}))
export type Task=typeof missions[number]['tasks'][number]
export function answer(t:Task){return t.read?t.x:code(t.w,t.x).slice(-t.bits)}
export function record(save:Save,t:Task,correct:boolean){
 const stat=save.stats[t.w+'-'+t.x]??=[0,0,0]
 stat[correct?0:1]++
 stat[2]=correct?stat[2]+1:0
}
export function report(save:Save,w:number){
 const rows=Object.entries(save.stats).filter(([id])=>id.startsWith(w+'-'))
 const total=rows.reduce((n,[,s])=>n+s[0]+s[1],0)
 const ok=rows.reduce((n,[,s])=>n+s[0],0)
 return names[w]+' · '+ok+'/'+total+' trafień · do powtórki: '+(rows.filter(([,s])=>s[1]&&s[2]<2).map(([id])=>id.slice(2)).join(', ')||'—')
}
