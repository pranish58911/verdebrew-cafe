// VerdeBrew Café Website Prototype JavaScript
// This file adds simple prototype interactions for newsletter and contact forms.
// No real personal data is stored or sent.

document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterMessage = document.getElementById("newsletterMessage");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      newsletterMessage.textContent =
        "Thank you. This prototype demonstrates how email marketing sign-ups would be captured.";
      newsletterMessage.style.color = "#ffffff";

      newsletterForm.reset();
    });
  }

  const sideNewsletterForm = document.getElementById("sideNewsletterForm");
  const sideNewsletterMessage = document.getElementById("sideNewsletterMessage");

  if (sideNewsletterForm) {
    sideNewsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      sideNewsletterMessage.textContent =
        "Thank you. This demonstrates a newsletter sign-up conversion point.";
      sideNewsletterMessage.style.color = "#2f5d50";

      sideNewsletterForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      contactMessage.textContent =
        "Thank you. This prototype form shows how customer enquiries would be generated through the website.";
      contactMessage.style.color = "#2f5d50";

      contactForm.reset();
    });
  }
});