const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const contactForm = document.querySelector(".contact-form");

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  if (!button) return;

  button.textContent = "Inquiry Ready";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = "Send Inquiry";
    button.disabled = false;
    contactForm.reset();
  }, 1800);
});
