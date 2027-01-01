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

### Bonus

- Filter buttons to show projects by language
- Typing effect: the Hero sentence appears one letter at a time
- Follows the computer's dark mode setting on the first visit (prefers-color-scheme)
- A button to switch between English and Indonesian (saved after a reload)

## Screenshots

| Desktop | Mobile | Dark mode |
|---------|--------|-----------|
| ![Desktop](images/screenshot-desktop.png) | ![Mobile](images/screenshot-mobile.jpg) | ![Dark mode](images/screenshot-dark.png) |

## How dark mode works (event → state → render)

1. **Event:** The user clicks the moon button (🌙) at the top right of the page.
2. **State:** The variable `theme` changes from light to dark, or from dark back to light.
3. **Save:** The new value is saved in localStorage, so the page keeps the same mode after a reload.
4. **Render:** The colors of the page change from light to dark, and the icon on the button changes from the moon (🌙) to the sun (☀️).
5. This is useful because it makes the page easier and more comfortable for the user to look at.

## How to run

1. Open the folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. In `js/main.js`, set `USE_SAMPLE_DATA = false` to load real repositories from GitHub.
