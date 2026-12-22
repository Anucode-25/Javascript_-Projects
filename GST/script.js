document.getElementById("btn").addEventListener("click", function () {
  const amount = parseFloat(document.getElementById("amount").value);
  const gst = parseFloat(document.getElementById("gst").value);
  const gstAmt = document.getElementById("gstAmt");
  const totalAmt = document.getElementById("totalAmt");

  if (isNaN(amount) || amount <= 0) {
    gstAmt.textContent = "Please enter a valid amount";
    totalAmt.textContent = "";
    return;
  }

  const tax = (amount * gst) / 100;
  const total = amount + tax;

  gstAmt.textContent = "GST Amount: " + tax.toFixed(2);
  totalAmt.textContent = "Total Amount: " + total.toFixed(2);
});