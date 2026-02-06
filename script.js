// script.js

const toggleBtn = document.getElementById("themeToggle");
const rootElement = document.documentElement;

// Load saved theme on refresh
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  rootElement.setAttribute("data-theme", savedTheme);
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
  rootElement.setAttribute("data-theme", "dark");
  localStorage.setItem("theme", "dark");
});
