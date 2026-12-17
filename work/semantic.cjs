const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert')
;(async()=>{
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const p=await browser.newPage()
p.on('pageerror',console.log);p.on('console',m=>console.log(m.text()))
await p.route('**/*',r=>{const path='docs'+new URL(r.request().url()).pathname;return fs.existsSync(path)?r.fulfill({path}):r.abort()})
await p.goto('http://localhost/index.html')
await p.fill('#q','vacation in Asia')
await p.press('#q','Enter')
await p.waitForFunction(()=>/meaning|unavailable/.test(aiState.textContent),null,{timeout:12000})
console.log(await p.innerText('#aiBtn'),await p.evaluate(()=>scores))
assert.match(await p.locator('article h3').first().innerText(),/Japan/)
await p.click('#aiBtn');assert.equal(await p.locator('article').count(),0)
const note={t:'Vacation',b:'A new trip',c:2,time:Date.now()}
await p.setInputFiles('#upload',{name:'notes.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify([note,note]))})
await p.waitForFunction(()=>document.querySelectorAll('article')[0]?.textContent.includes('Vacation'))
await p.reload();assert.equal(await p.evaluate(()=>data.length),7)
}finally{await browser.close()}
})()
