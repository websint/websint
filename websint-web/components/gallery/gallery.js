/* ==========================================
   WEBSINT GALLERY
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ===========================
       FILTER
    ============================ */

  const filterButtons = document.querySelectorAll(".gallery-filter button");

  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      button.classList.add("active");

      const filter = button.dataset.filter;

      galleryItems.forEach((item) => {
        if (filter === "all" || item.classList.contains(filter)) {
          item.style.display = "block";

          setTimeout(() => {
            item.style.opacity = "1";

            item.style.transform = "scale(1)";
          }, 50);
        } else {
          item.style.opacity = "0";

          item.style.transform = "scale(.9)";

          setTimeout(() => {
            item.style.display = "none";
          }, 200);
        }
      });
    });
  });

  /* ===========================
       LIGHTBOX
    ============================ */

  const lightbox = document.createElement("div");

  lightbox.className = "gallery-lightbox";

  lightbox.innerHTML = `

        <span class="gallery-close">&times;</span>

        <img class="gallery-lightbox-img">

        <button class="gallery-prev">

            &#10094;

        </button>

        <button class="gallery-next">

            &#10095;

        </button>

    `;

  document.body.appendChild(lightbox);

  const images = [...document.querySelectorAll(".gallery-item img")];

  const lightboxImg = lightbox.querySelector(".gallery-lightbox-img");

  let current = 0;

  function openImage(index) {
    current = index;

    lightbox.classList.add("active");

    lightboxImg.src = images[current].src;
  }

  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      openImage(index);
    });
  });

  lightbox.querySelector(".gallery-close").onclick = () => {
    lightbox.classList.remove("active");
  };

  lightbox.onclick = (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }
  };

  lightbox.querySelector(".gallery-next").onclick = () => {
    current++;

    if (current >= images.length) {
      current = 0;
    }

    lightboxImg.src = images[current].src;
  };

  lightbox.querySelector(".gallery-prev").onclick = () => {
    current--;

    if (current < 0) {
      current = images.length - 1;
    }

    lightboxImg.src = images[current].src;
  };

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") {
      lightbox.classList.remove("active");
    }

    if (e.key === "ArrowRight") {
      lightbox.querySelector(".gallery-next").click();
    }

    if (e.key === "ArrowLeft") {
      lightbox.querySelector(".gallery-prev").click();
    }
  });
});
