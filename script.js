/* ============================================================
   DATA KARTU — 9 kartu
   Kartu 1  : birthdayScene (aksen emas via .card-first)
   Kartu 9  : lastCard      (aksen emas via .card-last)
   ============================================================ */
const CARDS = [
  {
    img: 'foto1.jpg', label: 'Happy Birthday', rot: -1.5,
    birthdayScene: true,
    body: '<p class="opening">Happy birthday<br>Nida Nurul Hidayah</p>'
  },
  { img: 'foto2.jpg', label: ' Untuk Nida', rot: 1.2,
    body: '<p>Aku ndak tau harus mulai dari mana, tapi aku seneng banget karena di hari ini, orang yang paling spesial di hidup aku lahir ke dunia ini. Semoga semua cita-cita kamu dan semua keinginan kamu segera terwujud yaa.</p>' },
  { img: 'foto3.jpg', label: ' Untuk Nida', rot: -1,
    body: '<p>Aku mau bilang makasih banget ke kamu, karena kamu udah mau nerima baik buruknya aku, dan makasih juga karena kamu udah mau nerima aku apa adanya. Aku beneran bersyukur banget karena aku udah ketemu sama orang sebaik kamu.</p>' },
  { img: 'foto4.jpg', label: ' Untuk Nida', rot: 1.5,
    body: '<p>Oh iya, aku juga mau minta maaf yaa, untuk semua kelakuan aku yang sering banget nyakitin kamu, dan sering ngecewain kamu.</p>' },
  { img: 'foto5.jpg', label: ' Untuk Nida', rot: -1.2,
    body: '<p>Maaf juga ya kalau selama ini aku selalu bikin masalah di hidup kamu. Maaf kalau aku masih banyak kurangnya.</p>' },
  { img: 'foto6.jpg', label: ' Untuk Nida', rot: 1,
    body: '<p>Makasih yaa, Nidaaa, udah mau mertahanin aku selama ini. Maaf aku udah ndak bisa jagain kamu lagi, tapi aku mau kamu inget sama janji aku.</p>' },
  // { img: 'foto7.jpg', label: ' Untuk Nida', rot: -1.4,
  //   body: '<p>Maaf aku udah ndak bisa jagain kamu lagi, tapi aku mau kamu inget sama janji aku.</p>' },
  { img: 'foto8.jpg', label: ' Untuk Nida', rot: 1.3,
    body: '<p>Aku udah janji kalau aku bakal nunggu kamu selamanya.</p>' },
  { img: 'foto9.jpg', label: ' Untuk Nida', rot: -1.1,
    lastCard: true,
    body: '<p class="closing">"I will be waiting for you here, forever"<br><br>From Wingki</p>' }
];

/* ============================================================
   DOM REFS
   ============================================================ */
const envelopeWrap = document.getElementById('envelopeWrap');
const envelope     = document.getElementById('envelope');
const cardStage    = document.getElementById('cardStage');
const cardStack    = document.getElementById('cardStack');
const hitLeft      = document.getElementById('hitLeft');
const hitRight     = document.getElementById('hitRight');
const cardMeta     = document.getElementById('cardMeta');
const counter      = document.getElementById('counter');
const dotsWrap     = document.getElementById('dots');
const musicBtn     = document.getElementById('musicBtn');
const bgMusic      = document.getElementById('bgMusic');
const heartsBg     = document.getElementById('heartsBg');

/* ============================================================
   STATE
   ============================================================ */
let currentIndex = 0;
let isAnimating  = false;
let opened       = false;
const totalCards = CARDS.length;

/* ============================================================
   KUE & LILIN — POJOK KIRI BAWAH FOTO
   ============================================================ */
