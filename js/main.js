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
   Bonus: English / Indonesian texts
   (the button and render are at the end of this file)
   --------------------------------------------------------- */
const LANG_KEY = "lang";

const TEXT = {
  en: {
    "page.title": "Adam Damiri | Introduction",
    "lang.switch": "Switch to Indonesian",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "theme.toDark": "Switch to dark mode",
    "theme.toLight": "Switch to light mode",
    "hero.greeting": "Hello, I am",
    "hero.intro": "Keep dreaming until you cannot sleep, so you can make it come true.",
    "hero.btnProjects": "See my projects",
    "hero.btnContact": "Contact me",
    "about.title": "About Me",
    "about.alt": "Photo of Adam Damiri",
    "about.p1": "Hello, I am Adam Damiri from Indonesia.",
    "about.p2": "As an engineer, I want to make things easy again in the field of technology.",
    "about.p3": "My goal is to build technology for education.",
    "skills.title": "Skills",
    "projects.title": "Projects",
    "projects.desc": "My public repositories on GitHub.",
    "projects.loading": "Loading projects...",
    "projects.error": "Cannot load projects.",
    "projects.retry": "Try again",
    "projects.empty": "No projects to show.",
    "projects.all": "All",
    "projects.other": "Other",
    "projects.noDesc": "No description yet.",
    "projects.view": "View on GitHub →",
    "contact.title": "Contact",
    "contact.desc": "This form is for practice. It does not send a real email.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send",
    "form.nameEmpty": "Please enter your name.",
    "form.emailEmpty": "Please enter your email.",
    "form.emailWrong": "Please enter a valid email. Example: name@example.com",
    "form.messageEmpty": "Please enter a message.",
    "form.success": "Thank you, {name}! Your message was checked successfully.",
    "footer.rights": "All rights reserved.",
    "top.label": "Go to top",
  },
  id: {
    "page.title": "Adam Damiri | Perkenalan",
    "lang.switch": "Ganti ke bahasa Inggris",
    "nav.about": "Tentang",
    "nav.skills": "Keahlian",
    "nav.projects": "Proyek",
    "nav.contact": "Kontak",
    "menu.open": "Buka menu",
    "menu.close": "Tutup menu",
    "theme.toDark": "Ganti ke mode gelap",
    "theme.toLight": "Ganti ke mode terang",
    "hero.greeting": "Halo, saya",
    "hero.intro": "Teruslah bermimpi hingga kamu tidak bisa tidur untuk mewujudkannya.",
    "hero.btnProjects": "Lihat proyek saya",
    "hero.btnContact": "Hubungi saya",
    "about.title": "Tentang Saya",
    "about.alt": "Foto Adam Damiri",
    "about.p1": "Halo, saya Adam Damiri dari Indonesia.",
    "about.p2": "Sebagai seorang engineer, saya ingin membuat hal-hal menjadi mudah lagi di bidang teknologi.",
    "about.p3": "Tujuan saya adalah membuat teknologi di bidang pendidikan.",
    "skills.title": "Keahlian",
    "projects.title": "Proyek",
    "projects.desc": "Repository publik saya di GitHub.",
    "projects.loading": "Memuat proyek...",
    "projects.error": "Tidak dapat memuat proyek.",
    "projects.retry": "Coba lagi",
    "projects.empty": "Belum ada proyek untuk ditampilkan.",
    "projects.all": "Semua",
    "projects.other": "Lainnya",
    "projects.noDesc": "Belum ada deskripsi.",
    "projects.view": "Lihat di GitHub →",
    "contact.title": "Kontak",
    "contact.desc": "Formulir ini untuk latihan. Tidak mengirim email sungguhan.",
    "contact.name": "Nama",
    "contact.email": "Email",
    "contact.message": "Pesan",
    "contact.send": "Kirim",
    "form.nameEmpty": "Silakan isi nama kamu.",
    "form.emailEmpty": "Silakan isi email kamu.",
    "form.emailWrong": "Silakan isi email yang benar. Contoh: nama@contoh.com",
    "form.messageEmpty": "Silakan isi pesan.",
    "form.success": "Terima kasih, {name}! Pesanmu berhasil diperiksa.",
    "footer.rights": "Hak cipta dilindungi.",
    "top.label": "Kembali ke atas",
  },
};

function getFirstLanguage() {
  const savedLang = localStorage.getItem(LANG_KEY);
  return savedLang === "id" || savedLang === "en" ? savedLang : "en";
}

let lang = getFirstLanguage(); // state

// t("key") gives the text in the current language
function t(key) {
  return TEXT[lang][key];
}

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
  menuToggle.setAttribute("aria-label", isMenuOpen ? t("menu.close") : t("menu.open"));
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
  themeToggle.setAttribute("aria-label", isDark ? t("theme.toLight") : t("theme.toDark"));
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

// The errors keep a text key (not the text), so they can change language
let formErrors = {}; // state: { field: "text key" }
let successName = ""; // state: name for the success message

function validate(values) {
  const errors = {};

  if (values.name === "") {
    errors.name = "form.nameEmpty";
  }

  if (values.email === "") {
    errors.email = "form.emailEmpty";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "form.emailWrong";
  }

  if (values.message === "") {
    errors.message = "form.messageEmpty";
  }

  return errors;
}

function renderForm() {
  ["name", "email", "message"].forEach((field) => {
    const input = document.querySelector(`#${field}`);
    const errorText = document.querySelector(`#${field}-error`);
    const message = formErrors[field] ? t(formErrors[field]) : "";

    errorText.textContent = message; // error appears under its own field
    input.closest(".form-group").classList.toggle("has-error", message !== "");
    input.setAttribute("aria-invalid", String(message !== ""));
  });

  formSuccess.textContent = successName === ""
    ? ""
    : t("form.success").replace("{name}", successName);
}

