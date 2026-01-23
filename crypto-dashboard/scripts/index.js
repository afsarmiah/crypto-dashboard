const API_KEY = 'CG-v43tmgaotRRqHcH5dXrgSV4X';
const ROOT_URL = 'https://api.coingecko.com/api/v3/';
const ENDPOINT = '/coins/markets';
const OPTIONS = {
  method: 'GET',
  headers: {
    'x-cg-demo-api-key': `${API_KEY}`,
  },
};

const bitcoinCurrentPrice = document.getElementById('bitcoin-price');

async function getCryptoPrices() {
  try {
    const response = await fetch(
      `${ROOT_URL}${ENDPOINT}?vs_currency=gbp&ids=bitcoin,ethereum,binancecoin,tether,the-sandbox,act-i-the-ai-prophecy`,
      OPTIONS,
    );

    if (!response.ok) {
      throw response;
    }

    console.log(response);

    const data = await response.json();
    console.log('data', data);

    render(data);
  } catch (err) {
    console.log(err);
  }
}

getCryptoPrices();

function render(data) {
  const container = document.getElementById('container');
  container.innerHTML = ''; // ADDED THIS

  data.forEach((coin) => {
    // card.innerHTML =  // REMOVED this

    const card = document.createElement('div'); // ADDED THIS IN THE LOOP
    card.className = 'card'; //ADDED THIS

    card.innerHTML = `<div class="card__header">
        <img class="card__img" aria-hidden="true" src="${coin.image}" alt="${coin.name}"/>
        <h2 class="card__title"> ${coin.name} <span class="card__title-abbr">(${coin.symbol.toUpperCase()})</span>
        </h2>
      </div>
    </div>


    <dl class="card__info">
    <div class="card__row">
      <dt class="card__label">Current Price</dt>
      <dd class=" card__value">£${coin.current_price}<span class="card__percentage"><i
      class="fa-solid fa-caret-down card__icon"></i>${coin.price_change_percentage_24h}</span></dd>
        </div>

      <div class="card__row">
      <dt class="card__label">All-Time High</dt>
      <dd class="card__value">£${coin.ath}</dd>
      </div>

      <div class="card__row">
        <dt class="card__label">All-Time Low</dt>
        <dd class="card__value">£${coin.atl}</dd>
        </div>

      <div class="card__row">
        <dt class="card__label">Market Cap</dt>
          <dd class="card__value">£${coin.market_cap}</dd>
        </div>
          </dl>`;

    container.append(card); // ADDED THIS INSIDE THE LOOP
  });
}

// function renderCryptoPrices(data) {
//   data.forEach(({ id, current_price }) => {
//     console.log(id);
//     console.log(current_price);
//     const priceEl = document.querySelector(`[data-coin="${id}"]`);
//     if (!priceEl) return;

//     priceEl.textContent = current_price;
//   });
// }

// function renderCryptoData(data) {
//   data.forEach(
//     ({
//       name,
//       symbol,
//       id,
//       current_price,
//       ath,
//       atl,
//       market_cap,
//       price_change_percentage_24h,
//     }) => {
//       // const cryptoName = document.querySelector(`[data-name="${name}"]`);
//       // cryptoName.innerHTML = `${name}`;

//       const allTimeHigh = document.querySelector(`[data-ath='${ath}']`);
//       allTimeHigh.textContent = ath;
//     },
//   );
// }
