const canvas = document.getElementById('starry-sky');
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

// Estrella base
class Star {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 1.5;
        this.alpha = Math.random();
        this.dAlpha = Math.random() * 0.02 - 0.01; // Para que parpadeen
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
        ctx.fill();
    }

    update() {
        this.alpha += this.dAlpha;
        if (this.alpha <= 0 || this.alpha >= 1) {
            this.dAlpha *= -1;
        }
        this.draw();
    }
}

// Estrella fugaz
class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = 0;
        this.len = Math.random() * 80 + 10;
        this.speed = Math.random() * 10 + 6;
        this.size = Math.random() * 1 + 0.5;
        this.waitTime = new Date().getTime() + Math.random() * 3000 + 500;
        this.active = false;
    }

    update() {
        if (this.active) {
            this.x -= this.speed;
            this.y += this.speed;
            if (this.x < 0 || this.y >= height) {
                this.reset();
            }
        } else {
            if (new Date().getTime() > this.waitTime) {
                this.active = true;
            }
        }
    }

    draw() {
        if (this.active) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.lineWidth = this.size;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.len, this.y - this.len);
            ctx.stroke();
        }
    }
}

let stars = [];
for (let i = 0; i < 300; i++) {
    stars.push(new Star());
}

let shootingStars = [];
for (let i = 0; i < 3; i++) {
    shootingStars.push(new ShootingStar());
}

function animate() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => star.update());
    shootingStars.forEach(sstar => {
        sstar.update();
        sstar.draw();
    });

    requestAnimationFrame(animate);
}

animate();

// --- Digital Clock ---
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'

    // Add leading zeros
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
    const clockElement = document.getElementById('digital-clock');
    if (clockElement) {
        clockElement.textContent = timeString;
    }
}

// --- Background Music ---
const backgroundMusic = document.getElementById('background-music');
let hasInteracted = false;

function playMusicOnInteraction() {
    if (!hasInteracted && backgroundMusic.paused) {
        backgroundMusic.play().catch(error => {
            console.log("El navegador impidió la reproducción automática. Se requiere interacción del usuario.");
        });
        hasInteracted = true;
        // Remove the listener after the first interaction
        document.body.removeEventListener('click', playMusicOnInteraction);
        document.body.removeEventListener('touchstart', playMusicOnInteraction);
    }
}

// Listen for the first click or touch anywhere on the page
document.body.addEventListener('click', playMusicOnInteraction);
document.body.addEventListener('touchstart', playMusicOnInteraction);


// Update the clock every second
setInterval(updateClock, 1000);

// Initial call to display clock immediately
updateClock();