// event: submit the form
form.addEventListener("submit", (event) => {
  event.preventDefault(); // this form does not send a real email

  const values = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  formErrors = validate(values); // state change
  const hasError = Object.keys(formErrors).length > 0;
  successName = hasError ? "" : values.name; // state change
  renderForm(); // render

  if (hasError) {
    const firstErrorField = Object.keys(formErrors)[0];
    document.querySelector(`#${firstErrorField}`).focus();
    return;
  }

  form.reset();
});

// event: typing in a field → remove its error
form.addEventListener("input", (event) => {
  const field = event.target.id;
  if (formErrors[field] || successName !== "") {
    formErrors = { ...formErrors, [field]: undefined }; // state change
    successName = ""; // state change
    renderForm(); // render
  }
});

/* ---------------------------------------------------------
   JS-5: GitHub API – loading / success / error / empty
   --------------------------------------------------------- */
const projectStatus = document.querySelector("#project-status");
const projectGrid = document.querySelector("#project-grid");
const projectFilters = document.querySelector("#project-filters");

// state: "loading" | "success" | "error" | "empty"
let projectState = { status: "loading", repos: [] };
let activeLanguage = "all"; // state for the bonus filter: "all" or a language

function getRepoLanguage(repo) {
  return repo.language || "other";
}

function createProjectCard(repo) {
  const card = document.createElement("article");
  card.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = repo.name;

  const description = document.createElement("p");
  description.textContent = repo.description || t("projects.noDesc");

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const language = document.createElement("span");
  language.textContent = `💻 ${repo.language || t("projects.other")}`;

  const stars = document.createElement("span");
  stars.textContent = `⭐ ${repo.stargazers_count || 0}`;

  meta.append(language, stars);

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = t("projects.view");

  card.append(title, description, meta, link);
  return card;
}

function renderProjects() {
  projectStatus.textContent = "";
  projectGrid.textContent = "";
  projectFilters.textContent = "";

  if (projectState.status === "loading") {
    projectStatus.textContent = t("projects.loading");
    return;
  }

  if (projectState.status === "error") {
    const message = document.createElement("span");
    message.textContent = t("projects.error");

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "btn btn-outline";
    retryButton.textContent = t("projects.retry");
    retryButton.addEventListener("click", loadProjects); // event: retry

    projectStatus.append(message, retryButton);
    return;
  }

  if (projectState.status === "empty") {
    projectStatus.textContent = t("projects.empty");
    return;
  }

  renderFilters();

  const shownRepos = activeLanguage === "all"
    ? projectState.repos
    : projectState.repos.filter((repo) => getRepoLanguage(repo) === activeLanguage);

  shownRepos.forEach((repo) => {
    projectGrid.append(createProjectCard(repo));
  });
}

/* Bonus: filter buttons by language */
function renderFilters() {
  const languages = ["all", ...new Set(projectState.repos.map(getRepoLanguage))];

  // With only one language, a filter is not useful
  if (languages.length <= 2) {
    activeLanguage = "all";
    return;
  }

  if (!languages.includes(activeLanguage)) {
    activeLanguage = "all";
  }

  languages.forEach((language) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.dataset.language = language;

    if (language === "all") {
      button.textContent = t("projects.all");
    } else if (language === "other") {
      button.textContent = t("projects.other");
    } else {
      button.textContent = language;
    }

    const isActive = language === activeLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    projectFilters.append(button);
  });
}

// event: click a filter button
projectFilters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) {
    return;
  }
  activeLanguage = button.dataset.language; // state change
  renderProjects(); // render
});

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

/* ---------------------------------------------------------
   Bonus: typing effect in the Hero
   --------------------------------------------------------- */
const heroIntroFull = document.querySelector("#hero-intro-full");
const heroIntroTyped = document.querySelector("#hero-intro-typed");
const TYPING_SPEED = 45; // milliseconds for each letter

let typedLength = 0; // state: how many letters are shown
let typingTimer = null;

function renderTyping() {
  const fullText = t("hero.intro");
  heroIntroTyped.textContent = fullText.slice(0, typedLength);
  heroIntroTyped.classList.toggle("is-typing", typedLength < fullText.length);
}

function startTyping() {
  clearInterval(typingTimer);

  const fullText = t("hero.intro");
  heroIntroFull.textContent = fullText; // full text for screen readers

  // People who turn off animations see the full sentence at once
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  typedLength = reduceMotion ? fullText.length : 0; // state change
  renderTyping(); // render

  if (reduceMotion) {
    return;
  }

  // event: the timer ticks
  typingTimer = setInterval(() => {
    typedLength += 1; // state change
    renderTyping(); // render
    if (typedLength >= fullText.length) {
      clearInterval(typingTimer);
    }
  }, TYPING_SPEED);
}

/* ---------------------------------------------------------
   Bonus: English / Indonesian button
   --------------------------------------------------------- */
const langToggle = document.querySelector("#lang-toggle");

function renderLanguage() {
  document.documentElement.lang = lang;
  document.title = t("page.title");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });

  langToggle.textContent = lang === "en" ? "ID" : "EN"; // shows the other language
  langToggle.setAttribute("aria-label", t("lang.switch"));

  // Texts made by JavaScript are rendered again in the new language
  renderMenu();
  renderTheme();
  renderForm();
  renderProjects();
  startTyping();
}

// event: click the language button
langToggle.addEventListener("click", () => {
  lang = lang === "en" ? "id" : "en"; // state change
  localStorage.setItem(LANG_KEY, lang); // keep it after reload
  renderLanguage(); // render
});

renderLanguage(); // first render when the page opens
