// Page load fade-in
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Typing effect
const typingElement = document.getElementById("typing");
const roles = [
  "Frontend Developer",
  "Tech Enthusiast",
  "Change Maker",
  "Problem Solver"
];
let roleIndex = 0, charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      isDeleting = true;
    }
  }
  setTimeout(typeEffect, isDeleting ? 100 : 200);
}
typeEffect();
