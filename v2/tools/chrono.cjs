const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(require('path').join(__dirname,'../../app/chrono',file),'utf8')
function run(easy){
const nodes={},node=()=>({dataset:{},setAttribute(){},style:{},children:[],appendChild(b){this.children.push(b)},querySelectorAll(){return[]},classList:{toggle(){}},getContext(){return new Proxy({},{get:()=>()=>({addColorStop(){}})})}})
const localStorage={getItem(){return this.value},setItem(k,v){this.value=v}}
let env={assert,console,localStorage,devicePixelRatio:1,innerWidth:812,innerHeight:375,Image:class {},addEventListener(){},requestAnimationFrame(){},document:{getElementById:id=>nodes[id]??=node(),createElement:node,querySelector:node},easy,onkeydown:null,onkeyup:null,onblur:null}
env.window=env;env.parent=env;vm.createContext(env)
for(const src of [read('history.js'),read('journey.js'),read('story.js'),read('adventure.js'),read('challenge.js'),read('motion.js'),read('index.html').split('<script>')[1].split('</script>')[0]])vm.runInContext(src,env)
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
 frame();console.log(l,finish,jumps,mode,hero.x);assert.ok(mode==='end'||mode==='clear')
}
assert.equal(data.friends.filter(a=>a.endsWith('gate')).length,60)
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
$('actions').children.at(-1).onclick()
assert.equal(checkpoint,0)
assert.equal(mode,'puzzle')
assert.equal(data.errors.length,540)
hearts=1;shield=0;assert.equal(wound(),true);assert.equal(hearts,5);assert.equal(checkpoint,0)
assert.equal(wound(),false);assert.equal(data.done.length,540)
data=fresh();alternate={...fresh(),classic:true,best:3,done:[0,1,2],level:2}
start(0);switchCampaign();assert.equal(level,2);assert.equal(list.length,7);assert.equal(solved(0,1),true)
switchCampaign();assert.equal(list.length,60);assert.equal(level,0)
map();assert.equal(mode,'map')
`,env)
}
run(true);run(false)
