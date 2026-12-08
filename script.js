const screens = [...document.querySelectorAll('.screen')];

function go(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'lock') resetCode();
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => go(button.dataset.go));
});

let code = '';
const SECRET_CODE = '143'; // Change this to your own 3-digit code.
const dots = [...document.querySelectorAll('#dots i')];
const hint = document.getElementById('hint');
const toast = document.getElementById('toast');

function renderCode() {
  dots.forEach((dot, index) => dot.classList.toggle('filled', index < code.length));
}

function resetCode() {
  code = '';
  renderCode();
  hint.textContent = 'Hint: three little numbers 💗';
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1900);
}

document.getElementById('keypad').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.num !== undefined && code.length < 3) {
    code += button.dataset.num;
  }
  if (button.dataset.action === 'clear') code = '';
  if (button.dataset.action === 'delete') code = code.slice(0, -1);

  renderCode();

  if (code.length === 3) {
    if (code === SECRET_CODE) {
      hint.textContent = 'You found the way in! 💗';
      setTimeout(() => go('unlocked'), 450);
    } else {
      hint.textContent = 'Almost! Try your special numbers again.';
      showToast('Not quite! Try again, sweetheart 💗');
      setTimeout(() => {
        code = '';
        renderCode();
      }, 700);
    }
  }
});

// Floating decorative hearts and sparkles.
for (let i = 0; i < 13; i++) {
  const heart = document.createElement('span');
  heart.textContent = ['♡', '♥', '✦'][i % 3];
  heart.style.cssText = `
    position: fixed;
    left: ${(i * 37 + 9) % 100}%;
    top: ${(i * 53 + 5) % 100}%;
    font-size: ${10 + (i % 3) * 4}px;
    color: #d77f99;
    opacity: .13;
    pointer-events: none;
    animation: drift ${8 + (i % 5)}s ease-in-out ${-i}s infinite;
    z-index: 0;
  `;
  document.body.appendChild(heart);
}

const floatingStyle = document.createElement('style');
floatingStyle.textContent = `
  @keyframes drift {
    0%, 100% { transform: translateY(0) rotate(0); }
    50% { transform: translateY(-22px) rotate(18deg); }
  }
`;
document.head.appendChild(floatingStyle);
