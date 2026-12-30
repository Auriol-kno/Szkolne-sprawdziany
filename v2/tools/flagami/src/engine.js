const levels=['Pierwszy lot','Zachodni szlak','Na północ','Przez góry','Od morza do morza','W stronę Azji','Afrykański szlak','Za Atlantykiem','Przez Andy','Wielki finał'].map((name,i)=>({
 name, id:i+1, pairs:[6,6,6,8,8,8,8,10,10,10][i], sec:[30,28,26,24,22,20,18,16,14,12][i],
 memory:[2,3,4,4,5,6,7,8,9,10][i],accuracy:[.28,.35,.40,.45,.5,.55,.6,.65,.70,.78][i],
 keys:countries.slice(i*5,i*5+5).map(c=>c.id)
}));
const byId=Object.fromEntries(countries.map(c=>[c.id,c]));
const byQ=Object.fromEntries(questions.map(q=>[q.id,q]));
function shuffle(arr){
 const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function startRound(n,run=0){
 const l=levels[n-1],review=n===1?['fr']:shuffle(countries.slice(0,(n-1)*5).map(c=>c.id)).slice(0,l.pairs-5);
 const keys=l.keys.concat(review);
 const kinds=n<=2?['flag','flag','capital','fact','flag']:n<=5?['capital','flag','fact','reverse','capital']:n<=8?['fact','capital','reverse','fact','flag']:['reverse','fact','capital','fact','fact'];
 const cycle=['flag','capital','fact','reverse'];
 const quiz=shuffle(l.keys.map((k,i)=>{
  const base=kinds[(i+Math.floor(run/4))%5];
  return k+'-'+cycle[(cycle.indexOf(base)+run)%4]
 }));
 return {n,deck:shuffle(keys.concat(keys)),turn:0,opened:[],known:[],taken:{},last:[null,null],moves:0,stage:'board',quiz,answers:[],reading:0};
}
// Only observations from visible cards enter memory. No hidden values are passed to chooseBot.
function chooseBot(size,blocked,known,first){
 const free=Array.from({length:size},(_,i)=>i).filter(i=>!blocked.includes(i)&&i!==first);
 const seen=known.filter(a=>free.includes(a.i));
 const fk=known.find(a=>a.i===first)?.k;
 const pair=seen.find(a=>first==null?seen.some(b=>a.i!==b.i&&b.k===a.k):a.k===fk);
 if(pair)return pair.i;
 const unknown=free.filter(i=>!seen.some(a=>a.i===i));
 return shuffle(unknown.length?unknown:free)[0]
}
function openCard(g,i){
 if(g.stage!=='board'||g.opened.length>=2||g.opened.includes(i)||!g.deck[i]||g.deck[i] in g.taken)return false;
 g.opened.push(i);
 g.known=g.known.filter(o=>o.i!==i).concat({i,k:g.deck[i]}).slice(-levels[g.n-1].memory);
 return true
}
function settle(g){
 if(g.opened.length!==2)return;
 const [a,b]=g.opened,k=g.deck[a],hit=k===g.deck[b];
 g.moves++;
 if(hit){
  g.taken[k]=g.turn;g.last[g.turn]=k;g.known=g.known.filter(o=>o.k!==k);
 }else g.turn=1-g.turn;
 g.opened=[];
 if(Object.keys(g.taken).length*2===g.deck.length)g.stage='review';
 return hit
}
function points(g,p){return Object.values(g.taken).filter(t=>t===p).length+2*g.answers.filter(a=>a[p]===byQ[a.id].answer).length}
function correct(g){return g.answers.filter(a=>a[0]===byQ[a.id].answer).length}
function winningCard(g){
 const w=points(g,1)>points(g,0)?1:0;
 return g.last[w]||g.last[1-w]
}
function prepare(g){
 const q=byQ[g.quiz[g.answers.length]],l=levels[g.n-1];
 g.pending={id:q.id,choices:shuffle(q.wrong.concat(q.answer)),bot:Math.random()<l.accuracy?q.answer:shuffle(q.wrong)[0],ms:l.sec*1000};
 g.stage='ask'
}
function answer(g,choice){
 if(g.stage!=='ask'||(choice!==null&&!g.pending.choices.includes(choice)))return;
 g.answers.push({id:g.pending.id,0:choice,1:g.pending.bot});g.pending=null;g.stage='feedback'
}
function complete(progress,g){
 if(g.stage!=='feedback'||g.answers.length!==5)return;
 g.stage='result';const n=g.n;
 progress.runs[n]=(progress.runs[n]||0)+1;
 progress.best[n]=Math.max(progress.best[n]||0,correct(g));
 if(correct(g)>=3)progress.unlocked=Math.min(10,Math.max(progress.unlocked,n+1));
}
