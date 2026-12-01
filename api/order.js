export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false });
  }

  try {
    const data = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const BOT_TOKEN = '9044214242:AAGUGmSHFeHzRqxzBLhHfdmMtolTBjOQTrI';
    const CHAT_IDS = ['9124168916', '6037575568'];

    const cust = data.customer || {};
    const fullName = [cust.name || data.name, cust.surname || data.surname].filter(Boolean).join(' ') || 'Не вказано';
    const phone = cust.phone || data.phone || 'Не вказано';
    const delivery = data.delivery || 'Не вказано';
    const address = data.address || 'Не вказано';
    const payment = data.payment || 'Не вказано';
    const comment = data.comment ? `\n💬 Коментар: ${data.comment}` : '';

    const itemsText = Array.isArray(data.items)
      ? data.items.map((i, idx) => `${idx + 1}. ${i.title} — ${i.qty} шт. × ${i.price} грн = ${i.qty * i.price} грн`).join('\n')
      : String(data.items || 'Немає товарів');

    const text = `🛒 НОВЕ ЗАМОВЛЕННЯ — СВІТ ТЕНТІВ!\n\n` +
                 `👤 Клієнт: ${fullName}\n` +
                 `📞 Телефон: ${phone}\n` +
                 `🚚 Доставка: ${delivery}\n` +
                 `📍 Адреса / Відділення: ${address}\n` +
                 `💳 Оплата: ${payment}${comment}\n\n` +
                 `📦 Товари:\n${itemsText}\n\n` +
                 `💰 Разом до сплати: ${data.total || 0} грн`;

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
