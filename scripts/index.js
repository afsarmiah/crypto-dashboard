const API_KEY = 'CG-v43tmgaotRRqHcH5dXrgSV4X';
const ROOT_URL = 'https://api.coingecko.com/api/v3/';
const ENDPOINT = '/coins/markets';
const OPTIONS = {
  method: 'GET',
  headers: {
    'x-cg-demo-api-key': `${API_KEY}`,
  },
};

async function getCryptoPrices() {
  try {
    const response = await fetch(
      `${ROOT_URL}${ENDPOINT}?vs_currency=gbp&ids=bitcoin,ethereum,binancecoin,tether,the-sandbox,act-i-the-ai-prophecy`,
      OPTIONS,
    );

    console.log('response', response);

    if (!response.ok) {
      throw new Error(
        `CoinGecko request failed with status ${response.status}`,
      );
    }

    console.log('responseposterror', response);

    const data = await response.json();
    console.log('data', data);

    render(data);
  } catch (err) {
    console.error('Failed to load prices:', err);
    container.textContent = 'Could not load prices. Please try again later.';
  }
}

getCryptoPrices();

function render(data) {
  const container = document.getElementById('container');
  container.innerHTML = ''; // ADDED THIS

  data.forEach((coin) => {
    // card.innerHTML =  // REMOVED THIS

    const card = document.createElement('div'); // ADDED THIS IN THE LOOP
    card.className = 'card'; //ADDED THIS

    const isPositive = coin.price_change_percentage_24h >= 0;

    const iconClass = isPositive ? 'fa-caret-up' : 'fa-caret-down';

    const percentageClass = isPositive
      ? 'card__percentage card__percentage--up'
      : 'card__percentage card__percentage--down';

    card.innerHTML = `<div class="card__header">
        <img class="card__img" aria-hidden="true" src="${coin.image}" alt="${coin.name}"/>
        <h2 class="card__title"> ${coin.name} <span class="card__title-abbr">(${coin.symbol.toUpperCase()})</span>
        </h2>
      </div>

    <dl class="card__info">
    <div class="card__row">
      <dt class="card__label">Current Price</dt>
      <dd class=" card__value">${priceFormatter.format(coin.current_price)}<span class="${percentageClass}"><i
      class="fa-solid ${iconClass} card__icon"></i>${coin.price_change_percentage_24h.toFixed(2)}%</span></dd>
        </div>

      <div class="card__row">
      <dt class="card__label">All-Time High</dt>
      <dd class="card__value">${priceFormatter.format(coin.ath)}</dd>
      </div>

      <div class="card__row">
        <dt class="card__label">All-Time Low</dt>
        <dd class="card__value">${priceFormatter.format(coin.atl)}</dd>
        </div>

      <div class="card__row">
        <dt class="card__label">Market Cap</dt>
          <dd class="card__value">${priceFormatter.format(coin.market_cap)}</dd>
        </div>
          </dl>`;

    container.append(card); // ADDED THIS INSIDE THE LOOP
  });
}

const priceFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat('en-GB', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: 'always',
});
