import { getLanguage } from './i18n.js';

document.addEventListener('DOMContentLoaded', () => {
  updateServiceRowTitles();
});

document.addEventListener('languageChanged', () => {
  updateServiceRowTitles();
});

function updateServiceRowTitles() {
  const isBn = getLanguage() === 'bn';
  document.querySelectorAll('.service-item-title').forEach(el => {
    const textEn = el.getAttribute('data-en');
    const textBn = el.getAttribute('data-bn');
    if (isBn && textBn) {
      el.textContent = textBn;
    } else if (textEn) {
      el.textContent = textEn;
    }
  });
}
