// ==========================
// Mobile Menu Toggle
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// ==========================
// Close Menu After Click
// ==========================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});

// ==========================
// Navbar Scroll Effect
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,.15)";

        document.querySelector(".logo").style.color = "#ff6b35";

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.style.color = "#333";

        });

        document.querySelector(".menu-btn").style.color = "#333";

    }

    else {

        navbar.style.background = "rgba(255,255,255,.18)";
        navbar.style.boxShadow = "none";

        document.querySelector(".logo").style.color = "#ffffff";

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.style.color = "#ffffff";

        });

        document.querySelector(".menu-btn").style.color = "#ffffff";

    }

});