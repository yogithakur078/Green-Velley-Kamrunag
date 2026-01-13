const Togglebtn = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");

Togglebtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        Togglebtn.innerHTML = "✕";
    }
    else {
        Togglebtn.innerHTML = "☰"
    }
});
// bg img
const slides = document.querySelectorAll(".hero-slide");
let iit = 0;

setInterval(() => {
    slides[iit].classList.remove("active");
    iit = (iit + 1) % slides.length;
    slides[iit].classList.add("active");
}, 3500);

//    slider
const slider = document.querySelector(".delivery");
const nextbtn = document.getElementById("next");
const prevbtn = document.getElementById("prev");

let cardWidth = slider.querySelector(".delivery-card").offsetWidth + 20;

window.addEventListener('resize', () => {
    cardWidth = slider.querySelector(".delivery-card").offsetWidth + 20;
});

nextbtn.addEventListener("click", () => {
    slider.scrollBy({ left: cardWidth, behavior: "smooth" });
});

prevbtn.addEventListener("click", () => {
    slider.scrollBy({ left: -cardWidth, behavior: "smooth" });
});