/*====================================================
        INDOVARIS TECHNOLOGIES
        MAIN JAVASCRIPT
====================================================*/

// ==============================
// PRELOADER
// ==============================

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    if (preloader) {

        preloader.style.opacity = "0";

        setTimeout(() => {

            preloader.style.display = "none";

        }, 600);

    }

});

// ==============================
// STICKY NAVBAR
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});

// ==============================
// MOBILE MENU
// ==============================

document.addEventListener("DOMContentLoaded",function(){

const menu=document.getElementById("menuToggle");

const nav=document.getElementById("navLinks");

menu.addEventListener("click",function(){

menu.classList.toggle("active");

nav.classList.toggle("active");

});

});

// ==============================
// CLOSE MENU
// ==============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ==============================
// BACK TO TOP
// ==============================

const backTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.classList.add("active");

    } else {

        backTop.classList.remove("active");

    }

});

if (backTop) {

    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ==============================
// ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (pageYOffset >= sectionTop - 120) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==============================
// HEADER SHADOW
// ==============================

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.12)";

    }

    else {

        header.style.boxShadow = "none";

    }

});

// ==============================
// HERO BUTTON EFFECT
// ==============================

document.querySelectorAll(".btn-primary").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px)";

    });

});

// ==============================
// PARALLAX HERO
// ==============================

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if (hero) {

        hero.style.backgroundPositionY =

            window.pageYOffset * 0.5 + "px";

    }

});

// ==============================
// PAGE LOADED
// ==============================

console.log("INDOVARIS Website Loaded Successfully");