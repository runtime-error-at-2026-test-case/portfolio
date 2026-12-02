// Tiny static server for testing dist/ locally (mimics GitHub Pages incl. 404.html). Usage: node scripts/serve-dist.mjs  -> http://localhost:4322
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve('dist'); const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.txt':'text/plain','.pdf':'application/pdf','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.xml':'application/xml'};
http.createServer((q,s)=>{ let p=decodeURIComponent(q.url.split('?')[0]); let f=path.join(root,p); if(fs.existsSync(f)&&fs.statSync(f).isDirectory()) f=path.join(f,'index.html');
 if(!fs.existsSync(f)){ s.writeHead(404,{'content-type':'text/html'}); return s.end(fs.readFileSync(path.join(root,'404.html'))); }
 s.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(s);}).listen(4322,()=>console.log('up'));
