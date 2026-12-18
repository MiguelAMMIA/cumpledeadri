const clownBtn = document.getElementById('clownBtn');
const messageModal = document.getElementById('messageModal');
const closeModal = document.getElementById('closeModal');

function openMessage(e) {
if (e) e.preventDefault();
messageModal.classList.add('active');
launchConfetti();
}

function closeMessage() {
messageModal.classList.remove('active');
}

clownBtn.addEventListener('click', openMessage);
closeModal.addEventListener('click', closeMessage);

messageModal.addEventListener('click', (e) => {
if (e.target === messageModal) {
    closeMessage();
}
});

document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
    closeMessage();
}
});

const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const colors = ['#e11d74', '#0284c7', '#facc15', '#34d399', '#a78bfa', '#fb7185'];

function launchConfetti() {
for (let i = 0; i < 90; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 100,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: 2.5 + Math.random() * 4,
      speedX: (Math.random() - 0.5) * 3,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8
    });
}
}

function animateConfetti() {
ctx.clearRect(0, 0, canvas.width, canvas.height);

particles.forEach((p, index) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();

    if (p.y > canvas.height + 20) {
    particles.splice(index, 1);
    }
});

requestAnimationFrame(animateConfetti);
}

launchConfetti();
animateConfetti();