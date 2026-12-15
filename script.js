const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


// Project details popup
const projectDetails = {
  "Student Project Allocation System": {
    description: "This academic project focuses on managing student project allocation through a database. It was developed for the DBMS subject using SQL.",
    technologies: ["SQL", "DBMS"],
    repository: "https://github.com/hammaddev003/student-project-allocation-system"
  },
  "Sports Arena Website": {
    description: "This project is a sports arena website created as academic work. The technologies listed for this project are C++, HTML, CSS, and JavaScript.",
    technologies: ["C++", "HTML", "CSS", "JavaScript"]
  },
  "Human Detection App": {
    description: "This ICT project is a camera-based human detection application. It was tested using the laptop’s built-in camera, with Visual Studio Code used as the development environment.",
    technologies: ["Visual Studio Code", "Laptop Camera"]
  },
  "Automata Vending Machine": {
    description: "This DLD Lab project models a vending machine control unit using a finite state machine (FSM). The circuit was simulated in Multisim and includes money input, balance display, product selection, and dispense indicators.",
    technologies: ["Multisim", "FSM", "DLD"]
  },
  "Library Management System": {
    description: "This academic project is a library management system developed using SQL as part of the Software Engineering subject.",
    technologies: ["SQL", "Database Design"]
  }
};

const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTechnologies = document.getElementById("modalTechnologies");
const modalClose = document.getElementById("modalClose");
const modalRepositoryLink = document.getElementById("modalRepositoryLink");

document.querySelectorAll(".project-details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project || !projectModal) return;

    modalTitle.textContent = button.dataset.project;
    modalDescription.textContent = project.description;
    if (project.repository && modalRepositoryLink) {
      modalRepositoryLink.href = project.repository;
      modalRepositoryLink.hidden = false;
    } else if (modalRepositoryLink) {
      modalRepositoryLink.hidden = true;
      modalRepositoryLink.removeAttribute("href");
    }
    modalTechnologies.replaceChildren();
    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      modalTechnologies.appendChild(tag);
    });
    projectModal.showModal();
  });
});

modalClose?.addEventListener("click", () => projectModal.close());
projectModal?.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});

// Dark / Light Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (themeIcon) {
        themeIcon.textContent = theme === "light" ? "☾" : "☀";
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            theme === "light" ? "Switch to dark mode" : "Switch to light mode"
        );
    }

    localStorage.setItem("portfolio-theme", theme);
}

applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    applyTheme(currentTheme === "dark" ? "light" : "dark");
});
