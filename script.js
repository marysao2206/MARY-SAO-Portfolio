const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const navLinks = document.querySelectorAll('.menu a[href^="#"]');
const sections = [...document.querySelectorAll("main section[id]")];
const year = document.getElementById("year");

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

const ideaBtn = document.getElementById("ideaBtn");
const ideaOutput = document.getElementById("ideaOutput");
const ideas = [
  "Build a student task planner with drag-and-drop and deadline alerts.",
  "Create a Smart Healthy Food website with recipe filters and nutrition highlights.",
  "Develop a portfolio CMS where you can add and edit projects from an admin page.",
  "Build a mini e-learning platform with quizzes, progress tracking, and certificates."
];

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = menu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const markActiveNav = () => {
  const y = window.scrollY + 130;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.id;
    const link = document.querySelector(`.menu a[href="#${id}"]`);

    if (!link) {
      return;
    }

    link.classList.toggle("active", y >= top && y < top + height);
  });
};

const setFilter = (filter) => {
  projectCards.forEach((card) => {
    const category = card.dataset.category;
    const show = filter === "all" || category === filter;
    card.classList.toggle("hidden", !show);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    setFilter(button.dataset.filter);
  });
});

if (ideaBtn && ideaOutput) {
  ideaBtn.addEventListener("click", () => {
    const random = ideas[Math.floor(Math.random() * ideas.length)];
    ideaOutput.textContent = random;
  });
}

window.addEventListener("scroll", markActiveNav);
window.addEventListener("load", markActiveNav);