function cakeCornerHTML() {
  const sprinkles = [
    { top: 9, left: 30, color: '#ff5c8a' },
    { top: 13, left: 55, color: '#7ec8e3' },
    { top: 7,  left: 20, color: '#b28dff' },
    { top: 11, left: 45, color: '#ffd166' },
    { top: 9,  left: 70, color: '#ff5c8a' },
    { top: 7,  left: 15, color: '#7ec8e3' },
    { top: 12, left: 40, color: '#ffd166' },
    { top: 9,  left: 62, color: '#b28dff' }
  ];
  let sprinkleHTML = '';
  sprinkles.forEach(s => {
    sprinkleHTML += `<span class="sprinkle" style="top:${s.top}px;left:${s.left}%;background:${s.color};transform:rotate(${Math.random()*180}deg);"></span>`;
  });

  return `
    <div class="cake-corner">
      <div class="cake-scene">
        <div class="flame-glow"></div>
        <div class="candle-stack">
          <div class="bday-candle">
            <div class="bday-flame"></div>
            <div class="bday-smoke"></div>
          </div>
          <div class="bday-candle">
            <div class="bday-flame"></div>
            <div class="bday-smoke"></div>
          </div>
          <div class="bday-candle">
            <div class="bday-flame"></div>
            <div class="bday-smoke"></div>
          </div>
        </div>
        <div class="cake">
          <div class="cake-cherry"></div>
          <div class="cake-tier top">${sprinkleHTML}</div>
          <div class="cake-tier mid"></div>
          <div class="cake-tier bottom"></div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   FOTO KARTU PERTAMA — DEKORASI + PITA KANAN BAWAH FOTO
   ============================================================ */
function firstPhotoHTML(card) {
  const sparkles = `
    <span class="sparkle-deco s1"></span>
    <span class="sparkle-deco s2"></span>
    <span class="sparkle-deco s3"></span>
    <span class="sparkle-deco s4"></span>
  `;

  const confColors = ['#ff5c8a', '#ffd166', '#7ec8e3', '#b28dff', '#ff9db8', '#fff'];
  let confetti = '';
  for (let i = 0; i < 12; i++) {
    const left = Math.random() * 100;
    const delay = (Math.random() * 4).toFixed(2);
    const dur = (Math.random() * 2.5 + 2.5).toFixed(2);
    const col = confColors[Math.floor(Math.random() * confColors.length)];
    const rot = Math.floor(Math.random() * 360);
    confetti += `<span class="confetti-piece" style="left:${left}%;background:${col};animation-delay:${delay}s;animation-duration:${dur}s;transform:rotate(${rot}deg);"></span>`;
  }

  return `
    <div class="card-photo first-photo">
      <div class="first-photo-inner">
        <img src="${card.img}" alt="Happy Birthday">

        <!-- Balon -->
        <div class="balloon b1"></div>
        <div class="balloon b2"></div>
        <div class="balloon b3"></div>
        <div class="balloon b4"></div>
        <div class="balloon b5"></div>

        <!-- Topi ulang tahun -->
        <div class="party-hat">
          <div class="hat-cone"></div>
          <div class="hat-pom"></div>
        </div>

        <!-- Streamer / pita gulung -->
        <div class="streamer st1"></div>
        <div class="streamer st2"></div>

        <!-- Sparkle & confetti -->
        ${sparkles}
        ${confetti}

        <!-- Kue & lilin di pojok kiri bawah FOTO -->
        ${cakeCornerHTML()}

        <!-- Pita kanan di pojok kanan BAWAH FOTO -->
        <div class="card-ribbon photo-bottom-right">
          <div class="ribbon-bow"></div>
          <div class="ribbon-knot"></div>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================
   PITA KIRI DI POJOK KARTU (child langsung .card)
   ============================================================ */
function cardRibbonsHTML() {
  return `
    <div class="card-ribbon top-left">
      <div class="ribbon-bow"></div>
      <div class="ribbon-knot"></div>
    </div>
  `;
}

/* ============================================================
   CARD HTML
   ============================================================ */
function cardHTML(card, index) {
  if (card.birthdayScene) {
    // Kartu pertama: pita pojok kartu + foto dekoratif + teks opening
    return `
      ${cardRibbonsHTML()}
      ${firstPhotoHTML(card)}
      <div class="card-text">
        ${card.body}
        <span class="card-flourish">✦ ❤ ✦</span>
      </div>
    `;
  }

  // Kartu terakhir: sertakan pita pojok kiri (aksen emas via CSS .card-last)
  const ribbon = card.lastCard ? cardRibbonsHTML() : '';

  return `
    ${ribbon}
    <div class="card-photo">
      <div class="photo-ratio">
        <img src="${card.img}" alt="Kenangan ${index + 1}" loading="lazy">
      </div>
    </div>
    <div class="card-text">
      <span class="card-label">${card.label}</span>
      ${card.body}
      <span class="card-flourish">✦ ❤ ✦</span>
    </div>
  `;
}

function buildAllCards() {
  cardStack.innerHTML = '';
  CARDS.forEach((card, i) => {
    const el = document.createElement('div');
    el.className = 'card hidden-below'
      + (card.birthdayScene ? ' card-first' : '')
      + (card.lastCard ? ' card-last' : '');
    el.dataset.index = i;
    el.style.setProperty('--rot', card.rot + 'deg');
    el.innerHTML = cardHTML(card, i);
    cardStack.appendChild(el);
  });
}

/* ============================================================
   LAYOUT STACK
   ============================================================ */
function layoutStack() {
  const cards = Array.from(cardStack.children);
  cards.forEach((card, i) => {
    card.classList.remove('is-top', 'stacked-1', 'stacked-2', 'stacked-3', 'hidden-below', 'fly-right', 'fly-in-left');
    card.style.transition = '';
    card.style.animation = '';

    const diff = i - currentIndex;

    if (diff === 0) {
      card.classList.add('is-top');
      card.style.transform = `rotate(${CARDS[i].rot}deg)`;
      card.style.zIndex = 10;
      card.style.opacity = '1';
    } else if (diff === 1) {
      card.classList.add('stacked-1');
      card.style.transform = `translateY(12px) scale(0.97) rotate(${CARDS[i].rot}deg)`;
      card.style.zIndex = 9;
      card.style.opacity = '0.9';
    } else if (diff === 2) {
      card.classList.add('stacked-2');
      card.style.transform = `translateY(24px) scale(0.94) rotate(${CARDS[i].rot}deg)`;
      card.style.zIndex = 8;
      card.style.opacity = '0.75';
    } else if (diff === 3) {
      card.classList.add('stacked-3');
      card.style.transform = `translateY(36px) scale(0.91) rotate(${CARDS[i].rot}deg)`;
      card.style.zIndex = 7;
      card.style.opacity = '0.6';
    } else if (diff > 3) {
      card.classList.add('hidden-below');
      card.style.transform = `translateY(46px) scale(0.88) rotate(${CARDS[i].rot}deg)`;
      card.style.zIndex = 1;
      card.style.opacity = '0';
    } else {
      card.classList.add('hidden-below');
      card.style.transform = `translateY(-40px) scale(1.06) rotate(0deg)`;
      card.style.zIndex = 0;
      card.style.opacity = '0';
    }
  });
  updateMeta();
}

/* ============================================================
   META
   ============================================================ */
function buildDots() {
  dotsWrap.innerHTML = '';
  CARDS.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', e => { e.stopPropagation(); goTo(i); });
    dotsWrap.appendChild(d);
  });
}
function updateMeta() {
  counter.textContent = `${currentIndex + 1} / ${totalCards}`;
  Array.from(dotsWrap.children).forEach((d, i) =>
    d.classList.toggle('active', i === currentIndex)
  );
}

