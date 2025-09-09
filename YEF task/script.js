// Dark / Light Mode Toggle (keeps previous behavior)
function toggleMode() {
  document.body.classList.toggle("dark-mode");

  const btn = document.querySelector(".mode-toggle");
  const isDark = document.body.classList.contains("dark-mode");
  btn.textContent = isDark ? "☀️" : "🌙";
  btn.setAttribute("aria-pressed", isDark ? "true" : "false");
}

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');

    // animate hamburger to X
    navToggle.classList.toggle('open');
    const ham = navToggle.querySelector('.hamburger');
    if (ham) {
      if (navToggle.classList.contains('open')) {
        ham.style.transform = 'rotate(45deg)';
        ham.style.background = 'transparent';
        ham.style.boxShadow = 'none';
        ham:before; // noop to keep editor happy
      } else {
        ham.style.transform = '';
        ham.style.background = '';
      }
    }
  });

  // close menu on link click (mobile)
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('open');
    });
  });
}

/* ---------- Contact Form Alert ---------- */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("✅ Thank you! Your message has been sent.");
    this.reset();
  });
}
