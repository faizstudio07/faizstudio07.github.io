// FIW Studio – theme toggle + mobile menu

const themeToggle = document.getElementById("themeToggle");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// ---- Theme toggle (dark <-> light) ----
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
  try { localStorage.setItem("fiw-theme", theme); } catch (e) {}
}

// Load saved theme
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("fiw-theme") || "dark"; } catch (e) {}
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// ---- Mobile menu ----
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});
document.querySelectorAll("img").forEach((img) => {
  const exts = [".png", ".jpg", ".jpeg", ".webp"];
  let idx = 0;
  img.addEventListener("error", () => {
    const base = img.getAttribute("src").replace(/\.(png|jpg|jpeg|webp)$/i, "");
    idx += 1;
    if (idx < exts.length) {
      img.src = base + exts[idx];
    }
  });
});
