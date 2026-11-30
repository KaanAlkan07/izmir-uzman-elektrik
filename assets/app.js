document.documentElement.classList.add('js');

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('site-nav');
function closeMenu(returnFocus = false) {
  menuToggle.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open');
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('is-open', !expanded);
});
menu.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
matchMedia('(min-width: 701px)').addEventListener('change', () => closeMenu());

const form = document.getElementById('service-request');
const region = document.getElementById('region');
const service = document.getElementById('service');
const prepared = document.getElementById('prepared-message');
const dialog = document.getElementById('contact-dialog');
const dialogMessage = document.getElementById('dialog-message');
const copyButton = document.getElementById('copy-message');
const copyStatus = document.getElementById('copy-status');
const preview = document.body.dataset.preview === 'true';
let message = '';

function updateMessage() {
  if (!form) return;
  message = `Merhaba, ${region.value} bölgesinde ${service.value.toLocaleLowerCase('tr-TR')} için bilgi almak istiyorum. Uygun servis zamanı ve ücretlendirme hakkında bilgi verebilir misiniz?`;
  prepared.textContent = message;
}
function showPreview(kind) {
  dialogMessage.hidden = kind !== 'whatsapp';
  copyButton.hidden = kind !== 'whatsapp';
  dialogMessage.textContent = message || 'Merhaba, elektrik hizmetleriniz hakkında bilgi almak istiyorum.';
  copyStatus.textContent = '';
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else location.href = `${document.body.dataset.basePath || ''}/iletisim/`;
}
document.querySelectorAll('[data-contact]').forEach(link => {
  link.addEventListener('click', event => {
    if (preview) {
      event.preventDefault();
      showPreview(link.dataset.contact);
    } else if (link.dataset.contact === 'whatsapp' && message) {
      link.href = `https://wa.me/${document.body.dataset.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
    }
  });
});
if (form) {
  const params = new URLSearchParams(location.search);
  for (const [name, select] of [['bolge',region],['hizmet',service]]) {
    const value = params.get(name);
    if ([...select.options].some(option => option.value === value)) select.value = value;
  }
  updateMessage();
  form.addEventListener('change',updateMessage);
  form.addEventListener('submit',event => {
    event.preventDefault();
    updateMessage();
    if (preview) showPreview('whatsapp');
    else location.href = `https://wa.me/${document.body.dataset.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
  });
}
dialog.querySelectorAll('.dialog-close,.dialog-dismiss').forEach(button => button.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(dialogMessage.textContent);
    copyStatus.textContent = 'Mesaj kopyalandı.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(dialogMessage);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Mesajı seçtik. Cihazınızın kopyalama seçeneğini kullanabilirsiniz.';
  }
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }),{threshold:.08});
  document.querySelectorAll('[data-reveal]').forEach(element=>observer.observe(element));
}
