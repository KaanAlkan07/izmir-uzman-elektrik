export const site = {
  name: 'İzmir Uzman Elektrik',
  origin: (process.env.SITE_ORIGIN || 'https://kaanalKan07.github.io').replace(/\/+$/, ''),
  basePath: (process.env.SITE_BASE_PATH || '').replace(/\/+$/, ''),
  preview: true,
  phoneDisplay: '0 (5XX) XXX XX XX',
  phoneE164: '',
  whatsappE164: '',
  address: 'Örnek Mahallesi, Örnek Sokak No: 00, İzmir',
  addressConfirmed: false,
  hours: 'Çalışma saatleri yakında paylaşılacak.',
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
  if (!/^\+90\d{10}$/.test(config.whatsappE164)) throw new Error('Yayın için gerçek WhatsApp telefon numarası gerekli.');
  if (!config.addressConfirmed || !config.address || /örnek|eklenecek|xxx/i.test(config.address)) throw new Error('Yayın için onaylı gerçek adres gerekli.');
  if (!config.origin.startsWith('https://') || /localhost|\.example/.test(config.origin)) throw new Error('Yayın için gerçek HTTPS site adresi gerekli.');
}
