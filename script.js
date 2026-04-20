const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const searchForm = document.querySelector(".search");
const contactForm = document.querySelector(".contact-form");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

searchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#ofertas")?.scrollIntoView({ behavior: "smooth" });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  if (!button) return;

  const originalText = button.textContent;
  button.textContent = "Solicitação enviada";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
    contactForm.reset();
  }, 2200);
});
