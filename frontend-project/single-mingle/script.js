// script.js
document.addEventListener("DOMContentLoaded", function () {
  const singleBtn = document.getElementById("singleBtn");
  const mingleBtn = document.getElementById("mingleBtn");
  const startSection = document.getElementById("startSection");
  const loveSection = document.getElementById("loveSection");
  const countdownSection = document.getElementById("countdownSection");
  const loveDateInput = document.getElementById("loveDate");
  const resultDiv = document.getElementById("countdownResult");
  const backArrow = document.getElementById("backArrow");

  // Handle single
  singleBtn.addEventListener("click", function () {
    alert("Don't worry, your story will come 💛");
  });

  // Handle mingle
  mingleBtn.addEventListener("click", function () {
    startSection.style.display = "none";
    loveSection.style.display = "block";
    loveSection.classList.add("fade-in");
  });

  // Back arrow click
  backArrow.addEventListener("click", function () {
    loveSection.style.display = "none";
    countdownSection.style.display = "none";
    startSection.style.display = "block";
  });

  // Submit love date
  document.getElementById("submitDate").addEventListener("click", function () {
    const dateValue = loveDateInput.value;
    if (!dateValue) {
      alert("Please select a date 💗");
      return;
    }

    const loveDate = new Date(dateValue);
    const today = new Date();
    const diffTime = Math.abs(today - loveDate);
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    resultDiv.innerHTML = `
      <h2>You both have been together for:</h2>
      <h3>💖 ${days} Days 💖</h3>
    `;

    loveSection.style.display = "none";
    countdownSection.style.display = "block";
    countdownSection.classList.add("slide-in");
  });
});