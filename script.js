```javascript
const stages = [
    document.getElementById("introStage"),
    document.getElementById("photoStage1"),
    document.getElementById("photoStage2"),
    document.getElementById("photoStage3"),
    document.getElementById("messageStage"),
    document.getElementById("wishStage"),
    document.getElementById("finalStage")
];

const music = document.getElementById("birthdayMusic");

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let currentStage = 0;
let fireworksAnimation = null;
let particles = [];

// CHANGE PAGE
function showStage(stageNumber) {
    if (stageNumber < 0 || stageNumber >= stages.length) {
        return;
    }

    stages.forEach(stage => {
        if (stage) {
            stage.classList.remove("active");
        }
    });

    stages[stageNumber].classList.add("active");
    currentStage = stageNumber;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// OPEN SURPRISE
const openButton = document.getElementById("openButton");

openButton.addEventListener("click", async () => {
    showStage(1);

    try {
        await music.play();
    } catch (error) {
        console.error("Music could not play:", error);
    }
});

// NEXT PHOTO BUTTONS
document.querySelectorAll(".nextButton").forEach(button => {
    button.addEventListener("click", () => {
        showStage(currentStage + 1);
    });
});

// READ MESSAGE
document.getElementById("messageButton").addEventListener("click", () => {
    showStage(4);
});

// ONE LAST SURPRISE
document.getElementById("wishButton").addEventListener("click", () => {
    showStage(5);
});

// FIREWORKS BUTTON
document.getElementById("fireworksButton").addEventListener("click", () => {
    music.pause();
    music.currentTime = 0;

    showStage(6);
    startFireworks();
});

// REPLAY
document.getElementById("replayButton").addEventListener("click", () => {
    stopFireworks();

    music.pause();
    music.currentTime = 0;

    showStage(0);

    particles = [];

    if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
});

// CANVAS SIZE
function resizeCanvas() {
    if (!canvas) {
        return;
    }

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// FIREWORK PARTICLE
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        this.velocityX = Math.cos(angle) * speed;
        this.velocityY = Math.sin(angle) * speed;

        this.alpha = 1;
        this.radius = Math.random() * 3 + 1;
        this.gravity = 0.04;
    }

    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;

        this.velocityY += this.gravity;

        this.alpha -= 0.012;
    }

    draw() {
        if (!ctx) {
            return;
        }

        ctx.save();

        ctx.globalAlpha = this.alpha;
        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();

        ctx.restore();
    }
}

// CREATE FIREWORK
function createFirework(x, y) {
    const colors = [
        "#ff69b4",
        "#ff1493",
        "#ffd700",
        "#ffffff",
        "#a855f7",
        "#ff8c00",
        "#00ffff",
        "#ffb6c1"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 90; i++) {
        particles.push(new Particle(x, y, color));
    }
}

// FIREWORK ANIMATION
function animateFireworks() {
    if (!ctx || !canvas) {
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];

        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    if (Math.random() < 0.06) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6;

        createFirework(x, y);
    }

    fireworksAnimation = requestAnimationFrame(animateFireworks);
}

// START FIREWORKS
function startFireworks() {
    stopFireworks();

    particles = [];

    if (!canvas || !ctx) {
        return;
    }

    for (let i = 0; i < 5; i++) {
        createFirework(
            Math.random() * canvas.width,
            Math.random() * canvas.height * 0.5
        );
    }

    animateFireworks();
}

// STOP FIREWORKS
function stopFireworks() {
    if (fireworksAnimation !== null) {
        cancelAnimationFrame(fireworksAnimation);
        fireworksAnimation = null;
    }

    particles = [];

    if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}
```
