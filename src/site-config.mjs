export const site = {
  name: 'İzmir Uzman Elektrik',
  origin: (process.env.SITE_ORIGIN || 'https://izmiruzmanelektrik.com').replace(/\/+$/, ''),
  basePath: (process.env.SITE_BASE_PATH || '').replace(/\/+$/, ''),
  preview: process.env.SITE_PREVIEW === 'true',
  phoneDisplay: '0 (542) 835 35 60',
  phoneE164: '+905428353560',
  whatsappE164: '',
  address: '',
  addressConfirmed: false,
  hours: '7/24 (haftanın her günü, 24 saat)',
  areas: ['Buca', 'Karabağlar', 'Konak', 'Balçova', 'Gaziemir'],
};

export const areaLabel = new Intl.ListFormat('tr', { style: 'long', type: 'conjunction' }).format(site.areas);
export const siteUrl = site.origin + site.basePath;

export function validatePublication(config) {
  if (config.preview) return;
  if (!/^\+90\d{10}$/.test(config.phoneE164)) throw new Error('Yayın için gerçek telefon numarası gerekli.');
  const displayedDigits = String(config.phoneDisplay).replace(/\D/g, '');
  const displayedE164 = '+' + (displayedDigits.startsWith('0') ? '90' + displayedDigits.slice(1) : displayedDigits);
  if (displayedE164 !== config.phoneE164) throw new Error('Yayında görünen telefon, aranan gerçek telefonla aynı olmalı.');
  if (config.addressConfirmed && (!config.address || /örnek|eklenecek|xxx/i.test(config.address))) throw new Error('Herkese açık adres doğrulanmış olmalı.');
  if (!config.origin.startsWith('https://') || /localhost|\.example/.test(config.origin)) throw new Error('Yayın için gerçek HTTPS site adresi gerekli.');
}
