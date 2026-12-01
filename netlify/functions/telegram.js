exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body);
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

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false })
    };
  }
};
