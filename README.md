# My Introduction Page

A personal web page that introduces me. It is built with only HTML, CSS and JavaScript (no libraries).

- **Deployed site:** https://adam121damiri.github.io/my-page/
- **Repository:** https://github.com/adam121damiri/my-page

## Sections

| Section  | Content |
|----------|---------|
| Hero     | Greeting, name and 2 buttons |
| About    | Profile image and sentences about me |
| Skills   | Skills I have learned |
| Projects | Cards of my GitHub repositories (loaded automatically) |
| Contact  | Practice form for name, email and message |
| Footer   | Copyright and GitHub link |

## Features

- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS variables, Flexbox (header, about, skills) and Grid (project cards)
- Responsive layout for mobile, tablet (768px) and desktop (1024px)
- Dark mode that stays after a reload (localStorage)
- Go to top button (after 300px) and header color change (after 60px)
- Scroll animation with IntersectionObserver
- Form check: required fields, email format, error under each field, success message
- GitHub API with 4 states: loading, success, error (with Try again button) and empty

## Screenshots

| Desktop | Mobile | Dark mode |
|---------|--------|-----------|
| ![Desktop](images/screenshot-desktop.png) | ![Mobile](images/screenshot-mobile.jpg) | ![Dark mode](images/screenshot-dark.png) |

## How dark mode works (event → state → render)

<!-- Write about 5 sentences in your own words. -->

## How to run

1. Open the folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. In `js/main.js`, set `USE_SAMPLE_DATA = false` to load real repositories from GitHub.
