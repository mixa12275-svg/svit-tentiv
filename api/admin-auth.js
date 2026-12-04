export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const { password } = req.body || {};
  const SECRET = process.env.ADMIN_PASS || 'J1609';
  if (password === SECRET) {
    return res.status(200).json({ ok: true });
  }
  return res.status(401).json({ ok: false });
}
