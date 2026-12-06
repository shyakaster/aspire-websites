// Aspire Websites — main.js (mobile nav, contact form, footer year)
(function () {
  "use strict";

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Contact form — no backend: opens the visitor's email app with the
  // enquiry pre-written to hello@aspirewebsites.co.uk
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var business = (data.get("business") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      var subject = "Website enquiry from " + (business || name || "my business");
      var lines = [
        "Name: " + name,
        "Business: " + business,
        "Phone / WhatsApp: " + phone,
        "Email: " + email,
        "",
        "What I need:",
        message
      ];
      var href =
        "mailto:hello@aspirewebsites.co.uk" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

            // Clear the form and show the confirmation message
      form.reset();
      var status = document.getElementById("form-status");
      if (status) {
        status.classList.add("show");
        status.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      window.location.href = href;
    });
  }
})();
