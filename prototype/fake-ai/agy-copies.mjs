import http from 'node:http';import {spawn} from 'node:child_process';import readline from 'node:readline';import fs from 'node:fs';
const home=process.env.HOME,cwd=home+'/project';fs.mkdirSync(cwd,{recursive:true});let last=[];
const srv=http.createServer((q,r)=>{let b='';q.on('data',c=>b+=c);q.on('end',()=>{const p=q.url.split('?')[0];if(/enerateContent/.test(p)){let j={};try{j=JSON.parse(b)}catch{}last=(j.contents||[]).filter(c=>/MSG_/.test(JSON.stringify(c))).map(c=>JSON.stringify(c).match(/MSG_\w+/)[0]);const body=JSON.stringify({candidates:[{content:{role:'model',parts:[{text:'ok'}]},finishReason:'STOP',index:0}],usageMetadata:{promptTokenCount:10,candidatesTokenCount:5,totalTokenCount:15}});const st=/stream/.test(p);r.writeHead(200,{'content-type':st?'text/event-stream':'application/json'});return r.end(st?'data: '+body+'\n\n':body)}r.writeHead(200,{'content-type':'application/json'});r.end(p.endsWith('/models')?'{"models":[]}':p.includes('countTokens')?'{"totalTokens":10}':'{}')})});
await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const url='http://127.0.0.1:'+srv.address().port;
const p=spawn(home+'/.local/bin/agy',['acp','--disable-telemetry'],{cwd,env:{HOME:home,PATH:process.env.PATH,GEMINI_API_KEY:'fake-key',GOOGLE_GEMINI_BASE_URL:url,NO_PROXY:'127.0.0.1,localhost'},stdio:['pipe','pipe','ignore']});let id=0;const w=new Map(),ups=[];const send=o=>p.stdin.write(JSON.stringify({jsonrpc:'2.0',...o})+'\n');
readline.createInterface({input:p.stdout}).on('line',l=>{let m;try{m=JSON.parse(l)}catch{return}if(m.method&&m.id!==undefined)send({id:m.id,error:{code:-32601,message:'no'}});else if(m.id!==undefined)w.get(m.id)?.(m);else ups.push(m.params)});
const call=(method,params)=>new Promise(ok=>{const i=++id;const t=setTimeout(()=>ok({error:'timeout'}),15000);w.set(i,m=>{clearTimeout(t);ok(m)});send({id:i,method,params})});
const init=await call('initialize',{protocolVersion:1,clientCapabilities:{},clientInfo:{name:'d7code',title:'d7code',version:'0.0.0'}});
const s=(await call('session/new',{cwd,mcpServers:[]})).result.sessionId;const say=(sid,t)=>call('session/prompt',{sessionId:sid,prompt:[{type:'text',text:t}]});

const ms=async f=>{const a=performance.now();const r=await f();return [r,Math.round(performance.now()-a)]};
const n0=(await call('session/list',{})).result.sessions.length;const pts=[];const t=[];
for(const m of ['MSG_one','MSG_two','MSG_three','MSG_four']){await say(s,m);const [f,d]=await ms(()=>call('session/fork',{sessionId:s,cwd,mcpServers:[]}));pts.push(f.result?.sessionId);t.push(d);await call('session/close',{sessionId:f.result?.sessionId})}
console.log('copy after each turn, ms',t);
const [r,d]=await ms(()=>call('session/resume',{sessionId:pts[1],cwd,mcpServers:[]}));console.log('resume copy made after turn 2:',r.error?JSON.stringify(r.error):'ok',d+'ms');await say(pts[1],'MSG_again');console.log('AI saw',last);
await say(s,'MSG_five');console.log('original still sees',last);
const l=(await call('session/list',{})).result;console.log('sessions in its own list',n0,'->',l.sessions.length);
// fork while a turn is running
const a=say(s,'MSG_six');const f=await call('session/fork',{sessionId:s,cwd,mcpServers:[]});await a;console.log('copy during a turn:',f.error?JSON.stringify(f.error).slice(0,150):'ok');
console.log('delete ->',JSON.stringify(await call('session/delete',{sessionId:pts[0]})).slice(0,120));
p.kill();process.exit(0);
