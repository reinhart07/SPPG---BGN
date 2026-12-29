// Perantara chatbot SPPG. Token tetap di server, tidak pernah dikirim ke browser.
// Environment Variables di Vercel: SPPG_CHAT_BASE_URL dan SPPG_CHAT_TOKEN
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ galat: 'Gunakan metode POST.' });

  const base = (process.env.SPPG_CHAT_BASE_URL || '').replace(/\/+$/, '');
  const token = process.env.SPPG_CHAT_TOKEN;
  if (!base || !token) return res.status(503).json({ galat: 'Chatbot belum disambungkan (Environment Variables belum diisi).' });

  const { pesan, session_id } = req.body || {};
  if (typeof pesan !== 'string' || !pesan.trim() || pesan.length > 500)
    return res.status(400).json({ galat: 'Pesan kosong atau lebih dari 500 karakter.' });
  if (typeof session_id !== 'string' || !/^[A-Za-z0-9-]{8,64}$/.test(session_id))
    return res.status(400).json({ galat: 'Sesi tidak valid. Muat ulang halaman.' });

  try {
    const r = await fetch(base + '/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ pesan: pesan.trim(), session_id }),
      signal: AbortSignal.timeout(55000),
    });
    const data = await r.json().catch(() => null);
    const sisa = r.headers.get('x-kuota-sisa');
    if (r.status === 429) return res.status(429).json({ galat: 'Kuota harian chatbot habis. Direset pukul 00.00 WIB.' });
    if (r.status === 401) return res.status(502).json({ galat: 'Token chatbot tidak berlaku. Hubungi pengelola.' });
    if (!r.ok || !data || typeof data.jawaban !== 'string')
      return res.status(502).json({ galat: 'Server chatbot bermasalah (kode ' + r.status + ').' });
    return res.status(200).json({ jawaban: data.jawaban, sisa });
  } catch (e) {
    return res.status(504).json({ galat: 'Server chatbot tidak merespons. Pastikan aplikasinya sudah di-publish dan aktif.' });
  }
};
module.exports.config = { maxDuration: 60 };