function formatMoney(n) {
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calculate() {
  const principal = Number(document.getElementById("principal").value);
  const ratePct = Number(document.getElementById("rate").value);
  const years = Number(document.getElementById("years").value);
  const monthly = Number(document.getElementById("monthly").value);

  const resultEl = document.getElementById("result");

  // Basic validation
  if (!isFinite(principal) || !isFinite(ratePct) || !isFinite(years) || !isFinite(monthly)) {
    resultEl.textContent = "Please enter numbers in all fields.";
    return;
  }
  if (principal < 0 || ratePct < 0 || years < 0 || monthly < 0) {
    resultEl.textContent = "Please use non-negative numbers.";
    return;
  }

  const rate = ratePct / 100;
  const months = Math.round(years * 12);
  const monthlyRate = rate / 12;

  let balance = principal;

  for (let i = 0; i < months; i++) {
    balance = balance * (1 + monthlyRate) + monthly;
  }

  resultEl.textContent = `Final Balance: $${formatMoney(balance)}`;
}

document.getElementById("calcBtn").addEventListener("click", calculate);
