const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#hovedmeny');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menu.classList.toggle('is-open', !isOpen);
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

const searchInput = document.querySelector('#utstillings-sok');
const cards = [...document.querySelectorAll('.card')];
const searchStatus = document.querySelector('#soke-status');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLocaleLowerCase('no');
  let visibleCount = 0;

  cards.forEach((card) => {
    const matches = card.textContent.toLocaleLowerCase('no').includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  searchStatus.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? 'utstilling funnet' : 'utstillinger funnet'}`
    : '';
});

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

const backToTop = document.querySelector('.back-to-top');
const updateBackToTop = () => backToTop.classList.toggle('is-visible', window.scrollY > 500);
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
