import {kv,type KV} from '../infra/storage'
export const limitKey=(id:string)=>id+'-minutes'
export function dailyTime(id:string,delta=0,store:KV=kv,date=new Date()){
  const day=[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-')
  const key=id+'-spent'
  const raw=store.getItem(limitKey(id))
  const previous=JSON.parse(store.getItem(key)||'{}')
  const used=(previous.day===day?Number(previous.used):0)+Math.max(0,delta)
  if(!Number.isFinite(used)||used<0||raw!==null&&!/^\d{1,4}$/.test(raw))throw Error('Nie można odczytać czasu gry')
  if(delta>0)store.setItem(key,JSON.stringify({day,used}))
  return {used,remaining:raw===null?Infinity:Math.max(0,Number(raw)*60000-used)}
}
export const gameClock=(subject:string,chapter:string,game:string)=>'play:'+subject+'/'+chapter+'/'+game