/* ============================================================
   NEXT
   ============================================================ */
function goNext() {
  if (isAnimating || currentIndex >= totalCards - 1) return;
  isAnimating = true;
  const cards = Array.from(cardStack.children);
  const topCard = cards[currentIndex];

  topCard.classList.remove('is-top');
  topCard.classList.add('fly-right');
  topCard.style.zIndex = 30;

  currentIndex++;

  setTimeout(() => {
    topCard.classList.remove('fly-right');
    layoutStack();
    isAnimating = false;
  }, 720);
}

/* ============================================================
   PREV
   ============================================================ */
function goPrev() {
  if (isAnimating || currentIndex <= 0) return;
  isAnimating = true;
  const cards = Array.from(cardStack.children);
  const targetIndex = currentIndex - 1;
  const prevCard = cards[targetIndex];

  prevCard.classList.remove('hidden-below', 'stacked-1', 'stacked-2', 'stacked-3');
  prevCard.style.zIndex = 30;
  prevCard.style.transition = 'none';
  prevCard.style.transform = 'translate(-170%, 70px) rotate(-28deg)';
  prevCard.style.opacity = '0';

  void prevCard.offsetWidth;

  prevCard.classList.add('fly-in-left');
  prevCard.style.transition = '';
  prevCard.style.transform = '';
  prevCard.style.opacity = '';

  currentIndex = targetIndex;

  setTimeout(() => {
    prevCard.classList.remove('fly-in-left');
    layoutStack();
    isAnimating = false;
  }, 780);
}

