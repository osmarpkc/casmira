// Animação de corações flutuando
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️','💗','💕','💖'][Math.floor(Math.random()*4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDelay = (Math.random() * 6) + 's';
        heart.style.fontSize = (1.5 + Math.random()) + 'em';
        container.appendChild(heart);
    }
}
window.onload = createFloatingHearts;
setInterval(createFloatingHearts, 6000);
