document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
});

// Navbar shadow on scroll
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => navbar.classList.toggle("scrolled", window.scrollY > 10),
  { passive: true }
);

// Mobile menu
const navBurger = document.getElementById("navBurger");
const siteNav = document.getElementById("siteNav");

function closeMenu() {
  siteNav.classList.remove("open");
  navBurger.setAttribute("aria-expanded", "false");
  navBurger.setAttribute("aria-label", "Open menu");
}

navBurger.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navBurger.setAttribute("aria-expanded", String(open));
  navBurger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

// Smooth scroll for anchor links (also closes the mobile menu)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Scroll-reveal animations
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}
