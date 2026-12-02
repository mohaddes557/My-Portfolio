
/* =========================
   LANGUAGE SETTINGS
========================= */

function setLanguage(lang) {

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  document.body.classList.toggle("english", lang === "en");

  document.querySelectorAll("[data-fa][data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });

  document.querySelectorAll(".language button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  try {
    localStorage.setItem("portfolio-language", lang);
  } catch (_) {}
}


/* =========================
   DOM CONTENT LOADED
========================= */

document.addEventListener("DOMContentLoaded", () => {

  /* Language */

  let savedLanguage = "fa";

  try {
    savedLanguage = localStorage.getItem("portfolio-language") || "fa";
  } catch (_) {}

  setLanguage(savedLanguage);

  document.querySelectorAll(".language button").forEach(btn => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });


  /* =========================
     MOBILE MENU
  ========================= */

  const menuToggle = document.querySelector(".header-toggle");
  const sidebar = document.querySelector(".header-main");

  if (menuToggle && sidebar) {

    const menuIcon = menuToggle.querySelector("i");

    function setMenuState(isOpen) {
      sidebar.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      if (menuIcon) {
        menuIcon.classList.toggle("fa-bars", !isOpen);
        menuIcon.classList.toggle("fa-times", isOpen);
      }
    }

    menuToggle.setAttribute("aria-controls", "main-navigation");
    menuToggle.setAttribute("aria-expanded", "false");
    sidebar.id = sidebar.id || "main-navigation";

    menuToggle.addEventListener("click", () => {
      setMenuState(!sidebar.classList.contains("active"));
    });

    sidebar.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("click", event => {
      if (
        sidebar.classList.contains("active") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && sidebar.classList.contains("active")) {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        setMenuState(false);
      }
    });

  }


  /* =========================
     ACTIVE NAVIGATION
  ========================= */

  const currentPage = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".header-main a").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    }

  });


  /* =========================
     CONTACT FORM
  ========================= */

  const form = document.querySelector(".contact-form");

  if (form) {

    form.addEventListener("submit", event => {

      event.preventDefault();

      alert(
        document.documentElement.lang === "fa"
          ? "این فرم نمایشی است؛ برای ارسال واقعی باید به سرویس ایمیل متصل شود."
          : "This is a demo form. Connect an email service to send messages."
      );

    });

  }


  /* =========================
     ROTATING JOB TITLES
  ========================= */

  const words = document.querySelectorAll(".cd-words-wrapper b");

  if (words.length > 0) {

    let currentIndex = 0;

    words.forEach(word => {
      word.classList.remove("active", "exit");
    });

    words[0].classList.add("active");

    if (words.length > 1) {

      function rotateWords() {

        const currentWord = words[currentIndex];

        currentWord.classList.remove("active");
        currentWord.classList.add("exit");

        currentIndex = (currentIndex + 1) % words.length;

        const nextWord = words[currentIndex];

        nextWord.classList.remove("exit");
        nextWord.classList.add("active");

        setTimeout(() => {
          currentWord.classList.remove("exit");
        }, 500);

      }

      setInterval(rotateWords, 2500);

    }

  }


  /* =========================
     PROJECT INFORMATION
  ========================= */

  const projects = {

    oxford: {

      title: {
        fa: "پروژه Oxford",
        en: "Oxford Project"
      },

      category: {
        fa: "طراحی وب",
        en: "Web Design"
      },

      description: {
        fa: "این پروژه با هدف طراحی یک وب‌سایت زیبا و کاربردی انجام شده است. در این پروژه روی ساختار صفحات، طراحی ظاهری و تجربه کاربری تمرکز شده است.",
        en: "This project focuses on creating a beautiful and functional website, with attention to page structure, visual design and user experience."
      },

      video: "videos/oxford.mp4",

      images: [
        "img/screenshots/ox1.png",
        "img/screenshots/ox2.png",
        "img/screenshots/ox3.png",
        "img/screenshots/ox4.png",

      ],

      technologies: [
        "HTML",
        "CSS",
        "JavaScript"
      ]

    },


    wordpress: {

      title: {
        fa: "پروژه WordPress",
        en: "WordPress Project"
      },

      category: {
        fa: "طراحی وردپرس",
        en: "WordPress Design"
      },

      description: {
        fa: "این پروژه با استفاده از وردپرس طراحی شده است. در این پروژه ساختار صفحات و طراحی ظاهری وب‌سایت مورد توجه قرار گرفته است.",
        en: "This project was designed using WordPress, focusing on website structure and visual presentation."
      },

      video: "videos/greenleafpark.mp4",

      images: [
        "img/screenshots/gr1.png",
        "img/screenshots/gr2.png",
        "img/screenshots/gr3.png",
        "img/screenshots/gr4.png",
      ],

      technologies: [
        "WordPress",
        "Elementor",
        "CSS"
      ]

    }

  };


  /* =========================
     PROJECT MODAL
  ========================= */

  const modal = document.getElementById("projectModal");

  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalDescription = document.getElementById("modalDescription");

  const modalVideo = document.getElementById("modalVideo");
  const modalVideoContainer = document.getElementById("modalVideoContainer");

  const gallery = document.getElementById("projectGallery");
  const modalTags = document.getElementById("modalTags");

  const closeModalButton = document.querySelector(".modal-close");
  const modalOverlay = document.querySelector(".modal-overlay");


  function openProject(projectId) {

    const project = projects[projectId];

    if (!project || !modal) return;

    const lang = document.documentElement.lang;

    /* Project Information */

    modalTitle.textContent = project.title[lang];

    modalCategory.textContent = project.category[lang];

    modalDescription.textContent = project.description[lang];


    /* Project Video */

    modalVideo.pause();

    if (project.video) {

      modalVideoContainer.classList.add("visible");

      modalVideo.src = project.video;
      modalVideo.load();

    } else {

      modalVideoContainer.classList.remove("visible");

      modalVideo.removeAttribute("src");
      modalVideo.load();

    }


    /* Project Gallery */

    gallery.innerHTML = "";

    project.images.forEach((image, index) => {

      const imageBox = document.createElement("div");

      imageBox.className = "gallery-image";

      const img = document.createElement("img");

      img.src = image;

      img.alt = `${project.title[lang]} - ${index + 1}`;

      img.loading = "lazy";

      img.addEventListener("click", () => {
        openImageViewer(image);
      });

      imageBox.appendChild(img);

      gallery.appendChild(imageBox);

    });


    /* Technologies */

    modalTags.innerHTML = "";

    project.technologies.forEach(technology => {

      const tag = document.createElement("span");

      tag.textContent = technology;

      modalTags.appendChild(tag);

    });


    /* Show Modal */

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

  }


  function closeModal() {

    if (!modal) return;

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    modalVideo.pause();

    document.body.style.overflow = "";

  }


  /* Open Project Buttons */

  document.querySelectorAll(".project-details-btn").forEach(button => {

    button.addEventListener("click", () => {

      const projectId = button.dataset.project;

      openProject(projectId);

    });

  });


  /* Close Project Modal */

  if (closeModalButton) {
    closeModalButton.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", closeModal);
  }


  /* =========================
     IMAGE VIEWER
  ========================= */

  const imageViewer = document.getElementById("imageViewer");

  const viewerImage = document.getElementById("viewerImage");

  const imageViewerClose = document.querySelector(".image-viewer-close");


  function openImageViewer(image) {

    if (!imageViewer || !viewerImage) return;

    viewerImage.src = image;

    imageViewer.classList.add("active");

  }


  function closeImageViewer() {

    if (!imageViewer) return;

    imageViewer.classList.remove("active");

  }


  if (imageViewerClose) {
    imageViewerClose.addEventListener("click", closeImageViewer);
  }


  if (imageViewer) {

    imageViewer.addEventListener("click", event => {

      if (event.target === imageViewer) {
        closeImageViewer();
      }

    });

  }


  /* =========================
     KEYBOARD CONTROLS
  ========================= */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeImageViewer();
      closeModal();

    }

  });


});

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formStatus = document.getElementById("formStatus");

  const fields = [nameInput, emailInput, messageInput];

  function getLanguage() {
    return document.documentElement.lang === "fa" ||
      document.querySelector('[data-lang="fa"].active')
      ? "fa"
      : "en";
  }

  function validateField(input) {
    const group = input.closest(".form-group");
    const error = group.querySelector(".error-message");
    const value = input.value.trim();

    let errorFa = "";
    let errorEn = "";

    if (!value) {
      errorFa = "این فیلد الزامی است.";
      errorEn = "This field is required.";
    } else if (input.id === "name" && value.length < 2) {
      errorFa = "نام باید حداقل ۲ کاراکتر باشد.";
      errorEn = "Name must be at least 2 characters.";
    } else if (
      input.id === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
    ) {
      errorFa = "لطفاً ایمیل معتبر وارد کنید.";
      errorEn = "Please enter a valid email address.";
    } else if (input.id === "message" && value.length < 10) {
      errorFa = "پیام باید حداقل ۱۰ کاراکتر باشد.";
      errorEn = "Message must be at least 10 characters.";
    }

    const lang = getLanguage();

    if (errorFa || errorEn) {
      group.classList.add("error");
      group.classList.remove("success");
      error.textContent = lang === "fa" ? errorFa : errorEn;
      input.setAttribute("aria-invalid", "true");
      return false;
    }

    group.classList.remove("error");
    group.classList.add("success");
    error.textContent = "";
    input.setAttribute("aria-invalid", "false");

    return true;
  }

  fields.forEach(input => {
    input.addEventListener("input", () => {
      validateField(input);
      formStatus.textContent = "";
      formStatus.className = "";
    });

    input.addEventListener("blur", () => {
      validateField(input);
    });
  });

  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    fields.forEach(input => {
      if (!validateField(input)) {
        isValid = false;
      }
    });

    const lang = getLanguage();

    if (!isValid) {
      formStatus.textContent = lang === "fa"
        ? "لطفاً خطاهای فرم را برطرف کنید."
        : "Please fix the errors in the form.";

      formStatus.className = "error";

      const firstInvalid = fields.find(input =>
        input.getAttribute("aria-invalid") === "true"
      );

      if (firstInvalid) firstInvalid.focus();

      return;
    }

    formStatus.textContent = lang === "fa"
      ? "فرم با موفقیت اعتبارسنجی شد!"
      : "Form validation successful!";

    formStatus.className = "success";
  });

}

// =========================
// LOGO INTRO JAVASCRIPT
// =========================

window.addEventListener("load", function () {

    const intro = document.getElementById("logo-intro");

    if (!intro) return;

    setTimeout(function () {
        intro.classList.add("hide-intro");

        setTimeout(function () {
            intro.remove();
        }, 900);

    }, 1800);

});



// PAGE FADE TRANSITION

document.addEventListener("DOMContentLoaded", function () {

    // Fade in when page loads
    document.body.classList.remove("page-fade-out");

    // Select internal navigation links
    const links = document.querySelectorAll(".header-main a[href]");

    links.forEach(link => {

        link.addEventListener("click", function (e) {

            const href = this.getAttribute("href");

            // Ignore special links
            if (
                !href ||
                href.startsWith("#") ||
                href.startsWith("http") ||
                this.target === "_blank" ||
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey ||
                e.altKey
            ) {
                return;
            }

            e.preventDefault();

            // Don't transition to the same page
            if (this.href === window.location.href) return;

            // Fade out current page
            document.body.classList.add("page-fade-out");

            // Navigate after animation
            setTimeout(() => {
                window.location.href = this.href;
            }, 500);

        });

    });

});
