import { debounce, onSubmit, renderElement } from "./utils/index.js";
import { createModal } from "./utils/modal.js";

export const books = JSON.parse(localStorage.getItem("books")) || [];
const toggleTheme = document.getElementById("toggle-dark-mode");
const html = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  html.classList.add("dark");
}

updateIcon();
toggleTheme.addEventListener("click", toggleDarkMode);

function toggleDarkMode() {
  html.classList.toggle("dark");
  const isDark = html.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateIcon();
}

function updateIcon() {
  const isDark = html.classList.contains("dark");

  toggleTheme.querySelector(".dark-mode").style.opacity = isDark ? 0 : 1;
  toggleTheme.querySelector(".light-mode").style.opacity = isDark ? 1 : 0;
}

const search = document.getElementById("search");
let keyword = "";

search.addEventListener(
  "input",
  debounce((e) => {
    keyword = e.target.value;
    renderElement(keyword);
  }, 500),
);

const addBtn = document.getElementById("add-btn");
addBtn.addEventListener("click", () => {
  createModal({ title: "Tambah Buku", onSubmit });
});

window.addEventListener("DOMContentLoaded", () => {
  renderElement(keyword);
});
