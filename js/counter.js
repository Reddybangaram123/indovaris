/*====================================================
        INDOVARIS TECHNOLOGIES
        COUNTER.JS
====================================================*/

// =============================================
// ANIMATED COUNTERS
// =============================================

const counters = document.querySelectorAll(".counter");

const speed = 200;

function runCounter(counter){

    const target = Number(counter.dataset.target);

    let count = 0;

    const increment = target / speed;

    function updateCounter(){

        count += increment;

        if(count < target){

            counter.innerHTML = Math.ceil(count);

            requestAnimationFrame(updateCounter);

        }

        else{

            counter.innerHTML = target.toLocaleString();

        }

    }

    updateCounter();

}

// =============================================
// INTERSECTION OBSERVER
// =============================================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            runCounter(entry.target);

            observer.unobserve(entry.target);

        }

    });

},{
    threshold:0.5
});

counters.forEach(counter=>{

    observer.observe(counter);

});

// =============================================
// PROGRESS BAR
// =============================================

const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const bar = entry.target;

            const value = bar.dataset.progress;

            bar.style.width = value + "%";

            progressObserver.unobserve(bar);

        }

    });

},{
    threshold:.4
});

progressBars.forEach(bar=>{

    progressObserver.observe(bar);

});

// =============================================
// CIRCULAR COUNTER
// =============================================

const circles = document.querySelectorAll(".circle-progress");

circles.forEach(circle=>{

    const percentage = circle.dataset.value;

    circle.style.background =

        `conic-gradient(#2563EB ${percentage*3.6}deg,#E5E7EB 0deg)`;

});

// =============================================
// CONSOLE
// =============================================

console.log("Counter.js Loaded Successfully");