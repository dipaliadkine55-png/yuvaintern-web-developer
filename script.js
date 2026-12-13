// Mobile navigation toggle & accessible form handling
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;
      menuToggle.setAttribute("aria-expanded", String(nextState));
      navLinks.classList.toggle("is-open", nextState);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
        menuToggle.focus();
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameValue = nameInput ? nameInput.value.trim() : "";
      const emailValue = emailInput ? emailInput.value.trim() : "";
      const messageValue = messageInput ? messageInput.value.trim() : "";

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameValue) {
        formStatus.textContent = "Please enter your name.";
        if (nameInput) nameInput.focus();
        return;
      }

      if (!emailValue || !emailPattern.test(emailValue)) {
        formStatus.textContent = "Please enter a valid email address.";
        if (emailInput) emailInput.focus();
        return;
      }

      if (!messageValue) {
        formStatus.textContent = "Please enter a message before sending.";
        if (messageInput) messageInput.focus();
        return;
      }

      formStatus.textContent = `Thank you, ${nameValue}. Your message has been noted for this static demo.`;
      contactForm.reset();
    });
  }
});