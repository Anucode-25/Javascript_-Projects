document.getElementById("btn").addEventListener("click", function () {
  const grams = parseFloat(document.getElementById("grams").value);
  const result = document.getElementById("result");

  if (isNaN(grams) || grams <= 0) {
    result.textContent = "Please enter valid grams";
    return;
  }

  const pavun = grams / 8;
  result.textContent = pavun + " Pavun";
});