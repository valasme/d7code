import { start, seen } from './server.mjs'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import readline from 'node:readline';
const srv = await start(); const home = process.env.HOME, cwd = path.join(home, 'project'), ch = path.join(home, '.codex'); fs.mkdirSync(cwd, { recursive: true }); fs.mkdirSync(ch, { recursive: true });
fs.writeFileSync(ch + '/config.toml', `model = "mock-model"\nmodel_provider = "fake"\n[model_providers.fake]\nname = "Fake"\nbase_url = "http://127.0.0.1:${srv.port}/v1"\nwire_api = "responses"\nrequest_max_retries = 0\nstream_max_retries = 0\n`);
const p = spawn('./node_modules/.bin/codex', ['app-server'], { env: { HOME: home, CODEX_HOME: ch, PATH: process.env.PATH, NO_PROXY: '127.0.0.1' }, stdio: ['pipe', 'pipe', 'pipe'] }); let err = ''; p.stderr.on('data', (d) => (err += d));
let id = 0; const wait = new Map(), asked = [], notes = {}; let decide = 'decline', turnDone;
readline.createInterface({ input: p.stdout }).on('line', (l) => { const m = JSON.parse(l); if (m.id !== undefined && m.method) { asked.push(m.method + ': ' + (m.params.command ?? '') + ' -> ' + decide); p.stdin.write(JSON.stringify({ id: m.id, result: { decision: decide } }) + '\n'); } else if (m.id !== undefined) { wait.get(m.id)?.(m); } else { notes[m.method] = (notes[m.method] || 0) + 1; if (m.method === 'turn/completed') turnDone?.(m.params.turn); } });
const call = (method, params) => new Promise((ok, no) => { const i = ++id; wait.set(i, (m) => (m.error ? no(new Error(method + ': ' + m.error.message)) : ok(m.result))); p.stdin.write(JSON.stringify({ id: i, method, params }) + '\n'); });
const turn = async (threadId, text) => { const d = new Promise((ok) => (turnDone = ok)); await call('turn/start', { threadId, input: [{ type: 'text', text, text_elements: [] }] }); return d; };
const made = () => fs.existsSync(cwd + '/proof.txt');
try {
  await call('initialize', { clientInfo: { name: 'd7code', title: 'd7code', version: '0.0.0' } }); p.stdin.write('{"method":"initialized"}\n');
  const { thread } = await call('thread/start', { cwd, approvalPolicy: 'on-request', sandbox: 'read-only' });
  const t1 = await turn(thread.id, 'RUN_IT please'); console.log('refused  ->', t1.status, '| file made:', made());
  decide = 'accept'; const t2 = await turn(thread.id, 'RUN_IT please'); console.log('approved ->', t2.status, '| file made:', made());
  const f = await call('thread/fork', { threadId: thread.id, lastTurnId: t1.id }); console.log('forked   ->', f.thread.turns?.length, 'turn kept of 2');
  const r = await call('thread/resume', { threadId: thread.id }); console.log('resumed  ->', r.thread.id === thread.id);
  const l = await call('thread/list', {}); console.log('listed   ->', l.data.length, 'threads');
} catch (e) { console.log('ERROR', e.message, err.slice(-600)); }
console.log('approval requests:', asked); console.log('tools offered:', seen.codexTools.slice(0, 8), '| model requests:', seen.codex); p.kill(); srv.close(); process.exit(0);
