// Runs after `vite build`. Gives every page its own HTML file, so search engines
// and link previews see the right title, and unknown addresses get a real 404.
import{mkdirSync,readFileSync,writeFileSync}from'node:fs';
import{dirname}from'node:path';
import{pageMeta,notFoundMeta,fullTitle,FIRM}from'../src/seo.js';

// Vercel supplies the production domain; the fallback is the current address.
const site=`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL||'ama-etuwewe-san-co.vercel.app'}`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const base=readFileSync('dist/index.html','utf8');

function swap(html,pattern,value){
 if(!pattern.test(html))throw new Error(`index.html no longer contains ${pattern}`);
 return html.replace(pattern,()=>value)
}
function page([title,description],path){
 const name=esc(fullTitle(title)),about=esc(description);
 let html=swap(base,/<title>.*?<\/title>/,`<title>${name}</title>`);
 html=swap(html,/<meta name="description"[^>]*>/,`<meta name="description" content="${about}"/>`);
 const extra=path?[`<link rel="canonical" href="${site}${path}"/>`,...Object.entries({type:'website',site_name:FIRM,title:fullTitle(title),description,url:site+path,image:`${site}/images/ama-etuwewe-office-hd.jpg`}).map(([k,v])=>`<meta property="og:${k}" content="${esc(v)}"/>`),'<meta name="twitter:card" content="summary_large_image"/>']:['<meta name="robots" content="noindex"/>'];
 return swap(html,/<\/head>/,`${extra.join('')}</head>`)
}

const paths=Object.keys(pageMeta);
for(const path of paths){
 const file=`dist${path==='/'?'/index':path}.html`;
 mkdirSync(dirname(file),{recursive:true});
 writeFileSync(file,page(pageMeta[path],path))
}
writeFileSync('dist/404.html',page(notFoundMeta));
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>` <url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Wrote ${paths.length} pages, 404.html, sitemap.xml and robots.txt`);
