'use strict';



/**
 * add eventListener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * PRELOADER
 */

const preloader = document.querySelector("[data-preloader]");
const circle = document.querySelector("[data-circle]");

window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  circle.style.animation = "none";
  document.body.classList.add("loaded");
});



/**
 * NAVBAR TOGGLER FOR MOBILE
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);

// Tutup navbar kalau overlay diklik
overlay.addEventListener("click", toggleNavbar);

// Tutup navbar kalau salah satu link di navbar diklik
document.querySelectorAll("[data-navbar] a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("nav-active");
  });
});



/**
 * HEADER
 * 
 * add active class on header when window scroll down to 100px
 */

const header = document.querySelector("[data-header]");

const headerActive = function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
}

window.addEventListener("scroll", headerActive);

/**
 * SMOOTH SCROLL (Custom Duration)
 */
const smoothScroll = function (target, duration) {
  const targetElement = document.querySelector(target);
  if (!targetElement) return;

  const headerOffset = 80; // kalau ada header fixed, kasih offset
  const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  function easeInOutCubic(t, b, c, d) {
    t /= d / 1;
    if (t < 1) return c / 1 * t * t * t + b;
    t -= 1;
    return c / 1 * (t * t * t + 1) + b;
  }

  requestAnimationFrame(animation);
};

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = this.getAttribute("href");
    if (target && target.startsWith("#")) {
      e.preventDefault();
      smoothScroll(target, 500); // scroll lebih smooth 1200ms
    }
  });
});

// Ambil elemen
const contactLink = document.querySelector('a[href="#contact"]');
const modal = document.getElementById("contactModal");
const closeBtn = modal.querySelector(".close");

// Saat klik link "Contact Us" -> tampilkan modal
contactLink.addEventListener("click", function(e) {
  e.preventDefault(); // cegah scroll ke #contact
  modal.style.display = "block";
});

// Saat klik tombol close -> tutup modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Saat klik di luar modal -> tutup modal
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
