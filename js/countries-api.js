const flagButtons = [...document.querySelectorAll('.flag-button')];
const flagDetail = document.querySelector('.flag-detail');
const countryData = new Map();
const countryFields = 'name,flag,capital,region,currencies,languages,callingCodes';

async function loadCountryData() {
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
}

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
