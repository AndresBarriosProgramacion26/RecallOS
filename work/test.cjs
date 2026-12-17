const {chromium}=require('playwright'),assert=require('assert');
const open=async(p)=>{p.on('pageerror',console.log);p.setDefaultTimeout(2000);await p.goto('http://localhost:3000')};
(async()=>{
 let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 try{
  let p=await b.newPage();await open(p);
  await p.click('aside .primary');await p.fill('#nameBox','Travel Paris');await p.click('#editor .primary');
  await p.reload();await p.click('#aiBtn');await p.fill('#q','Paris');await p.press('#q','Enter');
  console.log(await p.innerText('#grid'));await p.fill('#q','reading');assert.equal((await p.innerText('#answer')).trim(),'');assert(!(await p.innerText('#grid')).includes('Paris'));await p.fill('#q','');assert.equal((await p.innerText('#heading')).trim(),'Recent memories');
  assert.equal(await p.locator('#sideClose').isVisible(),false);await p.setViewportSize({width:375,height:760});await p.click('#menu');assert.equal(await p.locator('#sideClose').isVisible(),true);await p.click('#sideClose');assert.equal(await p.evaluate(()=>document.activeElement.id),'menu');await p.click('#menu');await p.mouse.click(350,300);assert.equal(await p.evaluate(()=>side.classList.contains('open')),false);assert.equal(await p.evaluate(()=>document.activeElement.id),'menu');await p.click('#menu');await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>side.classList.contains('open')),false);assert.equal(await p.evaluate(()=>document.activeElement.id),'menu');await p.click('#menu');await p.click('#nav button:nth-child(2)');
  console.log(await p.locator('article').count(),await p.evaluate(()=>document.body.scrollWidth));
  // Two tabs share one profile. Keep B's editor open while A saves so B writes from a stale snapshot.
  let ctx=await b.newContext(),a=await ctx.newPage(),c=await ctx.newPage();
  await open(a);await open(c);
  await c.click('aside .primary');
  await a.click('aside .primary');await a.fill('#nameBox','Note Alpha');await a.click('#editor .primary');
  await c.fill('#nameBox','Note Beta');await c.click('#editor .primary');
  await a.reload();await a.click('#nav button:nth-child(2)');let grid=await a.innerText('#grid');
  assert(grid.includes('Note Alpha')&&grid.includes('Note Beta'),'both additions survive a stale save');
  // B deletes Alpha from a stale snapshot while A adds Gamma. The delete applies and Gamma survives.
  await c.reload();await c.click('#nav button:nth-child(2)');
  await c.locator('article',{hasText:'Note Alpha'}).click();
  await a.click('aside .primary');await a.fill('#nameBox','Note Gamma');await a.click('#editor .primary');
  c.once('dialog',d=>d.accept());await c.click('#removeBtn');
  await a.reload();await a.click('#nav button:nth-child(2)');grid=await a.innerText('#grid');
  assert(grid.includes('Note Gamma')&&!grid.includes('Note Alpha')&&grid.includes('Note Beta'),'stale delete keeps unrelated additions');
  await c.reload();await c.click('#nav button:nth-child(2)');grid=await c.innerText('#grid');
  assert(grid.includes('Note Beta')&&grid.includes('Note Gamma')&&!grid.includes('Note Alpha'),'merged state persists');
 }finally{await b.close()}
})()