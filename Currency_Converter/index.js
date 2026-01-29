const inputCurrency = document.querySelector('#inputCurrency');
const outputCurrency = document.querySelector('#outputCurrency');
const worthFirst = document.querySelector('#worthFirst');
const worthSecond = document.querySelector('#worthSecond');
const exchangeRate = document.querySelector('.exchangeRate');

updateExchangeRate();
inputCurrency.addEventListener("change",updateExchangeRate);
outputCurrency.addEventListener("change",updateExchangeRate);
worthFirst.addEventListener("input",updateExchangeRate);

function updateExchangeRate() {
  fetch(`https://v6.exchangerate-api.com/v6/c67bcd184e41b909fef5536a/latest/${inputCurrency.value}`)
    .then((res) => res.json())
    .then((data) => {
      const rate = data.conversion_rates[outputCurrency.value]
      console.log(rate);
      exchangeRate.innerText = `1 ${inputCurrency.value} = ${rate + " " + outputCurrency.value}`

      worthSecond.value = (worthFirst.value * rate); 
    });
}


