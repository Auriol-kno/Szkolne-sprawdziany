import type {KV} from './storage'
// Local entitlement, separate from learning data and family backups.
export const BONUS='ku-web-plus-v1', PAIR='ku-web-pair-v1', OPEN='ku-web-open-v1'
// Stały kod właściciela: zdejmuje dzienny limit wersji web do północy, bez parowania. Limity gier od rodzica działają dalej.
// Kod jest w publicznym repozytorium, więc to wygoda, a nie zabezpieczenie.
export const OPEN_CODE='00000'
export function dayKey(now:number){
 const d=new Date(now)
 return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
}
export async function verifier(code:string){
 const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ku-web-30/'+code))
 return Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,'0')).join('')
}
export function pair(store:KV,hash:string){
 if(!/^#ku30=[a-f0-9]{64}$/.test(hash))return false
 store.setItem(PAIR,hash.slice(6))
 return true
}
export const isOpen=(store:KV,now:number)=>store.getItem(OPEN)===dayKey(now)
export function openDay(store:KV,value:string,now:number){
 if(value.trim()!==OPEN_CODE)return false
 store.setItem(OPEN,dayKey(now))
 return true
}
export async function redeem(store:KV,value:string,now:number){
 const code=value.replace(/[ -]/g,'').toUpperCase()
 if(!/^[A-Z2-9]{12}$/.test(code)||store.getItem(BONUS)===dayKey(now))return false
 const proof=await verifier(code)
 if(proof!==store.getItem(PAIR))return false
 store.setItem(BONUS,dayKey(now))
 return true
}
