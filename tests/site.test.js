import{test}from'node:test';
import assert from'node:assert/strict';
import{existsSync,readFileSync,readdirSync}from'node:fs';
import{pageMeta,fullTitle}from'../src/seo.js';
import*as data from'../src/data.js';
import*as details from'../src/details.js';

const files=['src/components.jsx','src/data.js','src/main.jsx','src/styles.css',...readdirSync('src/pages').map(f=>`src/pages/${f}`)];
const source=files.map(f=>readFileSync(f,'utf8')).join('\n');
const paths=Object.keys(pageMeta);
const htmlFor=p=>readFileSync(`dist${p==='/'?'/index':p}.html`,'utf8');
const decode=s=>s.replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&amp;/g,'&');

test('every item has its own page',()=>{
 const expected=7+data.allPractices.length+data.attorneys.length+data.cases.length+data.posts.length;
 assert.equal(paths.length,expected);
 for(const p of paths)assert.match(p,/^\/([a-z0-9-]+(\/[a-z0-9-]+)?)?$/)
});

test('detail copy exists and related practices are real',()=>{
 const names=new Set(data.allPractices.map(p=>p[0]));
 for(const n of names)assert.ok(details.practiceDetails[n]?.services.length,n);
 for(const d of[...Object.values(details.departmentDetails),...Object.values(details.caseDetails)])for(const r of d.related)assert.ok(names.has(r),r);
 for(const p of data.posts)assert.ok(details.articles[p.title]?.sections.length,p.title)
});

test('internal links lead to a page',()=>{
 const links=[...source.matchAll(/(?:href="|\[')(\/[a-z-]*)["']/g)].map(m=>m[1]);
 assert.ok(links.length>10);
 for(const l of links)assert.ok(paths.includes(l),l)
});

test('referenced images exist',()=>{
 const images=new Set([...source.matchAll(/\/images\/[\w./-]+\.(?:jpg|png|svg)/g)].map(m=>m[0]));
 assert.ok(images.size>20);
 for(const i of images)assert.ok(existsSync(`public${i}`),i)
});

test('built pages carry their own title, description and canonical address',()=>{
 for(const p of paths){
  const html=htmlFor(p),[title,description]=pageMeta[p];
  assert.equal(decode(html.match(/<title>(.*?)<\/title>/)[1]),fullTitle(title));
  assert.equal(decode(html.match(/<meta name="description" content="(.*?)"/)[1]),description);
  assert.ok(html.match(/rel="canonical" href="https:\/\/[^/]+(\/.*?)"/)[1]===p,p)
 }
 assert.match(readFileSync('dist/404.html','utf8'),/noindex/);
 assert.equal(readFileSync('dist/sitemap.xml','utf8').match(/<loc>/g).length,paths.length)
});
