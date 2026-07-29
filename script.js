document.getElementById('loveBtn').addEventListener('click', function() {
    const hiddenMsg = document.getElementById('hiddenMessage');
    hiddenMsg.classList.remove('hidden');
    
    this.style.display = 'none';

    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 150);
    }
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = ['❤️', '💖', '💕', '💗', '✨'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 2 + 's';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}
