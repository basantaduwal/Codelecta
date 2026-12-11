const savedTheme = localStorage.getItem("theme") || "dark";
const root = document.documentElement;

function applyTheme(theme) {
  const isLight = theme === "light";
  if (isLight) {
    root.setAttribute("data-theme", "light");
  } else {
    root.removeAttribute("data-theme");
  }

  document.querySelectorAll("img.logo, img.logo-1").forEach((img) => {
    const src = img.getAttribute("src") || "";
    if (isLight && src.endsWith("Logo.png")) {
      img.setAttribute("src", src.replace(/Logo\.png$/, "Logo-light.png"));
    } else if (!isLight && src.endsWith("Logo-light.png")) {
      img.setAttribute("src", src.replace(/Logo-light\.png$/, "Logo.png"));
    }
  });

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.innerHTML = isLight
      ? '<i class="fas fa-moon"></i>'
      : '<i class="fas fa-sun"></i>';
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
    themeToggle.setAttribute(
      "title",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }
}

applyTheme(savedTheme);

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  let themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) {
    themeToggle = document.createElement("button");
    themeToggle.type = "button";
    themeToggle.id = "theme-toggle";
    themeToggle.className = "theme-toggle";

    const nav = document.querySelector("nav");
    if (navLinks) {
      navLinks.appendChild(themeToggle);
    } else if (nav) {
      nav.appendChild(themeToggle);
    } else {
      themeToggle.classList.add("floating-theme-toggle");
      document.body.appendChild(themeToggle);
    }
  }

  applyTheme(localStorage.getItem("theme") || "dark");

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
  });
});
