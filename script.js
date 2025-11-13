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

const field = document.getElementById('pumpkinField');
const sentinel = document.getElementById('bottom-sentinel');

function explodePumpkins(count = 24) {
  const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
  const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'pumpkin';
    el.textContent = '🎃';

    const x = Math.random() * vw;
    const y = vh - 80 + Math.random() * 40;
    const rot = (Math.random() * 720 - 360).toFixed(1);

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--rotation', `${rot}deg`);
    el.style.fontSize = `${1.4 + Math.random() * 1.6}rem`;

    field.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) explodePumpkins();
    });
  },
  { root: null, threshold: 0.5 }
);

io.observe(sentinel);

window.addEventListener('scroll', () => {
  const atBottom =
    window.innerHeight + window.scrollY >=
    Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - 2;
  if (atBottom) explodePumpkins(12);
});