/* ==========================================
   FLOATING BUTTONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const topBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      topBtn.classList.add("show");
    } else {
      topBtn.classList.remove("show");
    }
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  });
});
const floating = document.querySelector(".floating-btn");

if (!floating) return;
