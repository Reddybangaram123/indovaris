/*====================================================
        INDOVARIS TECHNOLOGIES
        PARTICLES.JS
====================================================*/

const canvas = document.createElement("canvas");

canvas.id = "particles";

document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

function resizeCanvas(){

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const particles = [];

const particleCount = 80;

class Particle{

    constructor(){

        this.x = Math.random()*canvas.width;

        this.y = Math.random()*canvas.height;

        this.radius = Math.random()*3+1;

        this.dx = (Math.random()-0.5)*1.5;

        this.dy = (Math.random()-0.5)*1.5;

    }

    draw(){

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

        ctx.fillStyle="rgba(37,99,235,.7)";

        ctx.fill();

    }

    update(){

        this.x += this.dx;

        this.y += this.dy;

        if(this.x<0 || this.x>canvas.width){

            this.dx *= -1;

        }

        if(this.y<0 || this.y>canvas.height){

            this.dy *= -1;

        }

        this.draw();

    }

}

for(let i=0;i<particleCount;i++){

    particles.push(new Particle());

}

let mouse={

    x:null,

    y:null

};

window.addEventListener("mousemove",(e)=>{

    mouse.x=e.clientX;

    mouse.y=e.clientY;

});

function connectParticles(){

    for(let a=0;a<particles.length;a++){

        for(let b=a;b<particles.length;b++){

            const dx=particles[a].x-particles[b].x;

            const dy=particles[a].y-particles[b].y;

            const distance=Math.sqrt(dx*dx+dy*dy);

            if(distance<120){

                ctx.beginPath();

                ctx.strokeStyle="rgba(37,99,235,.12)";

                ctx.lineWidth=1;

                ctx.moveTo(particles[a].x,particles[a].y);

                ctx.lineTo(particles[b].x,particles[b].y);

                ctx.stroke();

            }

        }

    }

}

function mouseInteraction(){

    if(mouse.x===null)return;

    particles.forEach(p=>{

        const dx=mouse.x-p.x;

        const dy=mouse.y-p.y;

        const distance=Math.sqrt(dx*dx+dy*dy);

        if(distance<150){

            ctx.beginPath();

            ctx.moveTo(mouse.x,mouse.y);

            ctx.lineTo(p.x,p.y);

            ctx.strokeStyle="rgba(255,255,255,.20)";

            ctx.stroke();

        }

    });

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.update();

    });

    connectParticles();

    mouseInteraction();

    requestAnimationFrame(animate);

}

animate();

canvas.style.position="fixed";

canvas.style.top="0";

canvas.style.left="0";

canvas.style.width="100%";

canvas.style.height="100%";

canvas.style.zIndex="-1";

canvas.style.pointerEvents="none";

console.log("Particles Loaded Successfully");