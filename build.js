// 사용법: node build.js [https://사이트주소]  → docs/ 폴더에 검색엔진용 정적 페이지를 만듭니다.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const base=(process.argv[2]||'').replace(/\/$/,''),out=path.join(__dirname,'docs');
const P={kr:{dir:'',title:'산불 도움길 | 산불 피해자·소방관·소방관 가족 지원 안내',desc:'산불 피해를 입은 분, 소방관, 소방관 가족이 상황을 적으면 재난지원금, 임시주거, 심리상담, 치료비, 법률 상담 등 도움받을 기관을 찾아드립니다.'},
us:{dir:'us/',title:'Wildfire Help Finder | Support for survivors, firefighters and families',desc:'Describe your situation and find shelter, disaster aid, counseling, injury benefits and legal help for wildfire survivors, firefighters and their families in the US.'}};
(async()=>{const src=fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),b=await chromium.launch();
for(const [c,p] of Object.entries(P)){
 const pg=await b.newPage();await pg.route(/^https?:/,r=>r.abort());
 await pg.goto('file://'+path.join(__dirname,'index.html')+'#'+c,{waitUntil:'domcontentloaded'});
 let h='<!DOCTYPE html>\n'+await pg.evaluate(()=>document.documentElement.outerHTML);
 const rep=(a,x)=>{if(!h.includes(a))throw Error('missing '+a);h=h.replace(a,()=>x)};
 rep("let c='kr'",`let c='${c}'`);
 rep("for(const k in D)$('n'+k).addEventListener('click',()=>{c=k;draw();save()});",'');
 rep("addEventListener('hashchange',route);",'');
 rep("else if(location.hash.slice(1) in D)c=location.hash.slice(1);draw()",'draw()');
 rep('href="#kr"',`href="${c==='kr'?'./':'../'}"`);rep('href="#us"',`href="${c==='us'?'./':'us/'}"`);
 h=h.replace(/<meta name="claude:search"[^>]*>/,'').replace(/<title>.*?<\/title>/,()=>`<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:type" content="website">`+(base?`
<link rel="canonical" href="${base}/${p.dir}"><link rel="alternate" hreflang="ko" href="${base}/"><link rel="alternate" hreflang="en-US" href="${base}/us/">`:''));
 fs.mkdirSync(path.join(out,p.dir),{recursive:true});fs.writeFileSync(path.join(out,p.dir,'index.html'),h)}
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\n'+(base?`Sitemap: ${base}/sitemap.xml\n`:''));
if(base)fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(P).map(p=>`<url><loc>${base}/${p.dir}</loc></url>`).join('')}</urlset>\n`);
if(base){fs.writeFileSync(path.join(out,'CNAME'),new URL(base).hostname+'\n');fs.writeFileSync(path.join(out,'.nojekyll'),'')}
await b.close()})();