/* ============================================================
   GO TO
   ============================================================ */
function goTo(target) {
  if (isAnimating || target === currentIndex) return;
  if (target < 0 || target >= totalCards) return;

  if (target === currentIndex + 1) goNext();
  else if (target === currentIndex - 1) goPrev();
  else { currentIndex = target; layoutStack(); }
}

/* ============================================================
   OPEN ENVELOPE
   ============================================================ */
function openEnvelope() {
  if (opened) return;
  opened = true;
  envelope.classList.add('open');
  tryPlayMusic();

  setTimeout(() => {
    envelopeWrap.classList.add('hidden');
    cardStage.classList.add('visible');
    cardMeta.classList.add('visible');
    Array.from(cardStack.children).forEach(c => c.style.transition = '');
    layoutStack();
    setTimeout(() => cardMeta.classList.add('visible'), 600);
  }, 900);
}

/* ============================================================
   MUSIC
   ============================================================ */
let musicStarted = false;
function tryPlayMusic() {
  if (musicStarted) return;
  musicStarted = true;
  bgMusic.volume = 0.55;
  bgMusic.play().then(() => {
    musicBtn.classList.add('playing');
    musicBtn.textContent = '♫';
  }).catch(() => {
    console.warn('Letakkan lagu.mp3 di folder yang sama dengan index.html, atau ganti src dengan URL lagu.');
    musicBtn.textContent = '♪';
    musicStarted = false;
  });
}
musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => {
      musicBtn.classList.add('playing');
      musicBtn.textContent = '♫';
    }).catch(() => {
      alert('File lagu.mp3 tidak ditemukan. Letakkan file lagu di folder yang sama dengan index.html.');
    });
  } else {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
    musicBtn.textContent = '♪';
  }
});

/* ============================================================
   HIT ZONES
   ============================================================ */
hitLeft.addEventListener('click', e => {
  e.stopPropagation();
  e.preventDefault();
  goPrev();
});
hitRight.addEventListener('click', e => {
  e.stopPropagation();
  e.preventDefault();
  goNext();
});

envelope.addEventListener('click', e => {
  e.stopPropagation();
  openEnvelope();
});

/* ============================================================
   KEYBOARD & SWIPE
   ============================================================ */
document.addEventListener('keydown', e => {
  if (!opened) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
    return;
  }
  if (e.key === 'ArrowRight') goNext();
  if (e.key === 'ArrowLeft')  goPrev();
});

let touchStartX = 0, touchStartY = 0, touchTime = 0;
document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchTime = Date.now();
}, { passive: true });
document.addEventListener('touchend', e => {
  if (!opened) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  const dt = Date.now() - touchTime;
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
  if (dt > 600) return;
  if (dx < 0) goNext();
  else goPrev();
}, { passive: true });

/* ============================================================
   FLOATING HEARTS BACKGROUND
   ============================================================ */
const heartSymbols = ['♥', '·', '•', '◦', '♡'];
function spawnHeart() {
  const h = document.createElement('div');
  h.className = 'heart-float';
  h.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (Math.random() * 16 + 12) + 'px';
  const dur = Math.random() * 6 + 8;
  h.style.animationDuration = dur + 's';
  h.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
  heartsBg.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000 + 500);
}
setInterval(spawnHeart, 650);
for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 300);

/* ============================================================
   INIT
   ============================================================ */
buildAllCards();
buildDots();
layoutStack();