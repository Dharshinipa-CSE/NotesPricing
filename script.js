const toggleButtons = document.querySelectorAll(".toggle button");
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const status = document.getElementById("status");

// Show the prices for "monthly" or "yearly"
function setPeriod(period) {
  prices.forEach((price) => (price.textContent = price.dataset[period]));
  units.forEach((unit) => {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });
  toggleButtons.forEach((button) => {
    const selected = button.id === period;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", selected);
  });
  status.textContent = "";
}

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => setPeriod(button.id));
});

// Confirm which plan was chosen
document.querySelectorAll(".cta").forEach((button) => {
  button.addEventListener("click", () => {
    const period = document.querySelector(".toggle .active").id;
    status.textContent = `You chose the ${button.dataset.plan} plan (${period} billing). This is a demo, so nothing is charged.`;
  });
});
