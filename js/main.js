/*
 * Every feature in this file follows the same order:
 *   1. event        – something happens (click, scroll, submit ...)
 *   2. state change – we update a value that describes the page
 *   3. render       – we update the screen to match that value
 */

/* ---------------------------------------------------------
   Settings
   --------------------------------------------------------- */
const GITHUB_ID = "adam121damiri";
const USE_SAMPLE_DATA = false; // true = practice file, false = real GitHub API
const SAMPLE_DATA_URL = "data/sample-repos.json";

/* ---------------------------------------------------------
   Example: mobile menu
   --------------------------------------------------------- */
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

let isMenuOpen = false; // state

function renderMenu() {
  navMenu.classList.toggle("is-open", isMenuOpen);
  menuToggle.classList.toggle("is-open", isMenuOpen);
  menuToggle.setAttribute("aria-expanded", String(isMenuOpen));
  menuToggle.setAttribute("aria-label", isMenuOpen ? "Close menu" : "Open menu");
}

// event: click the menu button
menuToggle.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen; // state change
  renderMenu(); // render
});

// event: click a menu link → close the menu
navMenu.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    isMenuOpen = false;
    renderMenu();
  }
});

/* ---------------------------------------------------------
   JS-1: Dark mode (saved in localStorage)
   --------------------------------------------------------- */
const themeToggle = document.querySelector("#theme-toggle");
const THEME_KEY = "theme";

function getFirstTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }
  // Bonus: follow the computer's setting on the first visit
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

let theme = getFirstTheme(); // state

function renderTheme() {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// event: click the theme button
themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark"; // state change
  localStorage.setItem(THEME_KEY, theme); // keep it after reload
  renderTheme(); // render
});

renderTheme(); // first render when the page opens

/* ---------------------------------------------------------
   JS-2: Go to top button (300px) and header color (60px)
   --------------------------------------------------------- */
const header = document.querySelector("#site-header");
const topButton = document.querySelector("#top-button");

const HEADER_POINT = 60;
const TOP_BUTTON_POINT = 300;

let isHeaderScrolled = false; // state
let isTopButtonVisible = false; // state

function renderScroll() {
  header.classList.toggle("is-scrolled", isHeaderScrolled);
  topButton.classList.toggle("is-visible", isTopButtonVisible);
}

function handleScroll() {
  const y = window.scrollY;
  isHeaderScrolled = y > HEADER_POINT; // state change
  isTopButtonVisible = y > TOP_BUTTON_POINT; // state change
  renderScroll(); // render
}

// event: scroll the page
window.addEventListener("scroll", handleScroll, { passive: true });

// event: click the go to top button
topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

handleScroll(); // correct state if the page opens in the middle

/* ---------------------------------------------------------
   JS-3: Scroll animation
   --------------------------------------------------------- */
const revealSections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // event: a section enters the screen
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible"); // state + render
          observer.unobserve(entry.target); // show only once
        }
      });
    },
    // threshold 0: long sections (many projects) also appear on mobile
    { threshold: 0, rootMargin: "0px 0px -10% 0px" }
  );

  revealSections.forEach((section) => observer.observe(section));
} else {
  // Old browser: show everything
  revealSections.forEach((section) => section.classList.add("is-visible"));
}

/* ---------------------------------------------------------
   JS-4: Form check
   --------------------------------------------------------- */
const form = document.querySelector("#contact-form");
const formSuccess = document.querySelector("#form-success");
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};

  if (values.name === "") {
    errors.name = "Please enter your name.";
  }

  if (values.email === "") {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Please enter a valid email. Example: name@example.com";
  }

  if (values.message === "") {
    errors.message = "Please enter a message.";
  }

  return errors;
}

function renderFormErrors(errors) {
  ["name", "email", "message"].forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorText = document.querySelector(`#${field}-error`);
    const message = errors[field] || "";

    errorText.textContent = message; // error appears under its own field
    input.closest(".form-group").classList.toggle("has-error", message !== "");
    input.setAttribute("aria-invalid", String(message !== ""));
  });
}

// event: submit the form
form.addEventListener("submit", (event) => {
  event.preventDefault(); // this form does not send a real email

  const values = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  const errors = validate(values); // state change
  renderFormErrors(errors); // render

  const hasError = Object.keys(errors).length > 0;

  if (hasError) {
    formSuccess.textContent = "";
    const firstErrorField = Object.keys(errors)[0];
    document.querySelector(`#${firstErrorField}`).focus();
    return;
  }

  formSuccess.textContent = `Thank you, ${values.name}! Your message was checked successfully.`;
  form.reset();
});

// event: typing in a field → remove its error
form.addEventListener("input", (event) => {
  const group = event.target.closest(".form-group");
  if (group && group.classList.contains("has-error")) {
    group.classList.remove("has-error");
    group.querySelector(".error-msg").textContent = "";
    event.target.setAttribute("aria-invalid", "false");
  }
  formSuccess.textContent = "";
});

/* ---------------------------------------------------------
   JS-5: GitHub API – loading / success / error / empty
   --------------------------------------------------------- */
const projectStatus = document.querySelector("#project-status");
const projectGrid = document.querySelector("#project-grid");

// state: "loading" | "success" | "error" | "empty"
let projectState = { status: "loading", repos: [] };

function createProjectCard(repo) {
  const card = document.createElement("article");
  card.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = repo.name;

  const description = document.createElement("p");
  description.textContent = repo.description || "No description yet.";

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const language = document.createElement("span");
  language.textContent = `💻 ${repo.language || "Other"}`;

  const stars = document.createElement("span");
  stars.textContent = `⭐ ${repo.stargazers_count || 0}`;

  meta.append(language, stars);

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View on GitHub →";

  card.append(title, description, meta, link);
  return card;
}

function renderProjects() {
  projectStatus.textContent = "";
  projectGrid.textContent = "";

  if (projectState.status === "loading") {
    projectStatus.textContent = "Loading projects...";
    return;
  }

  if (projectState.status === "error") {
    const message = document.createElement("span");
    message.textContent = "Cannot load projects.";

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "btn btn-outline";
    retryButton.textContent = "Try again";
    retryButton.addEventListener("click", loadProjects); // event: retry

    projectStatus.append(message, retryButton);
    return;
  }

  if (projectState.status === "empty") {
    projectStatus.textContent = "No projects to show.";
    return;
  }

  projectState.repos.forEach((repo) => {
    projectGrid.append(createProjectCard(repo));
  });
}

async function loadProjects() {
  projectState = { status: "loading", repos: [] }; // state change
  renderProjects(); // render

  const url = USE_SAMPLE_DATA
    ? SAMPLE_DATA_URL
    : `https://api.github.com/users/${GITHUB_ID}/repos?sort=updated&per_page=100`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork); // hide forked repositories

    projectState = repos.length === 0
      ? { status: "empty", repos: [] }
      : { status: "success", repos };
  } catch (error) {
    console.error("Project loading failed:", error);
    projectState = { status: "error", repos: [] };
  }

  renderProjects(); // render the final state
}

loadProjects();

/* ---------------------------------------------------------
   Small extras
   --------------------------------------------------------- */
document.querySelector("#year").textContent = new Date().getFullYear();
