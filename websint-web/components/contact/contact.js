/* ==========================================
   WEBSINT CONTACT
========================================== */

document.addEventListener("componentsLoaded", () => {
  const WHATSAPP_NUMBER = "918292813953";
  const EMAIL = "websintinfo@gmail.com";

  /* ==========================================
       EMAIL FORM
    ========================================== */

  const emailForm = document.getElementById("emailForm");

  if (emailForm) {
    emailForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("emailName").value.trim();
      const message = document.getElementById("emailMessage").value.trim();

      if (!name || !message) {
        showToast("Please fill all fields.");

        return;
      }

      const subject = encodeURIComponent("Project Inquiry - WEBSINT");

      const body = encodeURIComponent(
        `Hello WEBSINT,

My Name : ${name}

Project Requirement :

${message}

Please contact me.

Thank You.`,
      );

      window.location.assign(`mailto:${EMAIL}?subject=${subject}&body=${body}`);

      emailForm.reset();
    });
  }

  /* ==========================================
       WHATSAPP FORM
    ========================================== */

  const whatsappForm = document.getElementById("whatsappForm");

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("waName").value.trim();
      const message = document.getElementById("waMessage").value.trim();

      if (!name || !message) {
        showToast("Please fill all fields.");

        return;
      }

      const text = encodeURIComponent(
        `Hello WEBSINT,

I'm ${name}.

Project Requirement:

${message}

Please contact me.
Thank You.`,
      );

      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,

        "_blank",
      );

      whatsappForm.reset();
    });
  }

  /* ==========================================
       COPY BUTTONS
    ========================================== */

  const copyButtons = document.querySelectorAll(".copy-btn");

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);

        showToast("Copied Successfully.");
      } catch {
        showToast("Copy Failed.");
      }
    });
  });
});

/* ==========================================
   TOAST
========================================== */

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");

    toast.className = "toast";

    document.body.appendChild(toast);
  }

  toast.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
