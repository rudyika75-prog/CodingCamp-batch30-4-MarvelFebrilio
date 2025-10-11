const btn = document.getElementById('confessBtn');
const msg = document.getElementById('message');

btn.addEventListener('click', () => {
  msg.classList.toggle('hidden');

  if (!msg.classList.contains('hidden')) {
    btn.textContent = "Awww 💕";
    createHearts();
  } else {
    btn.textContent = "Click to Confess ❤️";
  }
});

function createHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = 2 + Math.random() * 3 + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
}

// Tambahkan animasi hati
const style = document.createElement('style');
style.textContent = `
.heart {
  position: fixed;
  bottom: 0;
  width: 15px;
  height: 15px;
  background: #ff1f61;
  transform: rotate(45deg);
  animation: rise 4s linear forwards;
}
.heart::before,
.heart::after {
  content: '';
  position: absolute;
  width: 15px;
  height: 15px;
  background: #ff1f61;
  border-radius: 50%;
}
.heart::before {
  top: -7px;
  left: 0;
}
.heart::after {
  left: 7px;
  top: 0;
}
@keyframes rise {
  to {
    transform: translateY(-100vh) rotate(45deg);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);
