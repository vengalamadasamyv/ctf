const tabs = document.querySelectorAll(".kt-tab");
const cards = document.querySelectorAll(".kt-card");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    // Active state
    tabs.forEach(t => t.classList.remove("is-active"));
    tab.classList.add("is-active");

    const filter = tab.dataset.filter;

    cards.forEach(card => {
      if (filter === "all") {
        card.style.display = "block";
      } else {
        card.style.display =
          card.dataset.card === filter ? "block" : "none";
      }
    });
  });
});

document.querySelectorAll(".process-item").forEach((item) => {
  let random = Math.random() * 2 + 3;
  item.style.animationDuration = `${random}s`;
});

// Optional speed control (advanced)
document.querySelectorAll(".ts-track").forEach(track => {
  track.style.animationDuration = "25s";
});
