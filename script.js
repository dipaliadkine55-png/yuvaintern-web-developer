// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeToggleBtn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
});

// 2. Contact Form Email Validation
const contactForm = document.getElementById('contact-form');
const emailInput = document.getElementById('email-input');
const emailError = document.getElementById('email-error');

contactForm.addEventListener('submit', (event) => {
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === '') {
    event.preventDefault();
    emailError.textContent = 'Error: Email address cannot be empty.';
    emailError.style.display = 'block';
  } else if (!emailPattern.test(emailValue)) {
    event.preventDefault();
    emailError.textContent = 'Error: Please enter a valid email address (e.g., name@example.com).';
    emailError.style.display = 'block';
  } else {
    emailError.style.display = 'none';
    alert('Thank you! Your message has been sent.');
  }
});

// 3. Back to Top Button on Scroll
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});