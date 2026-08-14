/*====================================================
        INDOVARIS TECHNOLOGIES
        SLIDER.JS
====================================================*/

// ============================================
// TESTIMONIAL SLIDER
// ============================================

const testimonials = document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

function showTestimonials() {

    testimonials.forEach((item) => {

        item.style.display = "none";

    });

    testimonialIndex++;

    if (testimonialIndex > testimonials.length) {

        testimonialIndex = 1;

    }

    if (testimonials.length > 0) {

        testimonials[testimonialIndex - 1].style.display = "block";

    }

}

setInterval(showTestimonials, 5000);

showTestimonials();

// ============================================
// CLIENT LOGO AUTO SLIDER
// ============================================

const logoSlider = document.querySelector(".client-slider");

if (logoSlider) {

    let scrollAmount = 0;

    function autoScroll() {

        scrollAmount += 1;

        logoSlider.scrollLeft = scrollAmount;

        if (

            scrollAmount >=

            logoSlider.scrollWidth - logoSlider.clientWidth

        ) {

            scrollAmount = 0;

        }

    }

    setInterval(autoScroll, 20);

}

// ============================================
// PORTFOLIO FILTER
// ============================================

const filterButtons = document.querySelectorAll(".filter-btn");

const portfolioItems = document.querySelectorAll(".portfolio-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        portfolioItems.forEach((item) => {

            if (

                filter === "all" ||

                item.dataset.category === filter

            ) {

                item.style.display = "block";

            }

            else {

                item.style.display = "none";

            }

        });

    });

});

// ============================================
// HERO IMAGE SLIDER
// ============================================

const heroSlides = document.querySelectorAll(".hero-slide");

let heroIndex = 0;

function heroSlider() {

    heroSlides.forEach((slide) => {

        slide.classList.remove("active");

    });

    heroIndex++;

    if (heroIndex > heroSlides.length) {

        heroIndex = 1;

    }

    if (heroSlides.length > 0) {

        heroSlides[heroIndex - 1].classList.add("active");

    }

}

setInterval(heroSlider, 4000);

heroSlider();

// ============================================
// SIMPLE CAROUSEL
// ============================================

const carousel = document.querySelector(".carousel");

if (carousel) {

    let position = 0;

    function moveCarousel() {

        position += 320;

        if (position >= carousel.scrollWidth) {

            position = 0;

        }

        carousel.scrollTo({

            left: position,

            behavior: "smooth"

        });

    }

    setInterval(moveCarousel, 3000);

}

// ============================================
// PREVIOUS / NEXT BUTTONS
// ============================================

const nextButton = document.querySelector(".next-slide");

const previousButton = document.querySelector(".prev-slide");

if (nextButton && previousButton) {

    nextButton.addEventListener("click", () => {

        heroSlider();

    });

    previousButton.addEventListener("click", () => {

        heroIndex -= 2;

        if (heroIndex < 0) {

            heroIndex = heroSlides.length - 2;

        }

        heroSlider();

    });

}

// ============================================
// TOUCH SUPPORT
// ============================================

let touchStartX = 0;

let touchEndX = 0;

document.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

});

document.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    if (touchEndX < touchStartX - 50) {

        heroSlider();

    }

    if (touchEndX > touchStartX + 50) {

        heroIndex -= 2;

        if (heroIndex < 0) {

            heroIndex = heroSlides.length - 2;

        }

        heroSlider();

    }

});

// ============================================
// CONSOLE
// ============================================

console.log("Slider.js Loaded Successfully");