const textToType = "[system] Initializing heart.PROTOCOL_v2.0...";
const typedTextElement = document.getElementById('typed-text');
const decryptBtn = document.getElementById('decrypt-btn');
const terminal = document.getElementById('terminal');
const heartSpace = document.getElementById('heart-space');
const cursor = document.getElementById('cursor');

let index = 0;

function typeEffect() {
    if (index < textToType.length) {
        typedTextElement.textContent += textToType.charAt(index);
        index++;
        setTimeout(typeEffect, 40);
    } else {
        setTimeout(() => {
            typedTextElement.innerHTML += "<br><span style='color: #6e6e80; font-size: 14px;'>&gt; One encrypted package found for you.</span>";
            cursor.style.display = 'none';
        }, 400);
    }
}

window.onload = typeEffect;

function isInsideHeart(x, y) {
    const nx = x / 14;
    const ny = -y / 14;
    return Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3) <= 0;
}

function startHeartAnimation() {
    terminal.style.opacity = '0';
    setTimeout(() => terminal.style.display = 'none', 500);
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2 - 20;
    const scale = Math.min(window.innerWidth, window.innerHeight) * 0.022;

    const borderElements = 250;
    for (let i = 0; i < borderElements; i++) {
        const t = (i / borderElements) * 2 * Math.PI;
        const heartX = 16 * Math.pow(Math.sin(t), 3);
        const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        createHeartParticle(centerX + heartX * scale, centerY + heartY * scale, centerX, centerY, true);
    }

    let insideCount = 0;
    const maxAttempts = 3000;
    let attempts = 0;

    while (insideCount < 350 && attempts < maxAttempts) {
        attempts++;
        const randomX = (Math.random() - 0.5) * 35;
        const randomY = (Math.random() - 0.5) * 35;

        if (isInsideHeart(randomX, randomY)) {
            const targetX = centerX + randomX * scale;
            const targetY = centerY + randomY * scale;

            createHeartParticle(targetX, targetY, centerX, centerY, false);
            insideCount++;
        }
    }
}

function createHeartParticle(targetX, targetY, centerX, centerY, isBorder) {
    const span = document.createElement('span');
    span.className = 'heart-text';
    span.textContent = 'Evelina';
    heartSpace.appendChild(span);

    const startX = centerX + (Math.random() - 0.5) * 20;
    const startY = centerY + (Math.random() - 0.5) * 20;

    span.style.left = `${startX}px`;
    span.style.top = `${startY}px`;

    const fontSize = isBorder ? (11 + Math.random() * 5) : (8 + Math.random() * 5);
    span.style.fontSize = `${fontSize}px`;
    if (!isBorder) {
        span.style.opacity = '0.8';
        span.style.filter = 'blur(0.3px)';
    }

    const delay = Math.random() * 500;
    const duration = 1200 + Math.random() * 800;

    span.animate([
        {
            left: `${startX}px`,
            top: `${startY}px`,
            opacity: 0,
            transform: 'translate(-50%, -50%) scale(0.2)'
        },
        {
            opacity: 0.9,
            offset: 0.2
        },
        {
            left: `${targetX}px`,
            top: `${targetY}px`,
            opacity: isBorder ? 1 : 0.85,
            transform: 'translate(-50%, -50%) scale(1)'
        }
    ], {
        duration: duration,
        delay: delay,
        fill: 'forwards',
        easing: 'cubic-bezier(0.075, 0.82, 0.165, 1)'
    });

    setTimeout(() => {
        span.animate([
            { opacity: isBorder ? 1 : 0.85, textShadow: '0 0 8px rgba(255, 42, 95, 0.8)' },
            { opacity: 0.5, textShadow: '0 0 3px rgba(255, 42, 95, 0.3)' },
            { opacity: isBorder ? 1 : 0.85, textShadow: '0 0 12px rgba(255, 42, 95, 1)' }
        ], {
            duration: 2000 + Math.random() * 2500,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });
    }, delay + duration);
}

decryptBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startHeartAnimation();
});

document.addEventListener('click', () => {
    if (terminal.style.opacity !== '0') {
        startHeartAnimation();
    }
});