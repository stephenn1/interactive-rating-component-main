const mainContainer = document.querySelector(".container");
const thankContainer = document.querySelector(".thank-you");
const submitButton = document.getElementById("submit");
const ratingButton = document.getElementById("rate-btn");
const rates = document.querySelectorAll(".btn");
const rating = document.getElementById("rating");

submitButton.addEventListener("click", () => {
  thankContainer.classList.remove("hidden");
  mainContainer.classList.add("hidden");
});

ratingButton.addEventListener("click", () => {
  mainContainer.classList.remove("hidden");
  thankContainer.classList.add("hidden");
});

rates.forEach((rate) => {
  rate.addEventListener("click", () => {
    rating.innerHTML = rate.innerHTML;
  });
});
