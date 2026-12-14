const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(require('path').join(__dirname,'../../app/chrono',file),'utf8')
function run(easy){
const nodes={},node=()=>({dataset:{},style:{},children:[],appendChild(b){this.children.push(b)},querySelectorAll(){return[]},classList:{toggle(){}},getContext(){return new Proxy({},{get:()=>()=>({addColorStop(){}})})}})
const localStorage={getItem(){return this.value},setItem(k,v){this.value=v}}
let env={assert,console,localStorage,devicePixelRatio:1,innerWidth:812,innerHeight:375,Image:class {},addEventListener(){},requestAnimationFrame(){},document:{getElementById:id=>nodes[id]??=node(),createElement:node,querySelector:node},easy,onkeydown:null,onkeyup:null,onblur:null}
env.window=env;env.parent=env;vm.createContext(env)
for(const src of [read('story.js'),read('adventure.js'),read('challenge.js'),read('motion.js'),read('index.html').split('<script>')[1].split('</script>')[0]])vm.runInContext(src,env)
vm.runInContext(`
for(let l=0;l<7;l++)for(let i=0;i<6;i++){assert.equal(puzzleId(l,i),l*3+Math.floor(i/2)+(i%2?0:21));let opts=questionAt(l,i)[2].split("|");assert.equal(new Set(opts).size,opts.length)}
data.loot[0]=[true,true];assert.equal(score(),500);data.loot=[];data.friends=["1-1","1-2","1-3","1-4","1-gate"];assert.equal(goal(1).done,false);data.friends.push("1-5");assert.equal(score(),800);data.friends=[]
data.easy=easy;data.race=easy
for(let l=0;l<7;l++){
 start(l);resume();frame();console.log('robots',bots.filter(a=>a.kind<2).length,'hazards',bots.filter(a=>[2,3].includes(a.kind)).length)
 let jumps=0,falls=0
 const route=blocks.filter(b=>!b[4])
 for(let t=0;t<40000;t++){
  if(mode==='puzzle'){
    const i=checkpoint
    data=JSON.parse(localStorage.getItem(key));start();assert.equal(mode,'puzzle')
    const q=questionAt(level,i),items=q[2].split('|'),bs=$('actions').children.slice(-items.length-1)
    bs.find(b=>b.textContent===items[1]).onclick()
    assert.equal(mode,'puzzle')
    for(let s of q[4]?items:[items[0]])bs.find(b=>b.textContent===s).onclick()
    assert.equal(mode,'result');resume()
  }
  if(mode==='end'||mode==='clear')break
  held.set(1,'right');held.set(2,'pulse')
  let b=hero.floor,next=route.find(v=>v[0]>hero.x+10)
  if(next&&next[0]-hero.x<80&&next[3]!=null&&next[3]<2&&next[3]!==age)press('shift')
  if(b&&hero.x>b[1]-36&&next&&(next[0]>b[1]||next[2]<b[2])){press('jump');jumps++}
  if(!b&&hero.vy>280&&extraJump&&hero.y>320&&(!next||next[0]-hero.x<90))press('jump')
  let x=hero.x;step(1/120)
  if(hero.x<x-200&&++falls>2)throw Error('fall '+l+' '+x)
 }
 frame();console.log(l,finish,jumps,mode,hero.x);assert.ok(mode==='end'||mode==='clear')
}
assert.equal(data.friends.filter(a=>a.endsWith('gate')).length,7)
assert.equal(data.done.length,42)
assert.equal(new Set(data.friends).size,data.friends.length)
$('nick').value='Kot<script>';record();assert.equal(data.rank[0][0],'Kotscript')
start();assert.equal(mode,'end');assert.equal(data.rank.length,1)
start(0,true);resume();hero.x=175;age=1;elapsed=12;pause();start()
assert.equal(hero.x,175);assert.equal(elapsed,12);assert.equal(age,1);assert.equal(mode,'pause');assert.equal(data.won,true)
assert.equal(word(),'P O W R Ó T')
assert.equal(data.best,6)
assert.equal(JSON.parse(localStorage.getItem(key)).won,true)
start(0,true);resume();drops=3;pause()
$('actions').children.at(-1).onclick()
assert.equal(checkpoint,0)
assert.equal(mode,'play')
`,env)
}
run(true);run(false)
