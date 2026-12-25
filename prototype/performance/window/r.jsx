import React from 'react';import {createRoot} from 'react-dom/client';import {flushSync} from 'react-dom';import M from 'react-markdown';import gfm from 'remark-gfm';import {Virtualizer} from 'virtua';
import {parsePatchFiles} from '@pierre/diffs';import {CodeView} from '@pierre/diffs/react';
const painted=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
const msg=i=>i%2?`Done. **Changed** \`file${i}.ts\` and ran the tests.\n\n- step ${i}\n- all passed`:`Please fix item ${i}`;
const Row=React.memo(({i})=><div style={{padding:12}}><M remarkPlugins={[gfm]}>{msg(i)}</M></div>);
const root=document.getElementById('root');
function patch(files,lines){let o='';for(let f=0;f<files;f++){o+=`diff --git a/src/f${f}.ts b/src/f${f}.ts\nindex 1111111..2222222 100644\n--- a/src/f${f}.ts\n+++ b/src/f${f}.ts\n@@ -1,${lines/2} +1,${lines/2} @@\n`;for(let i=0;i<lines/2;i++)o+=`-const a${i} = await load(${i}, "old");\n+const a${i} = await load(${i}, "new", { retries: ${i%5} });\n`}return o}
async function main(){
 const R={};performance.mark('js');
 let r=createRoot(root);flushSync(()=>r.render(<h1>d7code</h1>));await painted();R.firstPaintFromNavigation=Math.round(performance.now());
 const time=async(name,el)=>{r.unmount();root.innerHTML='';r=createRoot(root);const t=performance.now();flushSync(()=>r.render(el));await painted();R[name]=Math.round(performance.now()-t);await new Promise(x=>setTimeout(x,300))};
 const ids=n=>Array.from({length:n},(_,i)=>i);
 const box={height:'100vh',overflow:'auto'};
 await time('all2000messages',<div style={box}>{ids(2000).map(i=><Row key={i} i={i}/>)}</div>);
 await time('visibleOnly10000messages',<div style={box}><Virtualizer>{ids(10000).map(i=><Row key={i} i={i}/>)}</Virtualizer></div>);
 for(const [f,l] of [[1,100],[50,100],[500,100]]){const p=patch(f,l);const t=performance.now();const items=parsePatchFiles(p).flatMap(x=>x.files).map((d,i)=>({id:String(i),type:'diff',fileDiff:d}));R[`parse${f*l}lines`]=Math.round(performance.now()-t);
  await time(`diff${f*l}lines`,<CodeView items={items} style={{height:'100vh',overflow:'auto'}} disableWorkerPool/>);
  let c=0;const walk=n=>{c+=n.childNodes.length;n.childNodes.forEach(walk);if(n.shadowRoot)walk(n.shadowRoot)};walk(root);R[`nodes${f*l}`]=c;}
 document.title='R'+JSON.stringify(R);
}
main().catch(e=>document.title='R'+JSON.stringify({error:String(e.stack).slice(0,600)}));
