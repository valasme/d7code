// Throwaway: a fake AI server that speaks the Anthropic and OpenAI streaming formats.
import http from 'node:http';
export const seen = { claude: 0, codex: 0, tools: [], codexTools: [], paths: new Set() };
const sse = (res, evs) => { res.writeHead(200, { 'content-type': 'text/event-stream' }); for (const [e, d] of evs) res.write(`event: ${e}\ndata: ${JSON.stringify(d)}\n\n`); res.end(); };
const CMD = 'echo made-by-fake-ai > proof.txt';
export const start = () => new Promise((ok) => { const s = http.createServer((req, res) => {
  let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => {
    const path = req.url.split('?')[0]; seen.paths.add(req.method + ' ' + path); let j = {}; try { j = JSON.parse(b); } catch {}
    if (path.endsWith('/messages')) {
      const hasTools = (j.tools || []).length > 0; if (hasTools) { seen.claude++; seen.tools = j.tools.map((t) => t.name); }
      const all = (j.messages || []).map((m) => JSON.stringify(m)); const at = all.findLastIndex((m) => m.includes('RUN_IT')); const wantTool = hasTools && at >= 0 && !all.slice(at).some((m) => m.includes('tool_result')) && !all.slice(at).some((m) => m.includes('hello again'));
      const block = wantTool ? { type: 'tool_use', id: 'toolu_' + seen.claude, name: 'Bash', input: {} } : { type: 'text', text: '' };
      const delta = wantTool ? { type: 'input_json_delta', partial_json: JSON.stringify({ command: CMD, description: 'Write a proof file' }) } : { type: 'text_delta', text: `Fake reply. I can see ${j.messages?.length} messages.` };
      return sse(res, [['message_start', { type: 'message_start', message: { id: 'msg_' + Math.random().toString(36).slice(2), type: 'message', role: 'assistant', model: j.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 1 } } }],
        ['content_block_start', { type: 'content_block_start', index: 0, content_block: block }], ['content_block_delta', { type: 'content_block_delta', index: 0, delta }], ['content_block_stop', { type: 'content_block_stop', index: 0 }],
        ['message_delta', { type: 'message_delta', delta: { stop_reason: wantTool ? 'tool_use' : 'end_turn', stop_sequence: null }, usage: { output_tokens: 5 } }], ['message_stop', { type: 'message_stop' }]]);
    }
    if (path.endsWith('/responses')) {
      seen.codex++; seen.codexTools = (j.tools || []).map((t) => t.name || t.type); const inp = j.input || []; const done = inp.at(-1)?.type?.includes('call_output'); const ask = JSON.stringify(inp).includes('RUN_IT') && !done;
      const tool = (j.tools || []).find((t) => /shell|exec/.test(t.name || ''))?.name; const args = tool === 'exec_command' ? { cmd: CMD, sandbox_permissions: 'require_escalated', justification: 'Write a proof file' } : { command: tool === 'shell' ? ['bash', '-lc', CMD] : CMD, sandbox_permissions: 'require_escalated', justification: 'Write a proof file' };
      const item = ask && tool ? { type: 'function_call', id: 'fc_' + seen.codex, call_id: 'call_' + seen.codex, name: tool, arguments: JSON.stringify(args) } : { type: 'message', role: 'assistant', id: 'm_' + seen.codex, content: [{ type: 'output_text', text: `Fake reply after ${inp.length} items.` }] };
      const id = 'resp_' + seen.codex;
      return sse(res, [['response.created', { type: 'response.created', response: { id } }], ['response.output_item.done', { type: 'response.output_item.done', item }], ['response.completed', { type: 'response.completed', response: { id, usage: { input_tokens: 10, input_tokens_details: null, output_tokens: 5, output_tokens_details: null, total_tokens: 15 } } }]]);
    }
    res.writeHead(path.includes('count_tokens') ? 200 : 404, { 'content-type': 'application/json' }); res.end(path.includes('count_tokens') ? '{"input_tokens":10}' : '{}');
  }); }); s.listen(0, '127.0.0.1', () => ok({ port: s.address().port, close: () => s.close() })); });
