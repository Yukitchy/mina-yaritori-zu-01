// 5案をPC/スマホで撮り、横はみ出し・12px未満・JSエラーを検査。使い方: node tools/check.js（リポジトリ直下で）
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const R='file://'+process.cwd()+'/';
(async()=>{const b=await chromium.launch({channel:'chrome'});let bad=0;
for(const n of [1,2,3,4,5])for(const [w,tag] of [[1280,'pc'],[390,'sp']]){
 const p=await b.newPage({viewport:{width:w,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(R+n+'/index.html');await p.waitForTimeout(900);
 const g=await p.evaluate(()=>({ov:document.documentElement.scrollWidth>innerWidth,ev:document.querySelectorAll('body *').length,
  small:[...document.querySelectorAll('body *')].filter(e=>e.offsetParent&&[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<12).map(e=>e.textContent.trim()).slice(0,5),
  h:document.documentElement.scrollHeight}));
 const ok=!g.ov&&!g.small.length&&!errs.length;if(!ok)bad++;
 console.log((ok?'✅':'❌'),n,tag,'高さ',g.h,g.ov?'はみ出し':'',g.small.join(','),errs.join('|'));
 await p.screenshot({path:`shots/${n}-${tag}.png`,fullPage:true});await p.close()}
await b.close();process.exit(bad?1:0)})();
