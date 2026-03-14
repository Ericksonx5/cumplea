// JavaScript para las sorpresas de Miss Betssi

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. RELOJ EN TIEMPO REAL ---
    const dateTimeContainer = document.getElementById('date-time-container');

    function updateDateTime() {
        const now = new Date();
        const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const time = now.toLocaleTimeString('en-GB');
        dateTimeContainer.textContent = `${date} ${time}`;
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    // --- 2. ANIMACIÓN DE GIRASOLES CAYENDO ---
    const canvas = document.getElementById('birthday-canvas');
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 40; // Menos cantidad pero más detallados

    function createParticles() {
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height - height, 
                vx: Math.random() * 2 - 1, 
                vy: Math.random() * 2 + 1, 
                size: Math.random() * 10 + 10, // Tamaño del girasol
                rotation: Math.random() * Math.PI * 2,
                spin: Math.random() * 0.05 - 0.025 // Qué tan rápido gira
            });
        }
    }

    function drawSunflower(x, y, size, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);

        // Dibujar pétalos (8 pétalos amarillos)
        ctx.fillStyle = '#FFD700'; // Amarillo Girasol
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.rotate(Math.PI / 4);
            ctx.ellipse(0, size * 0.8, size * 0.3, size * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Dibujar el centro del girasol
        ctx.beginPath();
        ctx.fillStyle = '#5D4037'; // Marrón centro
        ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            drawSunflower(p.x, p.y, p.size, p.rotation);
        });
    }

    function update() {
        particles.forEach(p => {
            p.y += p.vy;
            p.x += Math.sin(p.y / 50) * p.vx;
            p.rotation += p.spin; // El girasol va girando mientras cae

            if (p.y > height + 40) {
                p.x = Math.random() * width;
                p.y = -40;
            }
        });
    }

    function animate() {
        draw();
        update();
        requestAnimationFrame(animate);
    }

    createParticles();
    animate();
});
