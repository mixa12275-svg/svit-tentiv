export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false });
  }

  try {
    const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const BOT_TOKEN = '9044214242:AAGUGmSHFeHzRqxzBLhHfdmMtolTBjOQTrI';
    const CHAT_IDS = ['9124168916', '6037575568'];

    const text = `🛒 НОВЕ ЗАМОВЛЕННЯ — СВІТ ТЕНТІВ!\n\n` +
                 `👤 Клієнт: ${data.name}\n` +
                 `📞 Телефон: ${data.phone}\n` +
                 `🚚 Доставка: ${data.delivery}\n\n` +
                 `📦 Товари:\n${data.items}\n\n` +
                 `💰 Разом до сплати: ${data.total} грн`;

    const url = 'https://api.' + 'telegram.org/bot' + BOT_TOKEN + '/sendMessage';

    for (const chatId of CHAT_IDS) {
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: text })
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false });
  }
}
