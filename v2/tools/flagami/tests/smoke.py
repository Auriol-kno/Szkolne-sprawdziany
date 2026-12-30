from look import url, sync_playwright,os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844))
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('request',lambda r: errors.append(r.url[:70]) if r.url.startswith('http') else None)
 p.set_default_timeout(4500)
 p.add_init_script("""window.delay=window.setTimeout.bind(window);
 window.setTimeout=(f,t,...args)=>delay(f,[700,950].includes(t)?18:t,...args);
 window.tap=a=>{let b=document.querySelector('[data-a="'+a+'"]');if(!b||b.disabled)throw Error(a);b.click()}""")
 p.goto(url)
 E=p.evaluate
 def tap(a):E("a=>tap(a)",a)
 assert p.locator('[data-a=select-2]').is_disabled()
 tap('start');tap('flip-0');tap('flip-0');assert E('g.opened.length===1')
 tap('pause');tap('route');p.reload();tap('start');assert E('g.opened.length===1')
 E("tap('flip-'+g.deck.findIndex(k=>k!==g.deck[0]))")
 p.wait_for_function('g.turn===0&&g.moves>=2&&g.opened.length===0')
 assert E('valid(progress)')
 print('OK mismatch/CPU, resume',flush=True)
 for level in range(1,11):
  if level>1:tap('advance')
  assert E('g.n')==level
  E("""async()=>{while(g.stage==='board'){
    if(g.opened.length===0&&!g.turn){let i=g.deck.findIndex(k=>!(k in g.taken));tap('flip-'+i);tap('flip-'+g.deck.lastIndexOf(g.deck[i]))}
    await new Promise(r=>delay(r,24))
   }}""")
  assert E("g.stage==='review'&&valid(progress)")
  for i in range(5):
   E('draw(document.getElementById("atlas").dataset.k)')
   tap('scale');tap('scale');tap('next')
  for i in range(5):
   assert E("g.stage==='ask'&&valid(progress)")
   if level==1 and i==0:
    p.wait_for_timeout(120);tap('pause'); left=E('g.pending.ms')
    assert 0<left<30000
    p.reload();tap('start');assert E('g.pending.ms')==left
    E("g.pending.ms=100;ask()")
    p.wait_for_function("g.stage==='feedback'")
    assert E("g.answers[0][0]===null")
   else:E("tap('answer-'+g.pending.choices.indexOf(byQ[g.pending.id].answer))")
   assert E("g.stage==='feedback'&&valid(progress)")
   tap('continue')
  assert E("g.stage==='result'&&valid(progress)&&document.querySelector('canvas').dataset.k===winningCard(g)")
 assert E("progress.album.length===50&&progress.best[10]===5")
 tap('album');tap('read-'+E('winningCard(g)'));tap('back');tap('return');tap('home')
 p.reload()
 assert E("progress.unlocked===10&&progress.album.length===50")
 print('OK 10 levels, 50 cards, maps, expiry, album and persistence',flush=True)
 for w,h in [(320,568),(390,844),(844,390),(1024,768)]:
  p.set_viewport_size(dict(width=w,height=h))
  result=E("""()=>{let over=[];const check=k=>{if(document.documentElement.scrollWidth>innerWidth+1)over.push(k)};
   for(let l of levels){selected=l.id;home();check('home'+l.id);g=startRound(l.id);board();check('board'+l.id);stop()}
   for(let c of countries){setPage('study',topbar(btn('home','Wróć'))+country(c.id));check(c.name)}
   for(let q of questions){setPage('ask',questionView(q)+'<div class="answers">'+[q.answer,...q.wrong].map(a=>btn('answer',a)).join('')+'</div>');check(q.id)}
   return over}""")
  print(w,'overflow',len(result),result[:12],flush=True)
  if result:errors.append(str(w)+str(result[:6]))
  p.reload()
 E("""localStorage.setItem(key,'{"version":2,"unlocked":1,"album":[],"g":{"n":1}}')""")
 p.reload();tap('start')
 assert E("readOnly&&$('warning').textContent.length>0&&JSON.parse(localStorage.getItem(key)).g.stage===undefined")
 assert not errors,errors[:10]
 b.close()
