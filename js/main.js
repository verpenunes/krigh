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

const flagButtons = [...document.querySelectorAll('.flag-button')];
const flagDetail = document.querySelector('.flag-detail');
const countryData = new Map();

const countryFields = 'name,flag,capital,region,currencies,languages,callingCodes';
const loadCountryData = async () => {
  await Promise.all(flagButtons.map(async (button) => {
    const code = button.dataset.countryCode;

    try {
      const response = await fetch(`https://countries.dev/alpha/${code}?fields=${countryFields}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const country = await response.json();
      countryData.set(code, country);
      button.querySelector('.flag-emoji').textContent = country.flag || button.querySelector('.flag-emoji').textContent;
    } catch (error) {
      // Keep the built-in flag, name, and history available if the API is offline.
      console.warn(`Kunne ikke hente landsdata for ${code}.`, error);
    }
  }));
};

flagButtons.forEach((button) => {
  button.addEventListener('click', () => {
    flagButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    const country = countryData.get(button.dataset.countryCode);
    const details = [];

    if (country?.capital) {
      const capitals = Array.isArray(country.capital) ? country.capital.join(', ') : country.capital;
      details.push(`Hovedstad: ${capitals}`);
    }
    if (country?.region) details.push(`Region: ${country.region}`);
    if (country?.currencies?.length) details.push(`Valuta: ${country.currencies.map(({ code }) => code).join(', ')}`);

    const historicalInfo = `${button.querySelector('.flag-name').textContent}: ${button.dataset.info}`;
    flagDetail.textContent = details.length
      ? `${historicalInfo} ${details.join(' · ')}.`
      : historicalInfo;
  });
});

loadCountryData();

const flagMenu = document.querySelector('.flag-menu');
const updateFlagParallax = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const distance = Math.max(-12, Math.min(12, (flagMenu.getBoundingClientRect().top - window.innerHeight / 2) * -0.025));
  flagButtons.forEach((button, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    button.style.setProperty('--parallax-y', `${(distance * direction).toFixed(1)}px`);
  });
};

window.addEventListener('scroll', updateFlagParallax, { passive: true });
window.addEventListener('resize', updateFlagParallax);
updateFlagParallax();
