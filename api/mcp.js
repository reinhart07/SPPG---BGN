// Server MCP (Streamable HTTP, tanpa sesi) untuk harga pangan. Hanya baca data publik, tidak memakai token.
const DATA = require('../data/harga_pangan.json');

const TOOLS = [{
  name: 'cari_harga_pangan',
  description: 'Harga rata-rata pangan tingkat konsumen per provinsi dari Badan Pangan Nasional. Kosongkan periode untuk data terbaru.',
  inputSchema: { type: 'object', properties: {
    komoditas: { type: 'string', description: 'Contoh: beras, cabai, telur' },
    provinsi: { type: 'string', description: 'Contoh: Nusa Tenggara Timur' },
    periode: { type: 'string', description: 'Format YYYY-MM' }
  }, required: ['komoditas'] }
}];

const teks = (t, isError = false) => ({ content: [{ type: 'text', text: t }], isError });
const bersih = v => String(v || '').trim().toLowerCase().slice(0, 80);

function cari(a) {
  if (!DATA.baris.length) return teks('Data harga belum diisi. Jangan mengarang harga.', true);
  const k = bersih(a.komoditas), p = bersih(a.provinsi), w = bersih(a.periode);
  if (!k) return teks('Sebutkan komoditasnya.', true);
  let r = DATA.baris.filter(x => x.komoditas.toLowerCase().includes(k) && (!p || x.provinsi.toLowerCase() === p) && (!w || x.periode === w));
  if (!r.length) return teks('Tidak ada data yang cocok. Jangan mengarang harga.', true);
  if (!w) { const baru = r.map(x => x.periode).sort().pop(); r = r.filter(x => x.periode === baru); }
  return teks(JSON.stringify({ sumber: DATA.sumber, url: DATA.url, diambil: DATA.diambil, jumlah: r.length, hasil: r.slice(0, 50) }));
}

function jawab(m) {
  const ok = result => ({ jsonrpc: '2.0', id: m.id, result });
  const gagal = (code, message) => ({ jsonrpc: '2.0', id: m.id, error: { code, message } });
  if (m.method === 'initialize') return ok({ protocolVersion: m.params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'sppg-harga-pangan', version: '1.0.0' } });
  if (m.method === 'ping') return ok({});
  if (m.method === 'tools/list') return ok({ tools: TOOLS });
  if (m.method === 'tools/call') return m.params?.name === 'cari_harga_pangan' ? ok(cari(m.params.arguments || {})) : gagal(-32602, 'Tool tidak dikenal');
  return gagal(-32601, 'Method tidak dikenal');
}

module.exports = (req, res) => {
  const asal = req.headers.origin;
  if (asal && asal !== 'https://sppg-nu.vercel.app') return res.status(403).end();
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).end(); }
  let m; try { m = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { m = null; }
  if (!m || Array.isArray(m) || m.jsonrpc !== '2.0') return res.status(400).json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Permintaan tidak sah' } });
  if (m.id === undefined) return res.status(202).end();
  return res.status(200).json(jawab(m));
};
