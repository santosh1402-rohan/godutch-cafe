// Welcome message
window.addEventListener("load", () => {
    console.log("Welcome to Go Dutch Cafe ☕");
});

// Navbar background on scroll
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.style.background = "#2b1d18";
        nav.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
    } else {
        nav.style.background = "#3e2723";
        nav.style.boxShadow = "none";
    }
});

// Contact Form
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("✅ Thank you for contacting Go Dutch Cafe! We will get back to you soon.");

    form.reset();
});

// Fade animation on scroll
const cards = document.querySelectorAll(".card, .review, .gallery img");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.7s";
    observer.observe(card);
});