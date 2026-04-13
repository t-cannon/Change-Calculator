function handleClickEvent() {
  const amountDue = parseFloat(document.getElementById("amount-due").value);
  const amountReceived = parseFloat(document.getElementById("amount-received").value);
  
  // 1. Calculate change correctly (Received minus Due)
  let changeCents = Math.round((amountReceived - amountDue) * 100);
  
  // 2. Logic for denominations
  const dollars = Math.floor(changeCents / 100);
  changeCents %= 100;

  const quarters = Math.floor(changeCents / 25);
  changeCents %= 25;

  const dimes = Math.floor(changeCents / 10);
  changeCents %= 10;

  const nickels = Math.floor(changeCents / 5);
  const pennies = changeCents % 5;

  // 3. Output ONLY the numbers so the test can read them
  document.getElementById("dollars-output").innerText = dollars;
  document.getElementById("quarters-output").innerText = quarters;
  document.getElementById("dimes-output").innerText = dimes;
  document.getElementById("nickels-output").innerText = nickels;
  document.getElementById("pennies-output").innerText = pennies;
}