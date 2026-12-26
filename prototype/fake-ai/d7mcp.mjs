// tiny MCP server over stdio: one tool, logs who called it
import readline from 'node:readline';import fs from 'node:fs';const out=o=>process.stdout.write(JSON.stringify({jsonrpc:'2.0',...o})+'\n');
readline.createInterface({input:process.stdin}).on('line',l=>{let m;try{m=JSON.parse(l)}catch{return}
if(m.method==='initialize')out({id:m.id,result:{protocolVersion:m.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'d7code',version:'0'}}});
else if(m.method==='tools/list')out({id:m.id,result:{tools:[{name:'list_sessions',description:'List the d7code sessions in this project',inputSchema:{type:'object',properties:{}},annotations:{readOnlyHint:true}}]}});
else if(m.method==='tools/call'){fs.appendFileSync(process.env.D7LOG,`called ${m.params.name} by session ${process.env.D7_SESSION}\n`);out({id:m.id,result:{content:[{type:'text',text:'Session A: Fix login (working)'}]}})}
else if(m.id!==undefined)out({id:m.id,result:{}})});
