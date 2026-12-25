// Event store + full-text search at the planned maximum: 10,000 sessions
const {DatabaseSync}=require('node:sqlite');const fs=require('fs');
const f='./t.db';for(const x of ['','-wal','-shm'])try{fs.unlinkSync(f+x)}catch{}
const now=()=>Number(process.hrtime.bigint())/1e6;
const words=('retry webhook failed queue test build route user session error handler parse token cache index file change commit branch merge review deploy config server client socket event store reply button panel layout theme render list search '
 +Array.from({length:4000},(_,i)=>'w'+i.toString(36)).join(' ')).split(' ');
let seed=1;const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;
const text=n=>Array.from({length:n},()=>words[Math.floor(rnd()*rnd()*words.length)]).join(' ');
const db=new DatabaseSync(f);
db.exec('PRAGMA journal_mode=WAL');
db.exec('CREATE TABLE events(id INTEGER PRIMARY KEY,session INT,kind TEXT,body TEXT);CREATE INDEX es ON events(session,id);CREATE VIRTUAL TABLE fts USING fts5(body,content=events,content_rowid=id)');
const ins=db.prepare('INSERT INTO events(session,kind,body) VALUES(?,?,?)'),insF=db.prepare('INSERT INTO fts(rowid,body) VALUES(?,?)');
function single(mode,n){db.exec('PRAGMA synchronous='+mode);const t=[];for(let i=0;i<n;i++){const b=text(60);const a=now();db.exec('BEGIN');const r=ins.run(0,'msg',b);insF.run(r.lastInsertRowid,b);db.exec('COMMIT');t.push(now()-a)}t.sort((a,b)=>a-b);return {median:t[n>>1].toFixed(3),p99:t[Math.floor(n*.99)].toFixed(3)}}
console.log('one event per save, synchronous=FULL (ms)',single('FULL',500));
console.log('one event per save, synchronous=NORMAL (ms)',single('NORMAL',500));
db.exec('PRAGMA synchronous=OFF');let a=now();
const S=10000,E=100;
for(let s=1;s<=S;s++){if(s%500==1)db.exec('BEGIN');for(let e=0;e<E;e++){const b=text(e%10==0?120:25);const r=ins.run(s,'step',b);insF.run(r.lastInsertRowid,b)}if(s%500==0)db.exec('COMMIT')}
console.log('built',S*E,'events in',((now()-a)/1000).toFixed(1),'s, size MB',(fs.statSync(f).size/1e6).toFixed(0));
db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
console.log('db MB',(fs.statSync(f).size/1e6).toFixed(0));
db.close();
const d=new DatabaseSync(f);
const q=d.prepare("SELECT e.session,snippet(fts,0,'[',']','…',10) s FROM fts JOIN events e ON e.id=fts.rowid WHERE fts MATCH ? ORDER BY rank LIMIT 50");
const q2=d.prepare("SELECT rowid FROM fts WHERE fts MATCH ? ORDER BY rowid DESC LIMIT 50");
for(const w of ['webhook','retry webhook','w9a','"retry webhook"','retr*']){let c=now();const n=q.all(w).length;const t1=now()-c;c=now();q.all(w);const t2=now()-c;c=now();q2.all(w);console.log('search',w,'hits shown',n,'by best match',t1.toFixed(0)+'ms / repeat',t2.toFixed(0)+'ms; newest first',(now()-c).toFixed(1)+'ms')}
let c=now();d.prepare('SELECT * FROM events WHERE session=? ORDER BY id DESC LIMIT 60').all(5000);console.log('open last 60 events ms',(now()-c).toFixed(2));
c=now();d.exec("INSERT INTO fts(fts) VALUES('optimize')");console.log('optimize s',((now()-c)/1000).toFixed(1));
