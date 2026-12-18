import {test, expect} from 'bun:test';
import {account, BUDGET, webOnly} from '../src/infra/webTime';
import {MemoryKV,scopedKV,setKV} from '../src/infra/storage';
import {emptyProfile} from '../src/infra/install';

const t=new Date(2026,11,18,10).getTime();
test('15 minut łącznie, bez podwójnego naliczania w kartach i bez czasu w tle',()=>{
  const store=new MemoryKV();
  expect(account(store,t,t+60000)).toBe(840000);
  expect(account(store,t+1000,t+61000)).toBe(839000);
  expect(account(store,t+120000,t+120000)).toBe(839000);
  expect(account(store,t+120000,t+960000)).toBe(0);
  expect(account(store,t+960001,t+960001)).toBe(0);
});
test('lokalna północ odnawia budżet, demo zachowuje osobne postępy',()=>{
  const store=new MemoryKV(),demo=scopedKV(store,'ku-demo:');
  demo.setItem('result','7');
  expect(account(store,t,t+BUDGET)).toBe(0);
  setKV(store);
  try{expect(emptyProfile()).toBe(true)}finally{setKV(null)}
  store.setItem('result','3');
  const next=new Date(2026,11,19).getTime();
  expect(account(store,next-500,next+500)).toBe(BUDGET-500);
  expect(scopedKV(store,'ku-demo:').getItem('result')).toBe('7');
  expect(demo.length).toBe(1);
  expect(store.getItem('result')).toBe('3');
});
test('limit działa tylko w przeglądarce',()=>{
  expect(webOnly('https:')).toBe(true);
  expect(webOnly('http:')).toBe(true);
  expect(webOnly('capacitor:')).toBe(false);
  expect(webOnly('https:',{getPlatform:()=> 'ios'})).toBe(false);
  expect(webOnly('http:',{isNativePlatform:()=>true})).toBe(false);
});
