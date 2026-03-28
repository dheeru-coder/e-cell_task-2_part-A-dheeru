async function convertCurrency() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("fromCurrency").value;
  let to = document.getElementById("toCurrency").value;
  let result = document.getElementById("result");

  // validation
  if (amount === "" || amount <= 0) {
    result.innerText = "Please enter valid amount";
    return;
  }

  result.innerText = "Loading...";

  try {
    // Free public API
    let response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);

    let data = await response.json();

    let rate = data.rates[to];

    let finalAmount = (amount * rate).toFixed(2);

    result.innerText = `${amount} ${from} = ${finalAmount} ${to}`;

  } catch (error) {
    result.innerText = "Error fetching data. Check internet.";
  }
}