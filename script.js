// Show/Hide Sections
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("data-section");

    document.querySelectorAll("main section").forEach(sec => {
      sec.classList.remove("active");
    });

    document.getElementById(target).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Scroll to Top Button
let scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
};

scrollTopBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Contact Form Submission (with Formspree)
document.addEventListener("DOMContentLoaded", function () {
  let contactForm = document.querySelector("#contact form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      }).then(response => {
        if (response.ok) {
          alert("Thank you for contacting me! I will get back to you soon.");
          contactForm.reset();
        } else {
          alert("Oops! Something went wrong. Please try again.");
        }
      }).catch(error => {
        alert("Error: " + error.message);
      });
    });
  }
});
