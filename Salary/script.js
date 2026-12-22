document.getElementById("calcSalary").addEventListener("click", () => {
  const basic = parseFloat(document.getElementById("basic").value) || 0;
  const hra = parseFloat(document.getElementById("hra").value) || 0;
  const allowance = parseFloat(document.getElementById("allowance").value) || 0;
  const pf = parseFloat(document.getElementById("pf").value) || 0;
  const output = document.getElementById("salaryOutput");

  if (basic <= 0) {
    output.innerHTML = `<p style="color:#dc2626;">Please enter a valid Basic Salary.</p>`;
    output.classList.remove("hidden");
    return;
  }

  const grossSalary = basic + hra + allowance;
  const netMonthly = grossSalary - pf;
  const netAnnual = netMonthly * 12;

  output.innerHTML = `
    <div class="slip-item"><span>Gross Monthly Salary:</span><strong>₹${grossSalary.toLocaleString("en-IN")}</strong></div>
    <div class="slip-item"><span>Total Deductions:</span><span style="color:#dc2626;">- ₹${pf.toLocaleString("en-IN")}</span></div>
    <div class="slip-net"><span>Net Monthly Take-Home:</span><span>₹${netMonthly.toLocaleString("en-IN")}</span></div>
    <div class="slip-item" style="margin-top:8px; margin-bottom:0;"><span>Annual Net Package:</span><strong>₹${netAnnual.toLocaleString("en-IN")}</strong></div>
  `;
  output.classList.remove("hidden");
});