/* ==========================================
   WEBSINT PORTFOLIO
========================================== */

document.addEventListener("componentsLoaded", () => {
  const filterButtons = document.querySelectorAll(".portfolio-filter button");

  const cards = document.querySelectorAll(".project-card");

  const searchInput = document.getElementById("portfolioSearch");

  /* =====================================
       FILTER
    ===================================== */

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      cards.forEach((card) => {
        if (filter === "all") {
          showCard(card);
        } else if (card.classList.contains(filter)) {
          showCard(card);
        } else {
          hideCard(card);
        }
      });
    });
  });

  /* =====================================
       SEARCH
    ===================================== */

  searchInput.addEventListener("keyup", () => {
    const keyword = searchInput.value.toLowerCase();

    cards.forEach((card) => {
      const title = card.querySelector("h3").innerText.toLowerCase();

      const description = card.querySelector("p").innerText.toLowerCase();

      if (title.includes(keyword) || description.includes(keyword)) {
        showCard(card);
      } else {
        hideCard(card);
      }
    });
  });
});

/* =====================================
   SHOW
===================================== */

function showCard(card) {
  card.style.display = "flex";

  setTimeout(() => {
    card.style.opacity = "1";

    card.style.transform = "scale(1)";
  }, 50);
}

/* =====================================
   HIDE
===================================== */

function hideCard(card) {
  card.style.opacity = "0";

  card.style.transform = "scale(.92)";

  setTimeout(() => {
    card.style.display = "none";
  }, 200);
}

/* =======================================
PORTFOLIO MODAL
======================================= */

const modal = document.getElementById("portfolioModal");

const detailsButtons = document.querySelectorAll(".project-buttons button");

const closeButtons = document.querySelectorAll(".modal-close");

detailsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");

    const image = card.querySelector("img").src;

    const title = card.querySelector("h3").innerText;

    const description = card.querySelector("p").innerText;

    const oldPrice = card.querySelector(".old").innerText;

    const offer = card.querySelector(".offer").innerText;

    document.getElementById("modalImage").src = image;

    document.getElementById("modalTitle").innerText = title;

    document.getElementById("modalDescription").innerText = description;

    document.getElementById("modalOld").innerText = oldPrice;

    document.getElementById("modalOffer").innerText = offer;

    const tech = document.getElementById("modalTech");

    tech.innerHTML = "";

    card.querySelectorAll(".stack span").forEach((item) => {
      tech.innerHTML += `<span>${item.innerText}</span>`;
    });

    modal.classList.add("active");
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("active");
  });
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
