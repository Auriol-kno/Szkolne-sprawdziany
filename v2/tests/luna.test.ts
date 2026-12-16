import {test,expect} from 'bun:test'
import {calendar,stamp,polish,events,moon,phaseIndex,hour,day} from '../src/core/luna'
import {project} from '../src/night'
import {lines,points} from '../content/night'
import {lore,places,phenomena} from '../content/luna'
test('Kalendarz polski – pełnia wigilijna i wschód oraz zachód w Warszawie',()=>{
 const list=calendar(2026),x=list.at(-1)!
 expect(list.length).toBe(13)
 expect(stamp(x.t)).toBe('2026-12-24T02:28')
 expect(stamp(list.find(x=>x.blue)!.t)).toContain('2026-05-31')
 const e=events(x.t,'Warszawa')
 expect(e.rise).toContain('15:33');expect(e.set).toContain('08:34')
 expect(moon(x.t).lit).toBeGreaterThan(.997)
 expect(moon(x.t).p).toBe(4)
})
test('Czas polski niezależny od systemu, zmiana czasu',()=>{
 expect(polish('2026-03-29T04:30')-polish('2026-03-29T01:30')).toBe(2*hour)
 expect(polish('2026-10-25T04:30')-polish('2026-10-25T01:30')).toBe(4*hour)
 for(const x of ['2026-12-24T02:28','2026-06-30T01:57'])expect(stamp(polish(x))).toBe(x)
})
test('Fazy, nazwy i kolejność przez 100 lat',()=>{
 for(let y=2000;y<=2099;y++){
  const xs=calendar(y)
  expect([12,13]).toContain(xs.length)
  const i=xs.findIndex(x=>x.name===12)
  expect(xs[i+1].name).toBe(13)
  for(const [j,x] of xs.entries()){
   expect(lore[x.name].length).toBe(6)
   if(j)expect((x.t-xs[j-1].t)/day).toBeWithin(29,30)
  }
 }
 for(let i=0;i<8;i++)expect(phaseIndex(i*45)).toBe(i)
})
test('Atlas i niebo – pozycje i kierunki',()=>{
 expect(Object.keys(lines).length).toBe(26)
 expect(points.length).toBeGreaterThan(2500)
 expect(places.length).toBe(24)
 expect(phenomena.length).toBe(10)
 for(const [,a,b] of places){expect(Math.abs(a)).toBeLessThanOrEqual(90);expect(Math.abs(b)).toBeLessThanOrEqual(180)}
 const w=project(polish('2026-01-15T21:00'),'Warszawa')
 const n=w(37.955,89.264)
 expect(n.altitude).toBeWithin(51,54)
 expect(Math.min(n.azimuth,360-n.azimuth)).toBeLessThan(2)
 expect(w(101.287,-16.716).altitude).toBeGreaterThan(10)
 expect(project(polish('2026-07-15T23:00'),'Warszawa')(101.287,-16.716).altitude).toBeLessThan(0)
})
