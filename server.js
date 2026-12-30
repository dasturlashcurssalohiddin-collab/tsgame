// Ishga tushirish: npm i ws && node server.js
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const root=path.join(__dirname,'www'),DB=path.join(__dirname,'saves.json');
let saves={};try{saves=JSON.parse(fs.readFileSync(DB))}catch{}
const web=http.createServer((q,r)=>{const f=path.join(root,path.normalize(q.url.split('?')[0]).replace(/^[\/\\]+/,'')||'index.html');
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}if(f.endsWith('.html'))r.setHeader('Content-Type','text/html; charset=utf-8');r.setHeader('Cache-Control','no-store');r.end(d)})});
const wss=new WebSocketServer({server:web,maxPayload:65536});
wss.on('connection',c=>{c.on('error',()=>{});c.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}
if(!m||typeof m!='object')return;if(m.hello){c.uid=String(m.hello);return c.send(JSON.stringify({save:saves[c.uid]||null}))}
if(!c.uid)return;c.p={x:+m.x,y:+m.y,face:m.face|0,name:String(m.name).slice(0,24),hide:m.hide};if(m.save)saves[c.uid]=m.save});c.on('close',()=>{})});
setInterval(()=>{for(const c of wss.clients)c.send(JSON.stringify({players:[...wss.clients].filter(o=>o!==c&&o.p&&!o.p.hide).map(o=>o.p)}))},200);
setInterval(()=>fs.writeFile(DB+'.tmp',JSON.stringify(saves),e=>{if(!e)fs.rename(DB+'.tmp',DB,()=>{})}),5000);
web.listen(8080,()=>console.log('http://localhost:8080'));
