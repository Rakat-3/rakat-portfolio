// Typing effect for roles
const roles = [
  "Machine Learning Researcher",
  "Automation & Camunda Engineer",
  "Cloud & HPC Enthusiast",
  "Data-Driven Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
const typedEl = document.getElementById("typed-role");

function typeRole() {
  const current = roles[roleIndex];
  if (!typedEl) return;

  typedEl.textContent = current.slice(0, charIndex++);
  if (charIndex <= current.length) {
    setTimeout(typeRole, 70);
  } else {
    setTimeout(() => {
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;
      typeRole();
    }, 1700);
  }
}

typeRole();

// Scroll reveal animations
const animatedEls = document.querySelectorAll("[data-animate]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

animatedEls.forEach((el) => observer.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
