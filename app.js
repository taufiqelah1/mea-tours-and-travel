document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");

if (reduceMotion) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
}

const planForm = document.getElementById("plan-form");
const formStatus = document.getElementById("form-status");

planForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!planForm.checkValidity()) {
    formStatus.textContent = "Please fill in your name and email so we can reach you.";
    formStatus.style.color = "#c0603a";
    return;
  }
  const name = document.getElementById("name").value.trim();
  formStatus.style.color = "";
  formStatus.textContent = `Thanks, ${name.split(" ")[0]} — we'll be in touch within 2 business days.`;
  planForm.reset();
});
