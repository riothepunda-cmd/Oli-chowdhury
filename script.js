
// ===============================
// OLI CHOWDHURY PORTFOLIO
// JAVASCRIPT
// ===============================

// PAGE LOADER

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 700);
});


// NAVBAR SCROLL EFFECT

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

});


// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuBtn.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU WHEN CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");

  });

});


// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});


// VIDEO ERROR CHECK

const video = document.querySelector(".hero-video");

if (video) {

  video.addEventListener("error", () => {

    console.warn(
      "Video not found. Check assets/background.mp4"
    );

  });

}
