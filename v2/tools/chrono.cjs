const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(require('path').join(__dirname,'../../app/chrono',file),'utf8')
function run(easy){
const nodes={},node=()=>({dataset:{},setAttribute(){},style:{},children:[],appendChild(b){this.children.push(b)},querySelectorAll(){return[]},classList:{toggle(){}},getContext(){return new Proxy({},{get:()=>()=>({addColorStop(){}})})}})
const localStorage={getItem(k){return k==='impuls-campaign-v1'?this.value:null},setItem(k,v){this.value=v}}
let env={performance,setInterval(){},assert,console,localStorage,devicePixelRatio:1,innerWidth:812,innerHeight:375,Image:class {},addEventListener(){},requestAnimationFrame(){},document:{addEventListener(){},getElementById:id=>nodes[id]??=node(),createElement:node,querySelector:node},easy,onkeydown:null,onkeyup:null,onblur:null}
env.window=env;env.parent=env;vm.createContext(env)
for(const src of [read('history.js'),read('journey.js'),read('story.js'),read('access.js'),read('adventure.js'),read('challenge.js'),read('expeditions.js'),read('motion.js'),read('index.html').split('<script>')[1].split('</script>')[0]])vm.runInContext(src,env)
vm.runInContext(`
assert.equal(historyBank.length,30)
const prompts=new Set()
for(const [title,bank] of historyBank){
 assert.equal(bank.length,50)
 for(const [name,q,options,hint,order] of bank){
  assert.ok(name&&q&&hint&&options&&!/[<>&]/.test(q+hint+options))
  const o=options.split('|')
  assert.ok(o.every(Boolean)&&o.length>=2&&new Set(o).size===o.length)
  prompts.add(q.toLowerCase())
 }
}
assert.equal(prompts.size,1500)
assert.equal(itinerary.length,60)
for(level=0;level<60;level++)for(let stage=0;stage<10;stage++){const [x,y]=roomKey({stage});assert.equal(mazeFor(stage)[(y-30)/60][(x-40)/60],".")}
assert.ok([...itinerary].every((v,i)=>!i||v!==itinerary[i-1]))
assert.ok(ends.every(l=>routeType(l)===0))
function shop(){
 const m=mission.market,[w,r]=recipes[m.plan]
 const offer=m.wood<w?'Kup drewno':m.rock<r?'Kup kamień':'Buduj'
 $('actions').children.findLast(b=>b.textContent.startsWith(offer)).onclick()
 assert.ok(m.coins>=0)
}
data.easy=easy;data.race=easy
for(let l=0;l<60;l++){
 start(l);resume();frame()
 assert.equal(gates.length,l%2?10:8)
 if(l%2)assert.equal(new Set([...data.cards[l],...data.cards[l-1]]).size,18)
 let jumps=0,falls=0,flag=-1
 const route=blocks.filter(b=>!b[4])
 for(let t=0;t<40000;t++){
  if(mode==='puzzle'){
    const i=checkpoint
    const card=questionAt(level,i);data=JSON.parse(localStorage.getItem(key));start();assert.equal(card,questionAt(level,i));assert.equal(mode,'puzzle')
    const q=questionAt(level,i),items=q[2].split('|'),bs=$('actions').children.slice(-items.length-1)
    bs.find(b=>b.textContent===items[1]).onclick()
    assert.equal(mode,'puzzle')
    for(let s of q[4]?items:[items[0]])bs.find(b=>b.textContent===s).onclick()
    assert.equal(mode,'result');resume()
  }
  if(mode==='end'||mode==='clear')break
  if(mode==='city'){
   const a=mission
   const need=a.stage===a.buildings.length*2+2
   if(need){shop();continue}
   const offer='Zdobądź'
   assert.equal(data.best,l)
   $('actions').children.findLast(b=>b.textContent.startsWith(offer)).onclick()
   continue
  }
  if(mode==='upgrade'){$('actions').children.at(-1).onclick();continue}
  if(mode==='secret'){$('actions').children.at(-1).onclick();continue}
  if(mission){
   const a=mission
   assert.equal(mode,'play')
   if(a.type===6){
    const {marks,pace}=beatTrack(a)
    if(marks.some(h=>Math.abs(h.x+h.width/2-pace*.415-140-a.travel)<2)&&!a.flight)press('jump')
    step(1/120);assert.ok(a.failures===0);continue
   }
   let [u,v]=a.target
   if(a.type===2){
    // Find a walkable path through the maze, without teleporting the player.
    const dest=a.key?a.target:roomKey(a)
    const paths=[[dest]],seen=new Set()
    while(paths.length){
     const path=paths.shift(),[x,y]=path[0]
     if(seen.has(x+','+y))continue
     seen.add(x+','+y)
     if(Math.hypot(x-a.x,y-a.y)<32){[u,v]=path[1]||path[0];break}
     for(const [i,j] of [[60,0],[-60,0],[0,60],[0,-60]])
      if(grid[(y+j-30)/60]?.[(x+i-40)/60]==='.')paths.push([[x+i,y+j],...path])
    }
    if(Math.abs(u-a.x)>15&&Math.abs(v-a.y)>15){
      if(Math.abs(a.x-40-Math.round((a.x-40)/60)*60)<15)u=a.x
      else v=a.y
    }
   }
   axis=clamp((u-a.x)/12,-1,1);vertical=clamp((v-a.y)/12,-1,1)
   held.set(2,'pulse');step(1/120)
   if(t===39999)throw Error([level,mode,a.x,a.y,u,v,checkpoint].join(' '))
   continue
  }
  if(hero.x>finish-200&&bots.at(-1).hp&&wave().t>.29&&wave().t<.32&&hero.floor)press('jump')
  held.set(1,'right');held.set(2,'pulse')
  let b=hero.floor,next=route.find(v=>v[0]>hero.x+10)
  if(next&&next[0]-hero.x<80&&next[3]!=null&&next[3]<2&&next[3]!==age)press('shift')
  if(b&&hero.x>b[1]-36&&next&&(next[0]>b[1]||next[2]<b[2])){press('jump');jumps++}
  if(!b&&hero.vy>280&&extraJump&&hero.y>320&&(!next||next[0]-hero.x<90))press('jump')
  let x=hero.x;step(1/120)
  if(flag!==checkpoint){flag=checkpoint;falls=0}
  if(hero.x<x-200&&++falls>3)throw Error('fall '+l+' '+x)
 }
 if(mission?.type===4)assert.equal(data.cities[l].length,gates.length/2)
 frame();console.log(l,finish,jumps,mode,hero.x);assert.ok(mode==='end'||mode==='clear')
}
assert.equal(data.friends.filter(a=>a.endsWith('gate')).length,[...itinerary].filter(n=>n==='0').length)
assert.equal(data.done.length,540)
assert.equal(new Set(data.friends).size,data.friends.length)
$('nick').value='Kot<script>';record();assert.equal(data.rank[0][0],'Kotscript')
start();assert.equal(mode,'end');assert.equal(data.rank.length,1)
start(0,true);resume();hero.x=175;age=1;elapsed=12;pause();start()
assert.equal(hero.x,175);assert.equal(elapsed,12);assert.equal(age,1);assert.equal(mode,'pause');assert.equal(data.won,true)
assert.equal(new Set(data.done).size,540)
assert.equal(data.best,59)
assert.equal(JSON.parse(localStorage.getItem(key)).won,true)
start(0,true);resume();drops=3;pause()
$('actions').children.findLast(b=>b.textContent.includes('Pomoc kruka')).onclick()
assert.equal(checkpoint,0)
assert.equal(mode,'puzzle')
assert.equal(data.errors.length,540)
hearts=1;shield=0;assert.equal(wound(),true);assert.equal(hearts,5);assert.equal(checkpoint,0)
assert.equal(wound(),false);assert.equal(data.done.length,540)
data=fresh();alternate={...fresh(),classic:true,best:3,done:[0,1,2],level:2}
start(0);switchCampaign();assert.equal(level,2);assert.equal(list.length,7);assert.equal(solved(0,1),true)
switchCampaign();assert.equal(list.length,60);assert.equal(level,0)
map();assert.equal(mode,'map')
// Migracja niezakończonej platformówki 1.0.9 i powtórka w nowym trybie.
data=fresh();alternate=null;data.best=1;data.rounds[1]={...data.rounds[0],x:190,y:357,vx:0,vy:0,age:0,face:1,floor:0,elapsed:12,broken:[],cool:0,shield:0,drops:0}
start(1);assert.equal(mission,null);assert.equal(hero.x,190)
data=fresh();data.best=1;start(0);travel(1);assert.equal(mode,'fork')
$('actions').children.at(-1).onclick();assert.equal(mission.type,3);save();start();assert.equal(mission.type,3)
start(1,true);resume();assert.equal(mission.type,3)
data=fresh();start(1);resume()
for(let i=0;i<1400;i++)step(1/120)
assert.equal(checkpoint,-1)
data=fresh();start(2);resume();mission.stage=2;resetRoom();mission.room=2;mission.x=700;mission.y=90
step(1/120);assert.equal(mode,'secret');assert.equal(data.secrets[2],true)
const oldScore=score()
const random=Math.random;Math.random=()=>0
for(let round=0;round<2;round++){
 echoGame(2,resume);$('actions').children.at(-2).onclick()
 for(let n=0;n<4;n++)$('actions').children.at(-4).onclick()
 assert.equal(score(),oldScore+200)
}
Math.random=random
data=fresh();data.best=4;start(4);resume()
assert.equal(mode,'city')
for(let i=0;i<8;i++){
 $('actions').children.findLast(b=>b.textContent.startsWith('Zdobądź')).onclick()
 const q=questionAt(4,i),items=q[2].split('|'),bs=$('actions').children.slice(-items.length-1)
 for(let s of q[4]?items:[items[0]])bs.find(b=>b.textContent===s).onclick()
 resume();pause();data=JSON.parse(localStorage.getItem(key));start();resume()
 assert.equal(data.best,4)
 if(i%2)for(let k=0;k<5&&mission.buildings.length<=(i>>1);k++)shop()
}
assert.equal(mode,'clear');assert.equal(data.best,5);assert.equal(data.cities[4].length,4)
$('actions').children.findLast(b=>b.textContent==='Dalej →').onclick()
assert.equal(level,5);assert.equal(mission.type,5)
// Limit, pauza, kolejny dzień i blokada ponownego wejścia.
const ledger=new Map([['chrono-minutes','1'],['chrono-spent',JSON.stringify({day:'yesterday',used:65000})]])
localStorage.getItem=k=>ledger.get(k)??null
localStorage.setItem=(k,v)=>ledger.set(k,v)
resume();checkTime();assert.equal(mode,'play')
lastTick-=2000;checkTime();pause();checkTime()
const paused=ledger.get('chrono-spent')
lastTick-=3000;checkTime();assert.equal(ledger.get('chrono-spent'),paused)
resume();checkTime();lastTick-=61000;checkTime()
assert.equal(mode,'locked');resume();assert.equal(mode,'locked')
assert.ok(JSON.parse(ledger.get(key)).rounds[5])
`,env)
}
run(true);run(false)
