import {cases,numbers,families} from './kurier'
// M D C B N Ms W, liczba pojedyncza i mnoga. Formy wpisane jawnie.
const rows=[
'0 kot kota kotu kota kotem kocie kocie koty kotów kotom koty kotami kotach koty',
'1 sowa sowy sowie sowę sową sowie sowo sowy sów sowom sowy sowami sowach sowy',
'2 dziecko dziecka dziecku dziecko dzieckiem dziecku dziecko dzieci dzieci dzieciom dzieci dziećmi dzieciach dzieci',
'0 pies psa psu psa psem psie psie psy psów psom psy psami psach psy',
'1 ryba ryby rybie rybę rybą rybie rybo ryby ryb rybom ryby rybami rybach ryby',
'2 źrebię źrebięcia źrebięciu źrebię źrebięciem źrebięciu źrebię źrebięta źrebiąt źrebiętom źrebięta źrebiętami źrebiętach źrebięta',
'1 droga drogi drodze drogę drogą drodze drogo drogi dróg drogom drogi drogami drogach drogi',
'2 okno okna oknu okno oknem oknie okno okna okien oknom okna oknami oknach okna',
'0 dom domu domowi dom domem domu domu domy domów domom domy domami domach domy',
'1 książka książki książce książkę książką książce książko książki książek książkom książki książkami książkach książki',
'2 pole pola polu pole polem polu pole pola pól polom pola polami polach pola',
'0 uczeń ucznia uczniowi ucznia uczniem uczniu uczniu uczniowie uczniów uczniom uczniów uczniami uczniach uczniowie',
'1 noc nocy nocy noc nocą nocy nocy noce nocy nocom noce nocami nocach noce',
'2 imię imienia imieniu imię imieniem imieniu imię imiona imion imionom imiona imionami imionach imiona',
'0 stół stołu stołowi stół stołem stole stole stoły stołów stołom stoły stołami stołach stoły'
].map(x=>x.split(' '))
export const loads=[
 ['Co nazywa miejsce?','port','daleko','płynąć'],['Co nazywa osobę?','lekarz','leczyć','zdrowy'],
 ['Co nazywa zjawisko?','śnieg','pada','biało'],['Co nazywa zwierzę?','żółw','powoli','idzie'],
 ['Co nazywa roślinę?','dąb','rośnie','wysoki'],['Co nazywa czynność?','czytanie','czytam','czytaj'],
 ['Co nazywa uczucie?','smutek','smutno','smutny'],['Co nazywa przedmiot?','kubek','pije','gorący']]
export const tables=rows.slice(6,10).map((r,i)=>i===3?r.slice(8):r.slice(1,8))
const frames=['Na zdjęciu jest [@].','Nie widzę [@].','Przyglądam się [@].','Widzę [@].','Idę z [@].','Opowiadam o [@].','Witaj, [@]!']
export const deliveries:[string,string,number,number,string][]=rows.slice(0,6).flatMap(([g,base,...rest],i)=>frames.map((line,k):[string,string,number,number,string]=>{
 const pl=i%2,word=[base,...rest][k+7*pl]
 return [line.replace('jest',pl?'są':'jest').replace('Witaj,',pl?'Witajcie,':'Witaj,').replace('@',word),['ten','ta','to'][+g]+' '+base,k,pl,cases[k][1]]
}))
export const practice=rows.flatMap(([g,...forms],i)=>{
 const items=forms.map((answer,j)=>{
  const opts=[answer,...Array.from(new Set(forms)).filter(x=>x!==answer).slice(0,2)]
  opts.unshift(...opts.splice(3-(i+j)%3))
  const text='Odmień „'+forms[0]+'”. '+cases[j%7][0]+', liczba '+numbers[Number(j>=7)]+'.'
  return {text,opts,ok:[opts.indexOf(answer)],ex:cases[j%7][1]+' Właściwa forma to „'+answer+'”.',level:1+(j%5)}
 })
 if(i<12)items.push({text:'Jaki rodzaj ma wyraz „'+forms[0]+'” w liczbie pojedynczej?',opts:families,ok:[+g],ex:['Ten','Ta','To'][+g]+' '+forms[0]+' – rodzaj '+families[+g]+'.',level:1})
 return items
})
