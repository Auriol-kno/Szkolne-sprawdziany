import { kv } from './infra/storage';
export type Language='system'|'pl'|'en';
const key='klasaup-language';
export function language():Language{
  try{const v=kv.getItem(key);if(v==='pl'||v==='en')return v;}catch{}
  return 'system';
}
export let english=false;
export function selectLanguage(v:Language,persist=true){
  if(persist)try{kv.setItem(key,v);}catch{}
  english=v==='en'||(v==='system'&&!/^pl\b/i.test(navigator.language));
  document.documentElement.lang=english?'en':'pl';
  const labels=['Today','Schedule','Study','Progress'];
  document.querySelectorAll('#tabbar button span').forEach((el,i)=>el.textContent=english?labels[i]:['Dzisiaj','Plan','Nauka','Postępy'][i]);
  for(const [selector,pl,en] of [['#brand','Strona startowa','Home'],['.gear','Ustawienia','Settings'],['#calb','Kalendarz','Calendar'],['.alb','Budzik','Alarm'],['#nav','Narzędzia','Tools'],['#back','Wstecz','Back'],['#tabbar','Widoki','Navigation']]){
    const el=document.querySelector(selector);if(el){el.setAttribute('aria-label',t(pl,en));el.setAttribute('title',t(pl,en));}
  }
  const back=document.querySelector('#back span');if(back)back.textContent=t('Wstecz','Back');
}
export const t=(pl:string,en:string)=>english?en:pl;
export const locale=()=>t('pl-PL','en-GB');
import {messages} from './messages';
export const ui=(key:keyof typeof messages)=>english?messages[key]:key;
