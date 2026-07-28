/* ==========================================
   WEBSINT COMPONENT LOADER
========================================== */

const components = [
  {
    id: "topbar",
    file: "components/topbar/topbar.html",
  },

  {
    id: "navbar",
    file: "components/navbar/navbar.html",
  },

  {
    id: "hero",
    file: "components/hero/hero.html",
  },

  {
    id: "trusted-tech",
    file: "components/trusted-tech/trusted-tech.html",
  },

  {
    id: "about",
    file: "components/about/about.html",
  },

  {
    id: "services",
    file: "components/services/services.html",
  },

  {
    id: "technology",
    file: "components/technology/technology.html",
  },

  {
    id: "portfolio",
    file: "components/portfolio/portfolio.html",
  },

  {
    id: "testimonials",
    file: "components/testimonials/testimonials.html",
  },

  {
    id: "gallery",
    file: "components/gallery/gallery.html",
  },

  {
    id: "contact",
    file: "components/contact/contact.html",
  },

  {
    id: "footer",
    file: "components/footer/footer.html",
  },

  {
    id: "floating",
    file: "components/floating/floating.html",
  },
];

/* ==========================================
   LOAD COMPONENTS
========================================== */

async function loadComponents() {
  for (const component of components) {
    const container = document.getElementById(component.id);

    if (!container) continue;

    try {
      const response = await fetch(component.file);

      const html = await response.text();

      container.innerHTML = html;
    } catch (error) {
      console.error(
        `Failed to load ${component.file}`,

        error,
      );
    }
  }
}

loadComponents().then(() => {
  console.log("Dispatching componentsLoaded");
  document.dispatchEvent(new Event("componentsLoaded"));
});
