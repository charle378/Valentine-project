// ========================
// 1. CREATE FLOATING HEARTS
// ========================
function createHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💖', '💗', '💓', '💘', '💝', '❤️', '🧡', '💛'];
    
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Random properties
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        
        container.appendChild(heart);
    }
}

// ========================
// 2. ESCAPING NO BUTTON LOGIC
// ========================
const btnNo = document.getElementById('btnNo');
const buttonsContainer = document.querySelector('.buttons');
let btnNoMoving = false;
let escapeRadius = 120;
let mouseX = 0, mouseY = 0;

// Track mouse movement
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (celebrationActive) return;
    
    const btnRect = btnNo.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    
    const distance = Math.sqrt(
        Math.pow(e.clientX - btnCenterX, 2) +
        Math.pow(e.clientY - btnCenterY, 2)
    );
    
    if (distance < escapeRadius && !btnNoMoving) {
        moveNoButton();
    }
});

// Touch support for mobile
document.addEventListener('touchmove', (e) => {
    if (celebrationActive) return;
    const touch = e.touches[0];
    mouseX = touch.clientX;
    mouseY = touch.clientY;
    
    const btnRect = btnNo.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    
    const distance = Math.sqrt(
        Math.pow(touch.clientX - btnCenterX, 2) +
        Math.pow(touch.clientY - btnCenterY, 2)
    );
    
    if (distance < escapeRadius && !btnNoMoving) {
        moveNoButton();
        e.preventDefault();
    }
}, { passive: false });

function moveNoButton() {
    btnNoMoving = true;
    
    const containerRect = buttonsContainer.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;
    
    let newX, newY;
    const safeDistance = 150;
    
    do {
        newX = Math.random() * maxX;
        newY = Math.random() * maxY;
    } while (
        Math.sqrt(Math.pow(mouseX - (newX + btnRect.width/2), 2) + 
                 Math.pow(mouseY - (newY + btnRect.height/2), 2)) < safeDistance
    );
    
    btnNo.style.transition = 'left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    btnNo.style.left = newX + 'px';
    btnNo.style.top = newY + 'px';
    
    const originalText = btnNo.textContent;
    const taunts = ['Try!', 'Nope!', 'Missed!', 'Too slow!', 'Not today!', 'Catch me!'];
    btnNo.textContent = taunts[Math.floor(Math.random() * taunts.length)];
    
    escapeRadius = Math.max(80, escapeRadius - 2);
    
    setTimeout(() => {
        btnNo.textContent = originalText;
        btnNoMoving = false;
    }, 350);
}

// ========================
// 3. YES BUTTON CELEBRATION
// ========================
const btnYes = document.getElementById('btnYes');
const successMessage = document.getElementById('successMessage');
const celebrationHeader = document.getElementById('celebrationHeader');
const resetButton = document.getElementById('resetButton');
const question = document.querySelector('h1');
let celebrationActive = false;
let particles = [];

btnYes.addEventListener('click', function() {
    if (celebrationActive) return;
    celebrationActive = true;
    
    document.querySelector('.buttons').style.opacity = '0';
    document.querySelector('.buttons').style.transform = 'scale(0.8)';
    document.querySelector('.buttons').style.pointerEvents = 'none';
    
    question.style.opacity = '0';
    question.style.transform = 'translateY(-30px)';
    
    setTimeout(() => {
        celebrationHeader.style.display = 'block';
        successMessage.style.display = 'block';
        resetButton.style.display = 'block';
        
        document.body.style.background = 'linear-gradient(135deg, #ffd6e0 0%, #fff0f5 50%, #fffaf0 100%)';
        
        document.querySelectorAll('.heart').forEach(heart => {
            heart.style.animationDuration = '3s';
            heart.style.opacity = '0.9';
        });
        
        createParticleExplosion();
        startContinuousParticles();
    }, 600);
});

// ========================
// 4. PARTICLE EFFECTS
// ========================
function createParticleExplosion() {
    const colors = ['#FF4D6D', '#FF8FA3', '#FFB3C1', '#FFD700', '#FFFFFF'];
    const card = document.querySelector('.valentine-card');
    const cardRect = card.getBoundingClientRect();
    
    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const startX = cardRect.left + cardRect.width / 2;
        const startY = cardRect.top + cardRect.height / 2;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        particle.style.width = particle.style.height = (Math.random() * 15 + 8) + 'px';
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        const angle = Math.random() * Math.PI * 2;
        const distance = 150 + Math.random() * 250;
        
        const targetX = startX + Math.cos(angle) * distance;
        const targetY = startY + Math.sin(angle) * distance;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${targetX - startX}px, ${targetY - startY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1200 + Math.random() * 1000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
        });
    }
}

function startContinuousParticles() {
    if (!celebrationActive) return;
    
    if (Math.random() < 0.3) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.backgroundColor = ['#FF4D6D', '#FF8FA3', '#FFB3C1', '#FFD700'][Math.floor(Math.random() * 4)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = '100vh';
        particle.style.width = particle.style.height = (Math.random() * 10 + 5) + 'px';
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        const duration = 3000 + Math.random() * 2000;
        particle.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
            { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
        ], { duration: duration, easing: 'linear' });
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
                particles = particles.filter(p => p !== particle);
            }
        }, duration);
    }
    
    setTimeout(startContinuousParticles, 300);
}

// ========================
// 5. RESET FUNCTIONALITY
// ========================
resetButton.addEventListener('click', resetPage);

function resetPage() {
    celebrationActive = false;
    
    celebrationHeader.style.display = 'none';
    successMessage.style.display = 'none';
    resetButton.style.display = 'none';
    
    question.style.opacity = '1';
    question.style.transform = 'translateY(0)';
    
    const buttonsEl = document.querySelector('.buttons');
    buttonsEl.style.opacity = '1';
    buttonsEl.style.transform = 'scale(1)';
    buttonsEl.style.pointerEvents = 'auto';
    buttonsEl.style.display = 'flex';
    
    btnNo.style.transition = 'left 0.5s ease, top 0.5s ease';
    btnNo.style.left = '60%';
    btnNo.style.top = '10px';
    
    escapeRadius = 120;
    
    document.body.style.background = 'linear-gradient(135deg, var(--bg-color) 0%, #ffe6eb 100%)';
    
    document.querySelectorAll('.heart').forEach(heart => {
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
    });
    
    particles.forEach(particle => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    });
    particles = [];
}

// ========================
// 6. INITIALIZE EVERYTHING
// ========================
window.addEventListener('DOMContentLoaded', () => {
    createHearts();
    
    btnNo.style.position = 'absolute';
    btnNo.style.left = '60%';
    btnNo.style.top = '10px';
    
    console.log("💖 Valentine's page loaded successfully!");
    console.log("🎮 Try to catch the NO button - it will escape!");
    console.log("💘 Click YES to see the celebration!");
});