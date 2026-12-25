import React from 'react';import {renderToStaticMarkup as r} from 'react-dom/server';import M from 'react-markdown';import gfm from 'remark-gfm';import {createHighlighter} from 'shiki';import {z} from 'zod';
const now=()=>performance.now();
// a long reply: 40 blocks of prose, lists and code, about 20 KB
const block=i=>`## Part ${i}\n\nThe **handler** retries \`failed\` webhooks and writes the result to the [queue](https://example.com/${i}). It checks each one before sending, so nothing is sent twice.\n\n- first point ${i}\n- second point\n\n\`\`\`ts\nexport function retry${i}(id: string) {\n  return queue.add(id, { tries: ${i} });\n}\n\`\`\`\n`;
const full=Array.from({length:40},(_,i)=>block(i)).join('\n');
const md=t=>r(React.createElement(M,{remarkPlugins:[gfm]},t));
for(let i=0;i<20;i++)md(block(i));
let t=now();md(full);console.log('reply size KB',(full.length/1024).toFixed(1),'render once ms',(now()-t).toFixed(1));
// streaming: update every 50 ms at about 400 chars/s x5 = 20-char batches is too fine; use 80-char batches
const step=80;let tot=0,max=0,n=0;for(let e=step;e<full.length;e+=step){t=now();md(full.slice(0,e));const d=now()-t;tot+=d;max=Math.max(max,d);n++}
console.log(`whole reply redrawn each update: ${n} updates, total ${tot.toFixed(0)}ms, slowest ${max.toFixed(1)}ms`);
tot=0;max=0;for(let e=step;e<full.length;e+=step){const s=full.slice(0,e);const cut=s.lastIndexOf('\n## ');t=now();md(s.slice(Math.max(cut,0)));const d=now()-t;tot+=d;max=Math.max(max,d)}
console.log(`only the unfinished block redrawn: total ${tot.toFixed(0)}ms, slowest ${max.toFixed(1)}ms`);
t=now();const h=await createHighlighter({themes:['github-dark'],langs:['typescript']});console.log('code colours: load ms',(now()-t).toFixed(0));
const code=n=>Array.from({length:n},(_,i)=>`  const value${i} = await fetchThing(${i}, { retries: ${i%5}, label: "row ${i}" }); // note ${i}`).join('\n');
h.codeToTokens(code(300),{lang:'typescript',theme:'github-dark'});
for(const k of [60,500,5000]){t=now();h.codeToTokens(code(k),{lang:'typescript',theme:'github-dark'});console.log('colour',k,'lines ms',(now()-t).toFixed(0))}
const Ev=z.object({id:z.number(),session:z.string(),kind:z.enum(['text','step','command']),at:z.string(),body:z.object({text:z.string(),file:z.string().optional()})});
const ev=JSON.stringify({id:1,session:'s1',kind:'text',at:'2026-12-25T10:00:00Z',body:{text:'x'.repeat(200)}});
t=now();for(let i=0;i<50000;i++)Ev.parse(JSON.parse(ev));console.log('checked messages per second',Math.round(50000/((now()-t)/1000)));
