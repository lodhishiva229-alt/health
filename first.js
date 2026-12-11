// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

// WhatsApp Enquiry Form Handler
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const text =
      `Hello GoHealthDigit,\n` +
      `Name/Practice: ${name}\n` +
      `Phone: ${phone}\n` +
      `Service Needed: ${service}\n` +
      `Message: ${message || "Enquiry from website"}`;

    const whatsappUrl = `https://wa.me/919177095352?text=${encodeURIComponent(text)}`;

    if (formStatus) {
      formStatus.textContent = "Opening WhatsApp with your enquiry details...";
    }

    window.open(whatsappUrl, "_blank", "noopener");
  });
}