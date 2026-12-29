// FIW Studio – theme toggle + mobile menu + image fallback + gallery lightbox

const themeToggle = document.getElementById("themeToggle");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// ---- Theme toggle (dark <-> light) ----
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
  }
  try { localStorage.setItem("fiw-theme", theme); } catch (e) {}
}

// Load saved theme
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("fiw-theme") || "dark"; } catch (e) {}
setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}

// ---- Mobile menu ----
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// ---- Image extension fallback ----
document.querySelectorAll("img").forEach((img) => {
  const exts = [".png", ".jpg", ".jpeg", ".webp"];
  let idx = 0;
  img.addEventListener("error", () => {
    const currentSrc = img.getAttribute("src") || "";
    const base = currentSrc.replace(/\.(png|jpg|jpeg|webp)$/i, "");
    idx += 1;
    if (base && idx < exts.length) {
      img.src = base + exts[idx];
    }
  });
});

// ---- Click-to-zoom gallery lightbox ----
const galleryImages = document.querySelectorAll(".gallery-grid img");
if (galleryImages.length > 0) {
  const overlay = document.createElement("div");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(6,8,15,0.92);cursor:zoom-out;";

  const preview = document.createElement("img");
  preview.style.cssText =
    "max-width:94vw;max-height:88vh;border-radius:14px;border:1px solid rgba(255,255,255,0.16);box-shadow:0 20px 50px rgba(0,0,0,0.65);";

  overlay.appendChild(preview);
  document.body.appendChild(overlay);

  galleryImages.forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      preview.src = img.src;
      preview.alt = img.alt || "Game screenshot";
      overlay.style.display = "flex";
    });
  });

  overlay.addEventListener("click", () => {
    overlay.style.display = "none";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      overlay.style.display = "none";
    }
  });
}

