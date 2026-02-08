const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const filterButtons = document.querySelectorAll(".chip");
const alterCards = document.querySelectorAll(".alter");
const posts = document.querySelectorAll(".post");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    alterCards.forEach((card) => {
      const show = filter === "all" || card.dataset.name === filter;
      card.style.display = show ? "block" : "none";
    });

    posts.forEach((post) => {
      const show = filter === "all" || post.dataset.alter === filter;
      post.style.display = show ? "block" : "none";
    });
  });
});

document.querySelectorAll("[data-expand]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const extra = btn.nextElementSibling;
    if (!extra) return;

    extra.classList.toggle("hidden");
    btn.textContent = extra.classList.contains("hidden") ? "Leer más" : "Leer menos";
  });
});
