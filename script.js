// Floating Hearts & Sparkles Generator
const floatingBg = document.getElementById('floatingBg');
const icons = ['💖', '✨', '🌸', '💕', '🎀', '⭐'];

for (let i = 0; i < 18; i++) {
  const el = document.createElement('span');
  el.className = 'floater';
  el.textContent = icons[i % icons.length];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (14 + Math.random() * 14) + 'px';
  el.style.animationDuration = (6 + Math.random() * 7) + 's';
  el.style.animationDelay = (Math.random() * 5) + 's';
  floatingBg.appendChild(el);
}

// Helper to switch screens
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Step 1 -> Step 2 (Calendar Reveal)
const startBtn = document.getElementById('startBtn');
const calProgress = document.getElementById('calProgress');

startBtn.addEventListener('click', () => {
  showScreen('screen2');
  setTimeout(() => {
    calProgress.style.width = '100%';
  }, 100);

  // Auto-advance after 4 seconds to Story Animation
  setTimeout(() => {
    startStory();
  }, 4000);
});

// Step 3: Auto-playing Story Scenes
function startStory() {
  showScreen('screen3');
  let currentScene = 0;
  const totalScenes = 3;

  const interval = setInterval(() => {
    currentScene++;
    if (currentScene < totalScenes) {
      document.querySelectorAll('.scene').forEach(sc => sc.classList.remove('active'));
      document.getElementById('scene' + currentScene).classList.add('active');
      document.getElementById('dot' + currentScene).classList.add('active');
    } else {
      clearInterval(interval);
      // Move to Gift Giving Screen
      showScreen('screen4');
    }
  }, 4200); // Har scene 4.2 seconds tak chalega
}

// Step 4: Tap Gift Box -> Teddy Bear
const giftBox = document.getElementById('giftBox');
giftBox.addEventListener('click', () => {
  launchConfetti();
  showScreen('screen5');
});

// Step 5: Open Letter Modal
const openLetterBtn = document.getElementById('openLetterBtn');
const letterModal = document.getElementById('letterModal');
const finishBtn = document.getElementById('finishBtn');

openLetterBtn.addEventListener('click', () => {
  letterModal.classList.add('active');
  launchConfetti();
});

// Step 6: Cute Funny Ending
finishBtn.addEventListener('click', () => {
  letterModal.classList.remove('active');
  showScreen('screen6');
});

// Simple Emoji Confetti Burst
function launchConfetti() {
  const confettiIcons = ['🎉', '💖', '🎂', '✨', '🧸', '🎈'];
  for (let i = 0; i < 25; i++) {
    const c = document.createElement('span');
    c.textContent = confettiIcons[i % confettiIcons.length];
    c.style.position = 'fixed';
    c.style.left = (15 + Math.random() * 70) + 'vw';
    c.style.top = '45vh';
    c.style.fontSize = '22px';
    c.style.pointerEvents = 'none';
    c.style.zIndex = '20';
    c.style.transition = 'all 1.2s ease-out';
    document.body.appendChild(c);

    setTimeout(() => {
      c.style.transform = `translate(${(Math.random() - 0.5) * 240}px, ${-120 - Math.random() * 180}px) rotate(360deg)`;
      c.style.opacity = '0';
    }, 30);

    setTimeout(() => c.remove(), 1300);
  }
}
