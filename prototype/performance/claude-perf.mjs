import {start} from './server.mjs';import {query} from '@anthropic-ai/claude-agent-sdk';import fs from 'node:fs';import path from 'node:path';import {tree,pss} from './mem.mjs';
const srv=await start();const home=process.env.HOME,cwd=path.join(home,'project');fs.mkdirSync(cwd,{recursive:true});
const env={HOME:home,PATH:process.env.PATH,ANTHROPIC_BASE_URL:`http://127.0.0.1:${srv.port}`,ANTHROPIC_API_KEY:'fake-key',CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC:'1',NO_PROXY:'127.0.0.1'};
const sess=(resume)=>{let push;const q=[];const input=(async function*(){while(true){while(q.length)yield q.shift();await new Promise(r=>push=r)}})();const it=query({prompt:input,options:{cwd,env,resume}});let sid;const ask=async t=>{const a=performance.now();q.push({type:'user',message:{role:'user',content:t},parent_tool_use_id:null,session_id:''});push?.();while(true){const {value:m}=await it.next();sid=m.session_id??sid;if(m.type==='result')return Math.round(performance.now()-a)}};return {ask,it,get sid(){return sid}}};
const kid=()=>tree(process.pid).slice(1);
const s=sess();console.log('Claude first reply, new process ms',await s.ask('hello'));console.log('second reply, same process ms',await s.ask('hello 2'));
await new Promise(r=>setTimeout(r,3000));console.log('memory idle',pss(kid()[0]));const old=new Set(kid());
const r=sess(s.sid);console.log('first reply after resume in a new process ms',await r.ask('hello 3'));process.exit(0);
