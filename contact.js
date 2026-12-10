/* =========================================
   WISDOM GADGETS - CONTACT JAVASCRIPT
========================================= */

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const contactNav = document.getElementById("contactNav");

if (menuToggle && contactNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = contactNav.classList.toggle("show");

    menuToggle.innerHTML = isOpen
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);

  });

  // CLOSE MENU AFTER CLICKING A LINK
  contactNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      contactNav.classList.remove("show");

      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}


// AUTOMATIC COPYRIGHT YEAR
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// MAGIC BUTTON CLICK EFFECT
document.querySelectorAll(".magic-btn, .location-button").forEach(button => {

  button.addEventListener("pointerdown", () => {

    button.style.transform = "scale(0.97)";

  });

  button.addEventListener("pointerup", () => {

    button.style.transform = "";

  });

  button.addEventListener("pointerleave", () => {

    button.style.transform = "";

  });

});


// SOCIAL MEDIA LINKS
const wisdomSocials = {

  instagram:
    "https://www.instagram.com/wisdom_gadgets",

  facebook:
    "https://www.facebook.com/share/1A2eNstitW/tiktok",

  tiktok:
    "https://www.tiktok.com/@wisdomgadgets7",

  threads:
    "https://www.threads.com/@wisdom_gadgets",

  whatsapp:
    "https://wa.me/2349015882038"

};


// PREVENT EMPTY IMAGE SPACES FROM BREAKING DESIGN
document.querySelectorAll(".location-image").forEach(image => {

  image.addEventListener("contextmenu", event => {
    // Keep the page layout unaffected.
  });

});

console.log("WISDOM GADGETS Contact Page Loaded Successfully.");