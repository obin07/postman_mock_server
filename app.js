// Tiny mock API for practicing Postman runner workflows. No dependencies.
// Run: node mock-server.js   -> http://localhost:3000
const http = require('http');

// In-memory "database". Restarting the server resets it.
const records = {
  // UUID-keyed members, like the real API
  '3f2b8c1e-7a4d-4e9b-9c21-5d6f8a0b1c23': { id: '3f2b8c1e-7a4d-4e9b-9c21-5d6f8a0b1c23', name: 'Foxtrot', status: 'active',  datetime: '2026-04-04T11:11:11Z',
    address: { city: 'Charlotte', state: 'NC' }, programs: [{ code: 'DEF', points: 300 }] },
  'a9d47e02-1b6c-4f3a-8e5d-2c7b9f1e4a60': { id: 'a9d47e02-1b6c-4f3a-8e5d-2c7b9f1e4a60', name: 'Golf',    status: 'pending', datetime: '2026-07-19T06:45:00Z',
    address: { city: 'Raleigh', state: 'NC' },   programs: [] },
  'c51e6f88-4d20-4b7e-a1f3-9e8d7c6b5a41': { id: 'c51e6f88-4d20-4b7e-a1f3-9e8d7c6b5a41', name: 'Hotel',   status: 'active',  datetime: '2026-10-01T23:59:59Z',
    address: { city: 'Hickory', state: 'NC' },   programs: [{ code: 'RWD', points: 50 }] },
  // Numeric IDs kept so the earlier practice still works
  101: { id: 101, name: 'Alpha',   status: 'active',   datetime: '2026-01-15T09:30:00Z' },
  102: { id: 102, name: 'Bravo',   status: 'pending',  datetime: '2026-03-02T14:05:12Z' },
  103: { id: 103, name: 'Charlie', status: 'inactive', datetime: '2026-06-20T22:45:00Z' },
  104: { id: 104, name: 'Delta',   status: 'active',   datetime: '2026-09-09T08:00:00Z' },
  105: { id: 105, name: 'Echo',    status: 'pending',  datetime: '2026-11-30T17:15:45Z' }
};

const send = (res, code, obj) => {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj, null, 2));
};

http.createServer((req, res) => {
  const m = req.url.match(/^\/(?:records|exampleService\/v2)\/([^/]+)$/);
  if (req.method === 'GET' && req.url === '/records') return send(res, 200, { data: Object.values(records) });
  if (!m) return send(res, 404, { error: 'Use /exampleService/v2/{id}' });
  const id = decodeURIComponent(m[1]);
  if (!records[id]) return send(res, 404, { error: `Record ${id} not found` });

  if (req.method === 'GET') return send(res, 200, { data: records[id] });

  if (req.method === 'PUT') {
    let raw = '';
    req.on('data', c => (raw += c));
    req.on('end', () => {
      let body;
      try { body = JSON.parse(raw); } catch { return send(res, 400, { error: 'Body must be valid JSON' }); }
      if (String(body.id) !== id) return send(res, 400, { error: 'Body id must match URL id' });
      if (!/^\d{4}-\d{2}-\d{2}$/.test(body.datetime || '')) return send(res, 400, { error: 'datetime must be YYYY-MM-DD' });
      records[id] = body; // full replace, like a real PUT
      console.log(`PUT /exampleService/v2/${id} -> datetime ${body.datetime}`);
      send(res, 200, { data: records[id] });
    });
    return;
  }
  send(res, 405, { error: 'Method not allowed' });
}).listen(3000, () => console.log('Mock API running at http://localhost:3000'));