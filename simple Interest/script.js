document.getElementById("calcSiBtn").addEventListener("click", () => {
  const p = parseFloat(document.getElementById("principal").value);
  const r = parseFloat(document.getElementById("rate").value);
  const t = parseFloat(document.getElementById("time").value);
  const unit = document.getElementById("timeUnit").value;
  const resultPanel = document.getElementById("siResult");

  if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || r <= 0 || t <= 0) {
    resultPanel.innerHTML = `<span style="color:#be123c;">Please enter valid positive numbers in all fields.</span>`;
    resultPanel.classList.remove("hidden");
    return;
  }

  if (unit === "months") {
    t = t / 12;
  }

  const interest = (p * r * t) / 100;
  const totalAmount = p + interest;

  resultPanel.innerHTML = `
    <div>
    <strong>Principal Amount:</strong> ₹${p.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
    </div>
    <div>
    <strong>Simple Interest:</strong> ₹${interest.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
    </div>
    <div style="margin-top:6px; padding-top:6px; border-top:1px dashed #fda4af; font-size:16px;">
      <strong>
      Total Payable/Maturity:</strong> ₹${totalAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
    </div>
  `;
  resultPanel.classList.remove("hidden");
});