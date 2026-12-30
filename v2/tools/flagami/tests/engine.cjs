const fs=require("node:fs"),path=require('node:path'),assert=require("node:assert/strict")
const src=f=>fs.readFileSync(path.join(__dirname,'../src',f),'utf8')
const check=()=>{
 assert.equal(countries.length,50)
 assert.equal(new Set(countries.map(c=>c.id)).size,50)
 assert.equal(new Set(questions.map(q=>q.id)).size,200)
 for(const q of questions){
  assert.equal(new Set(q.wrong.concat(q.answer)).size,3)
  assert.ok(byId[q.country]&&atlas[q.country])
 }
 assert.equal(chooseBot(6,[3],[{i:0,k:'a'},{i:2,k:'a'}]),0)
 assert.equal(chooseBot(6,[3],[{i:0,k:'a'},{i:2,k:'a'}],0),2)
 const pool=new Set()
 for(const l of levels){
  for(let run=0;run<100;run++){
   const g=startRound(l.id,run)
   if(run<4)g.quiz.forEach(id=>pool.add(id))
   assert.equal(g.deck.length,2*l.pairs)
   assert.ok(l.keys.every(k=>g.deck.filter(t=>t===k).length===2))
   while(g.stage==='board'){
    assert.ok(g.moves<400)
    for(let i=0;i<2;i++){
     const ix=chooseBot(g.deck.length,g.deck.map((k,j)=>k in g.taken?j:-1),g.known,g.opened[0])
     assert.ok(openCard(g,ix))
     assert.ok(!openCard(g,ix))
     assert.ok(g.known.length<=l.memory)
    }
    settle(g)
   }
   assert.equal(points(g,0)+points(g,1),l.pairs)
   const p={unlocked:l.id,runs:{},best:{}}
   for(let j=0;j<5;j++){
    prepare(g)
    const q=byQ[g.pending.id]
    assert.ok(g.pending.choices.includes(q.answer))
    answer(g,j<run%6?q.answer:j%2===0?null:q.wrong[0])
    answer(g,q.answer)
    assert.equal(g.answers.length,j+1)
   }
   assert.equal(correct(g),run%6)
   complete(p,g);complete(p,g)
   assert.equal(g.stage,'result')
   assert.equal(p.runs[l.id],1)
   assert.equal(p.unlocked,Math.min(10,l.id+(run%6>=3?1:0)))
   assert.ok(g.deck.includes(winningCard(g)))
  }
 }
 assert.equal(pool.size,200)
 console.log('OK: 1000 rounds, 50 countries, 200 reachable questions, CPU, score and unlock checks')
}
new Function('assert','countries','questions','atlas',src('engine.js')+';('+check.toString()+')()')(assert,...['countries','questions','atlas'].map(k=>JSON.parse(src(k+'.json'))))
