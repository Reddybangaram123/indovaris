/*====================================================
        INDOVARIS TECHNOLOGIES
        ANIMATIONS.JS
====================================================*/

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(

".service-card, .solution-card, .industry-card, .portfolio-card, .why-card, .innovation-card, .stat-card, .step"

);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            element.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ==========================================
// FADE LEFT
// ==========================================

const fadeLeft = document.querySelectorAll(".fade-left-trigger");

function revealLeft() {

    fadeLeft.forEach((item) => {

        if (item.getBoundingClientRect().top < window.innerHeight - 100) {

            item.classList.add("fade-left");

        }

    });

}

window.addEventListener("scroll", revealLeft);

revealLeft();


// ==========================================
// FADE RIGHT
// ==========================================

const fadeRight = document.querySelectorAll(".fade-right-trigger");

function revealRight() {

    fadeRight.forEach((item) => {

        if (item.getBoundingClientRect().top < window.innerHeight - 100) {

            item.classList.add("fade-right");

        }

    });

}

window.addEventListener("scroll", revealRight);

revealRight();


// ==========================================
// ZOOM ANIMATION
// ==========================================

const zoomItems = document.querySelectorAll(".zoom-trigger");

function zoomAnimation() {

    zoomItems.forEach((item) => {

        if (item.getBoundingClientRect().top < window.innerHeight - 120) {

            item.classList.add("zoom");

        }

    });

}

window.addEventListener("scroll", zoomAnimation);

zoomAnimation();


// ==========================================
// FLOATING ELEMENTS
// ==========================================

document.querySelectorAll(".floating").forEach((item) => {

    item.classList.add("float");

});


// ==========================================
// ROTATING ICONS
// ==========================================

document.querySelectorAll(".rotate-icon").forEach((item) => {

    item.classList.add("rotate");

});


// ==========================================
// PULSE EFFECT
// ==========================================

document.querySelectorAll(".pulse-item").forEach((item) => {

    item.classList.add("pulse");

});


// ==========================================
// HERO PARALLAX
// ==========================================

const heroImage = document.querySelector(".hero-image");

window.addEventListener("scroll", () => {

    if (heroImage) {

        heroImage.style.transform =

            "translateY(" + window.scrollY * 0.15 + "px)";

    }

});


// ==========================================
// PORTFOLIO HOVER
// ==========================================

document.querySelectorAll(".portfolio-card").forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// ==========================================
// SERVICE CARD EFFECT
// ==========================================

document.querySelectorAll(".service-card").forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =

            "0 25px 60px rgba(37,99,235,.20)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "";

    });

});


// ==========================================
// GLOW EFFECT
// ==========================================

document.querySelectorAll(".glow").forEach((item) => {

    item.addEventListener("mouseenter", () => {

        item.style.boxShadow =

            "0 0 35px rgba(37,99,235,.45)";

    });

    item.addEventListener("mouseleave", () => {

        item.style.boxShadow = "";

    });

});


// ==========================================
// PAGE TRANSITION
// ==========================================

document.body.classList.add("loaded");


// ==========================================
// CONSOLE
// ==========================================

console.log("Animations Loaded Successfully");