const FALLBACK_CITIES = [
  "м. Київ", "м. Харків", "м. Одеса", "м. Дніпро", "м. Львів",
  "м. Запоріжжя", "м. Кривий Ріг", "м. Миколаїв", "м. Вінниця",
  "м. Полтава", "м. Миргород (Полтавська обл.)", "м. Кременчук (Полтавська обл.)",
  "м. Лубни (Полтавська обл.)", "м. Горішні Плавні (Полтавська обл.)",
  "м. Чернігів", "м. Черкаси", "м. Хмельницький", "м. Чернівці",
  "м. Житомир", "м. Суми", "м. Рівне", "м. Івано-Франківськ",
  "м. Кам'янське", "м. Тернопіль", "м. Кропивницький", "м. Луцьк",
  "м. Біла Церква", "м. Ужгород", "м. Бровари", "м. Бориспіль"
];

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { calledMethod, methodProperties } = req.body || {};
  const query = (methodProperties?.CityName || methodProperties?.FindByString || '').toLowerCase().trim();

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const npEndpoint = 'https://' + 'api.novaposhta.ua' + '/v2.0/json/';
    const response = await fetch(npEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
      signal: controller.signal
    });
    clearTimeout(timer);

    const data = await response.json();
    if (data && data.success) return res.status(200).json(data);
    throw new Error('NP API fallback');
  } catch (error) {
    if (calledMethod === 'searchSettlements') {
      const matched = FALLBACK_CITIES
        .filter(c => c.toLowerCase().includes(query))
        .map((c, idx) => ({ DeliveryCity: 'fallback_' + idx, Present: c }));
      return res.status(200).json({ success: true, data: [{ Addresses: matched }] });
    }
    if (calledMethod === 'getWarehouses') {
      const list = Array.from({ length: 30 }, (_, i) => ({
        Description: `Відділення №${i + 1} (або вкажіть номер у коментарі)`
      }));
      const postomats = Array.from({ length: 20 }, (_, i) => ({
        Description: `Поштомат №${1001 + i} (Нова Пошта)`
      }));
      return res.status(200).json({ success: true, data: [...list, ...postomats] });
    }
    return res.status(200).json({ success: false, data: [] });
  }
}
