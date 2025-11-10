const canvas = document.getElementById('nursing-background');
const ctx = canvas.getContext('2d');

let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
});

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1; // Particle size
        this.speedX = Math.random() * 0.5 - 0.25; // -0.25 to 0.25
        this.speedY = Math.random() * 0.5 - 0.25; // -0.25 to 0.25
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`; // Random color for now, will refine
        this.alpha = Math.random();
        this.dAlpha = Math.random() * 0.005 - 0.0025; // For subtle fading
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap particles around the screen
        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;

        this.alpha += this.dAlpha;
        if (this.alpha <= 0 || this.alpha >= 1) {
            this.dAlpha *= -1;
        }
    }

    draw() {
        // Define nursing-themed colors
        const colors = [
            `rgba(173, 216, 230, ${this.alpha})`, // Light Blue
            `rgba(255, 255, 255, ${this.alpha})`, // White
            `rgba(144, 238, 144, ${this.alpha})`  // Light Green
        ];
        // Randomly pick one of the colors for each particle
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

let particles = [];
const numberOfParticles = 100;

function init() {
    for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height); // Clear canvas for fresh draw

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();