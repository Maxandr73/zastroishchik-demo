const WA_NUMBER = '79255550138';

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.link-more').forEach((link) => {
  link.addEventListener('click', () => {
    const select = document.getElementById('projectSelect');
    select.value = link.dataset.project;
  });
});

document.getElementById('visitForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const project = document.getElementById('projectSelect').value;
  const phone = document.getElementById('phone').value.trim();
  const text = encodeURIComponent(`Здравствуйте! Хочу записаться на просмотр: ${project}. Мой телефон: ${phone}`);
  window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank', 'noopener');
});
