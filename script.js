
// ======================================
// COMPUMEN - JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

  // ======================================
  // MENÚ DE NAVEGACIÓN RESPONSIVE
  // ======================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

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
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  }

  if (menuToggle && navMenu) {

    // Abrir y cerrar el menú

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

    // Cerrar con Escape

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("active")) {
        toggleMenu(true);
        menuToggle.focus();
      }
    });

    // Cerrar al cambiar a pantalla grande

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

  // ======================================
  // AMPLIAR IMÁGENES DE MUNDO TECNOLÓGICO
  // ======================================

  const techImages = document.querySelectorAll(".tech-card > img");

  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox hidden";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Imagen ampliada");

  const enlargedImage = document.createElement("img");
  enlargedImage.alt = "";

  lightbox.appendChild(enlargedImage);
  document.body.appendChild(lightbox);

  // Abrir imagen ampliada

  techImages.forEach((img) => {

    img.addEventListener("click", () => {

      enlargedImage.src = img.src;
      enlargedImage.alt = img.alt;

      lightbox.classList.remove("hidden");

      document.body.style.overflow = "hidden";

    });

  });

  // Cerrar imagen ampliada

  function closeLightbox() {

    lightbox.classList.add("hidden");

    enlargedImage.src = "";
    enlargedImage.alt = "";

    // Mantener bloqueado el fondo si un artículo sigue abierto

    if (!document.querySelector(".tech-card details[open]")) {
      document.body.style.overflow = "";
    }

  }

  // Reducir la imagen al volver a hacer clic sobre ella

  enlargedImage.addEventListener("click", closeLightbox);

  // Cerrar también al hacer clic fuera de la imagen

  lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

  // ======================================
  // ARTÍCULOS EN VENTANA AMPLIA
  // ======================================

  const articleDetails = document.querySelectorAll(
    ".tech-card > div > details"
  );

  articleDetails.forEach((details) => {

    details.addEventListener("toggle", () => {

      if (details.open) {

        // Cerrar cualquier otro artículo abierto

        articleDetails.forEach((otherDetails) => {
          if (otherDetails !== details) {
            otherDetails.open = false;
          }
        });

        // Bloquear desplazamiento del fondo

        document.body.style.overflow = "hidden";

      } else {

        // Restaurar desplazamiento si no hay otro artículo abierto

        if (!document.querySelector(".tech-card details[open]")) {
          document.body.style.overflow = "";
        }

      }

    });

  });

  // ======================================
  // CERRAR VENTANAS CON LA TECLA ESCAPE
  // ======================================

  document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    // Cerrar primero la imagen ampliada

    if (!lightbox.classList.contains("hidden")) {
      closeLightbox();
      return;
    }

    // Cerrar el artículo abierto

    const openedArticle = document.querySelector(
      ".tech-card details[open]"
    );

    if (openedArticle) {
      openedArticle.open = false;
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

    // Evitar insertar la cabecera más de una vez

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

          <a
            href="https://compumenhn.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            compumenhn.com
          </a>

          <span>Conocimiento y soluciones tecnológicas</span>

          <p class="compumen-signature-slogan">
            En buenas manos, impulsando tu futuro.
          </p>

        </div>

      </div>
    `;

    // Insertar la cabecera al inicio del artículo

    details.insertBefore(signature, details.firstChild);

  });

});
