const leavesContainer = document.getElementById('leaves');
const leafEmojis = ['🍂', '🍁', '🌿'];

for (let i = 0; i < 20; i++){
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
    leaf.style.left = Math.random() * 100 + '%';
    leaf.style.animationDuration = (Math.random() * 10 + 10) + 's';
    leaf.style.animationDelay = Math.random() * 5 + 's';
    leavesContainer.appendChild(leaf)
}

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section)
});

document.querySelectorAll('.image-container').forEach(img => {
    observer.observe(img)
});

// Pumpkin explosion
const field = document.getElementById('pumpkinField');
const sentinel = document.getElementById('bottom-sentinel');

function explodePumpkins(count = 30) {
  console.log('Exploding pumpkins!'); // Debug log
  
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'pumpkin';
    el.textContent = '🎃';

    // Random position across the screen
    const x = Math.random() * 100; // percentage
    const y = Math.random() * 80 + 10; // 10% to 90% from top
    const rot = (Math.random() * 720 - 360).toFixed(1);

    el.style.left = `${x}%`;
    el.style.top = `${y}%`;
    el.style.setProperty('--rotation', `${rot}deg`);
    el.style.fontSize = `${2 + Math.random() * 3}rem`; // 2-5rem

    field.appendChild(el);
    
    // Remove after animation completes
    setTimeout(() => el.remove(), 3000);
  }
}

// Trigger when sentinel comes into view
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        console.log('Sentinel visible!'); // Debug log
        explodePumpkins();
      }
    });
  },
  { root: null, threshold: 0.1 }
);

if (sentinel) {
  io.observe(sentinel);
  console.log('Observer attached to sentinel'); // Debug log
} else {
  console.log('Sentinel not found!'); // Debug log
}