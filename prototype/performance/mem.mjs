import fs from 'node:fs';
export const tree=pid=>{const kids=fs.readdirSync('/proc').filter(x=>/^\d+$/.test(x));const by={};for(const k of kids){try{const s=fs.readFileSync(`/proc/${k}/stat`,'utf8');const pp=+s.slice(s.lastIndexOf(')')+2).split(' ')[1];(by[pp]??=[]).push(+k)}catch{}}const out=[],q=[pid];while(q.length){const p=q.pop();out.push(p);q.push(...(by[p]||[]))}return out};
export const pss=pid=>{let t=0,n=0;for(const p of tree(pid)){try{t+=+/^Pss:\s+(\d+)/m.exec(fs.readFileSync(`/proc/${p}/smaps_rollup`,'utf8'))[1];n++}catch{}}return `${Math.round(t/1024)} MB in ${n} process(es)`};
