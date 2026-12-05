// ======================================
// COMPUMEN - JAVASCRIPT
// ======================================

// ESPERAR A QUE CARGUE EL DOCUMENTO

document.addEventListener("DOMContentLoaded", () => {
  // ======================================
  // MENÚ DE NAVEGACIÓN RESPONSIVE
  // ======================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  // Función para abrir y cerrar el menú

  function toggleMenu(forceClose = false) {
    if (!menuToggle || !navMenu) return;

    if (forceClose) {
      navMenu.classList.remove("active");
    } else {
      navMenu.classList.toggle("active");
    }

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú",
    );

    // Cambiar icono del botón

    menuToggle.textContent = isOpen ? "✕" : "☰";
  }

  // Abrir o cerrar al presionar el botón

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      toggleMenu();
    });

    // Cerrar al seleccionar una sección

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        toggleMenu(true);
      });
    });

    // Cerrar al hacer clic fuera del menú

    document.addEventListener("click", (event) => {
      const clickInsideMenu = navMenu.contains(event.target);
      const clickOnButton = menuToggle.contains(event.target);

      if (!clickInsideMenu && !clickOnButton) {
        toggleMenu(true);
      }
    });

    // Cerrar con la tecla ESC

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        toggleMenu(true);
        menuToggle.focus();
      }
    });

    // Cerrar menú al cambiar a pantalla grande

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        toggleMenu(true);
      }
    });
  }

  // ======================================
  // AÑO AUTOMÁTICO DEL PIE DE PÁGINA
  // ======================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }





  // =====================================
  // AMPLIAR IMÁGENES DE MUNDO TECNOLÓGICO
  // =====================================

  const techImages = document.querySelectorAll(".tech-card img");

  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox hidden";

  const enlargedImage = document.createElement("img");
  enlargedImage.alt = "";

  lightbox.appendChild(enlargedImage);
  document.body.appendChild(lightbox);

  techImages.forEach((img) => {
    img.addEventListener("click", () => {
      enlargedImage.src = img.src;
      enlargedImage.alt = img.alt;
      lightbox.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    enlargedImage.src = "";
    document.body.style.overflow = "";
  }

  lightbox.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });


  // ======================================
  // CABECERA FIJA COMPUMEN EN LOS ARTÍCULOS
  // ======================================

  const articles = document.querySelectorAll(
    ".tech-card .tech-article"
  );

  articles.forEach((article) => {
    const details = article.closest(".tech-card details");

    if (!details) return;

    if (details.querySelector(".compumen-article-signature")) {
      return;
    }

    const signature = document.createElement("div");

    signature.className = "compumen-article-signature";

    signature.innerHTML = `
      <div class="compumen-signature-content">

        <img
          src="imagen/logo9.png"
          alt="Logo de CompuMen"
        >

        <div class="compumen-signature-info">
          <strong>CompuMen</strong>

          <span>Conocimiento y soluciones tecnológicas</span>

          <a
            href="https://compumenhn.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            compumenhn.com
          </a>
        </div>

      </div>

      <p class="compumen-signature-slogan">
        Tu tecnología en buenas manos, nuestras soluciones impulsan tu futuro.
      </p>
    `;

    // Colocar la cabecera al inicio de la ventana

    details.insertBefore(signature, details.firstChild);
  });
  
});
