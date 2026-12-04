document.addEventListener("DOMContentLoaded", () => {
  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );

      menuToggle.innerHTML = isOpen
        ? '<i class="ri-close-line"></i>'
        : '<i class="ri-menu-line"></i>';
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.innerHTML = '<i class="ri-menu-line"></i>';
      });
    });
  }

  // =====================================
  // LIGHT AND DARK MODE
  // =====================================

  const themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    if (themeToggle) {
      themeToggle.innerHTML =
        theme === "dark"
          ? '<i class="ri-sun-line"></i>'
          : '<i class="ri-moon-line"></i>';

      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      );
    }
  }

  let savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("palDunamisTheme") || "light";
  } catch (error) {
    console.warn("Theme preference could not be loaded.");
  }

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

      applyTheme(nextTheme);

      try {
        localStorage.setItem("palDunamisTheme", nextTheme);
      } catch (error) {
        console.warn("Theme preference could not be saved.");
      }
    });
  }

  // =====================================
  // PROGRAM DETAILS
  // =====================================

  const programs = {
    regular: {
      title: "Regular Driving Program",

      description:
        "A one-month structured training program for learners who want to develop their driving skills from the basics.",

      topics: [
        "Introduction to vehicle controls",
        "Understanding traffic signs and road markings",
        "Basic vehicle movement and control",
        "Road safety and traffic regulations",
        "Practical driving exercises",
        "Parking and reversing fundamentals",
      ],
    },

    working: {
      title: "Working-Class Program",

      description:
        "An intensive two-week training option designed for busy individuals. Training schedules should be confirmed with the school before enrolment.",

      topics: [
        "Essential vehicle controls",
        "Road signs and traffic regulations",
        "Practical driving exercises",
        "Safe manoeuvring and parking",
        "Defensive driving fundamentals",
        "Training schedule consultation",
      ],
    },

    advanced: {
      title: "Advanced Driving Program",

      description:
        "A practical skills-development program for drivers who want to improve specific driving techniques and become more confident behind the wheel.",

      topics: [
        "Reversing techniques",
        "Parallel and other parking manoeuvres",
        "Vehicle positioning and control",
        "Safe manoeuvring in confined spaces",
        "Observation and hazard awareness",
        "Practical skill improvement",
      ],
    },
  };

  const programModal = document.getElementById("programModal");
  const modalClose = document.getElementById("modalClose");

  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");

  const modalTopics = document.getElementById("modalTopics");
  const modalEnroll = document.getElementById("modalEnroll");

  const courseSelect = document.getElementById("course");

  let lastFocusedElement = null;

  function openProgramModal(programKey) {
    const program = programs[programKey];

    if (!program || !programModal) {
      return;
    }

    lastFocusedElement = document.activeElement;

    modalTitle.textContent = program.title;

    modalDescription.textContent = program.description;

    modalTopics.replaceChildren();

    program.topics.forEach((topic) => {
      const listItem = document.createElement("li");

      listItem.textContent = topic;

      modalTopics.appendChild(listItem);
    });

    modalEnroll.dataset.course = program.title;

    programModal.classList.add("open");

    programModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeProgramModal() {
    if (!programModal) {
      return;
    }

    programModal.classList.remove("open");

    programModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".program-details-btn").forEach((button) => {
    button.addEventListener("click", () => {
      openProgramModal(button.dataset.program);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProgramModal);
  }

  if (programModal) {
    programModal.addEventListener("click", (event) => {
      if (event.target === programModal) {
        closeProgramModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProgramModal();
    }
  });

  // =====================================
  // SELECT COURSE FOR REGISTRATION
  // =====================================

  function selectCourse(courseName) {
    if (!courseSelect) {
      return;
    }

    const matchingOption = Array.from(courseSelect.options).find(
      (option) => option.value === courseName,
    );

    if (matchingOption) {
      courseSelect.value = courseName;
    }
  }

  document.querySelectorAll(".enroll-btn").forEach((button) => {
    button.addEventListener("click", () => {
      selectCourse(button.dataset.course);
    });
  });

  if (modalEnroll) {
    modalEnroll.addEventListener("click", () => {
      selectCourse(modalEnroll.dataset.course);

      closeProgramModal();
    });
  }

  // =====================================
  // WHATSAPP REGISTRATION
  // =====================================

  const registrationForm = document.getElementById("registrationForm");

  const SCHOOL_WHATSAPP_NUMBER = "2348037869864";

  if (registrationForm) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!registrationForm.reportValidity()) {
        return;
      }

      if (!/^234\d{10}$/.test(SCHOOL_WHATSAPP_NUMBER)) {
        alert(
          "The school WhatsApp number has not been configured. Please contact the website administrator.",
        );

        return;
      }

      const fullName = document.getElementById("fullName").value.trim();

      const phone = document.getElementById("phone").value.trim();

      const email = document.getElementById("email").value.trim();

      const course = document.getElementById("course").value;

      const message = document.getElementById("message").value.trim();

      const whatsappMessage = [
        "Hello PAL-DUNAMIS Driving School.",

        "",

        "I would like to enquire about enrolling in your driving program.",

        "",

        `Full Name: ${fullName}`,

        `Phone Number: ${phone}`,

        `Email Address: ${email || "Not provided"}`,

        `Selected Program: ${course}`,

        `Additional Information: ${message || "None"}`,

        "",

        "Please provide information about the training fees, available schedules, and registration requirements.",
      ].join("\n");

      const whatsappURL =
        "https://wa.me/" +
        SCHOOL_WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(whatsappMessage);

      window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
  }

  // =====================================
  // AUTOMATIC COPYRIGHT YEAR
  // =====================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
});
