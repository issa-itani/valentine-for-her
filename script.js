const girlfriendName = 'My Love';
const customMessage = `Thank you hayete for being in my life, I love you so much w I can't wait to spend the rest of my life with you. Nshalla ken sene w nehna ma3 baad aloube.`;
const dateTime = '2026-02-14T20:00:00';

const titleText = document.getElementById('titleText');
const messageText = document.getElementById('messageText');
const cursor = document.getElementById('cursor');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const buttonsSection = document.getElementById('buttonsSection');
const successSection = document.getElementById('successSection');
const successMessage = document.getElementById('successMessage');
const heartsContainer = document.getElementById('heartsContainer');
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiCtx = confettiCanvas.getContext('2d');

let messageIndex = 0;
let typewriterSpeed = 50;
let confettiParticles = [];

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setPageTitle();
    startTypewriterEffect();
    setupDateCountdown();
    setupButtonListeners();
    generateFloatingHearts();
    setupCanvasSize();
    window.addEventListener('resize', setupCanvasSize);
}

function setPageTitle() {
    titleText.textContent = `Will You Be My Valentine Boss? 💕`;
}

function startTypewriterEffect() {
    cursor.style.display = 'inline-block';
    typewriteMessage();
}

function typewriteMessage() {
    if (messageIndex < customMessage.length) {
        const char = customMessage[messageIndex];
        messageText.textContent += char;
        messageIndex++;
        
        const variation = typewriterSpeed + Math.random() * 30;
        setTimeout(typewriteMessage, variation);
    } else {
        cursor.style.animation = 'none';
    }
}

function setupDateCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const targetDate = new Date(dateTime).getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function setupButtonListeners() {
    yesBtn.addEventListener('click', handleYesClick);
    noBtn.addEventListener('mouseenter', handleNoHover);
    noBtn.addEventListener('mousedown', handleNoHover);
    noBtn.addEventListener('mousemove', handleNoHover);
    noBtn.addEventListener('touchstart', handleNoHover);
    noBtn.addEventListener('touchmove', handleNoHover);
    document.addEventListener('mousemove', checkMouseNearButton);
}

function handleYesClick() {
    yesBtn.disabled = true;
    noBtn.disabled = true;

    triggerConfetti();

    buttonsSection.style.opacity = '0';
    buttonsSection.style.transition = 'opacity 0.5s ease-out';
    setTimeout(() => {
        buttonsSection.classList.add('hidden');
    }, 500);

    successSection.classList.remove('hidden');
    successMessage.textContent = `YAYYYYY SANK U BOSSSS`;

    setTimeout(() => {
        document.getElementById('successGif').classList.remove('hidden');
    }, 600);
}

function handleNoHover(e) {
    e.preventDefault();
    repositionNoButton();
}

function checkMouseNearButton(e) {
    const buttonRect = noBtn.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const distX = mouseX - (buttonRect.left + buttonRect.width / 2);
    const distY = mouseY - (buttonRect.top + buttonRect.height / 2);
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < 80) {
        repositionNoButton();
    }
}

function repositionNoButton() {
    const containerRect = buttonsSection.getBoundingClientRect();
    const buttonWidth = noBtn.offsetWidth || 80;
    const buttonHeight = noBtn.offsetHeight || 45;

    const maxX = containerRect.width - buttonWidth - 15;
    const maxY = containerRect.height - buttonHeight - 15;

    const randomX = Math.max(5, Math.random() * maxX);
    const randomY = Math.max(5, Math.random() * maxY);

    const rotation = Math.random() * 6 - 3;

    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transform = `rotate(${rotation}deg)`;
    noBtn.style.transition = 'none';
    noBtn.style.zIndex = '50';
}

function generateFloatingHearts() {
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = '💖';

        const size = Math.random() * 20 + 15;
        const opacity = Math.random() * 0.5 + 0.3;
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = Math.random() * 5 + 8;

        heart.style.fontSize = size + 'px';
        heart.style.opacity = opacity;
        heart.style.left = left + '%';
        heart.style.bottom = '-50px';
        heart.style.animation = `floatUp ${duration}s linear ${delay}s forwards`;
        heart.style.willChange = 'transform, opacity';

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }

    setInterval(createHeart, 800);

    for (let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 200);
    }
}

function setupCanvasSize() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

function triggerConfetti() {
    const buttonRect = yesBtn.getBoundingClientRect();
    const centerX = buttonRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top + buttonRect.height / 2;

    for (let i = 0; i < 60; i++) {
        const angle = (Math.PI * 2 * i) / 60;
        const velocity = 8 + Math.random() * 6;

        confettiParticles.push({
            x: centerX,
            y: centerY,
            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity,
            color: getRandomConfettiColor(),
            size: Math.random() * 8 + 4,
            life: 1,
            decay: Math.random() * 0.015 + 0.015,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: Math.random() * 0.2 - 0.1,
        });
    }

    animateConfetti();
}

function getRandomConfettiColor() {
    const colors = [
        '#ff69b4', '#ff1493', '#ff6b9d', '#ff0000', '#ffb3d9',
        '#c41e80', '#ff4da6', '#ff85c1'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function animateConfetti() {
    if (confettiParticles.length === 0) return;

    const gravity = 0.2;

    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confettiParticles = confettiParticles.filter(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += gravity;
        particle.life -= particle.decay;
        particle.rotation += particle.rotationSpeed;

        confettiCtx.save();
        confettiCtx.translate(particle.x, particle.y);
        confettiCtx.rotate(particle.rotation);
        confettiCtx.globalAlpha = particle.life;
        confettiCtx.fillStyle = particle.color;
        confettiCtx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
        confettiCtx.restore();

        return particle.life > 0;
    });

    if (confettiParticles.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

document.addEventListener('touchstart', (e) => {
}, { passive: true });
