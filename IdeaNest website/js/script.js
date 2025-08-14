document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("show");

      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
          navLinks.classList.remove("show");
          const icon = menuToggle.querySelector("i");
          if (icon) {
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-times");
          }
        }
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll("section, .works, footer").forEach(el => {
    el.classList.add("fade-in");
    observer.observe(el);
  });

  document.querySelectorAll("a.btn, .hero-buttons a, .Feature-buttons a").forEach(button => {
    button.addEventListener("click", function (e) {
      e.preventDefault(); 
      alert("You clicked on: " + this.textContent.trim());
    });
  });

  const contactForm = document.querySelector(".contact-foam form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = contactForm.querySelector('input[placeholder="Your Name"]').value.trim();
      const email = contactForm.querySelector('input[placeholder="Your Email"]').value.trim();
      const subject = contactForm.querySelector('input[placeholder="Your Subject"]').value.trim();
      const message = contactForm.querySelector("textarea").value.trim();

      if (name && email && subject && message) {
        alert("Your form is successfully submitted!");
        contactForm.reset(); 
      } else {
        alert("Please fill all the fields.");
      }
    });
  }
});