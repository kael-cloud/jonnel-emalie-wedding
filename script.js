/* =============================================================
   WEDDING INVITATION — script.js
   Jonnel & Emalie · June 17, 2026
   ============================================================= */

// ============================================================
// 1. PETAL CANVAS ANIMATION
// ============================================================

const canvas  = document.getElementById('petalCanvas');
const ctx     = canvas.getContext('2d');
let petals    = [];
const PETAL_COUNT = 28;

// Resize canvas to full window
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Petal shapes
const PETAL_COLORS = [
  'rgba(212,175,55,0.55)',  // gold
  'rgba(184,199,232,0.5)',  // soft blue
  'rgba(255,220,220,0.5)',  // rose
  'rgba(255,240,200,0.6)',  // cream
  'rgba(46,46,207,0.18)',   // royal blue (faint)
];

// Create a single petal object
function createPetal() {
  return {
    x:        Math.random() * canvas.width,
    y:        Math.random() * -canvas.height,
    size:     Math.random() * 10 + 6,
    speed:    Math.random() * 1.2 + 0.5,
    drift:    (Math.random() - 0.5) * 0.6,
    rot:      Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.04,
    color:    PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    opacity:  Math.random() * 0.5 + 0.3,
    swing:    Math.random() * 2,
    swingOff: Math.random() * Math.PI * 2,
  };
}

// Initialize petals
for (let i = 0; i < PETAL_COUNT; i++) {
  const p = createPetal();
  p.y = Math.random() * canvas.height; // scatter from start
  petals.push(p);
}

// Draw a simple 5-petal flower shape
function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;

  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
    const bx    = Math.cos(angle) * p.size;
    const by    = Math.sin(angle) * p.size;
    const cx1   = Math.cos(angle + 0.5) * p.size * 0.5;
    const cy1   = Math.sin(angle + 0.5) * p.size * 0.5;
    const cx2   = Math.cos(angle - 0.5) * p.size * 0.5;
    const cy2   = Math.sin(angle - 0.5) * p.size * 0.5;
    if (i === 0) ctx.moveTo(bx, by);
    else         ctx.quadraticCurveTo(cx1, cy1, bx, by);
    ctx.quadraticCurveTo(cx2, cy2, 0, 0);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Animation loop
let petalFrame;
function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const t = Date.now() / 1000;

  petals.forEach(p => {
    p.y      += p.speed;
    p.x      += p.drift + Math.sin(t + p.swingOff) * p.swing * 0.4;
    p.rot    += p.rotSpeed;

    // Reset to top when out of screen
    if (p.y > canvas.height + 20) {
      Object.assign(p, createPetal());
      p.y = -20;
    }

    drawPetal(p);
  });

  petalFrame = requestAnimationFrame(animatePetals);
}
animatePetals();


// ============================================================
// 2. LOADING SCREEN
// ============================================================

window.addEventListener('DOMContentLoaded', () => {
  const loadScreen = document.getElementById('loadingScreen');
  const envScreen  = document.getElementById('envelopeScreen');

  // After 2.8s, fade out loading screen and show envelope
  setTimeout(() => {
    loadScreen.classList.add('fade-out');

    // Remove loading screen from DOM after transition, reveal envelope
    setTimeout(() => {
      loadScreen.style.display = 'none';
      envScreen.classList.remove('hidden');
      envScreen.style.opacity = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          envScreen.style.transition = 'opacity 0.8s ease';
          envScreen.style.opacity    = '1';
        });
      });
    }, 800);
  }, 2800);
});


// ============================================================
// 3. ENVELOPE OPEN ANIMATION
// ============================================================

let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const container  = document.getElementById('envelopeContainer');
  const envCta     = document.getElementById('envCta');
  const envScreen  = document.getElementById('envelopeScreen');
  const welcome    = document.getElementById('welcomeOverlay');
  const mainSite   = document.getElementById('mainSite');

  // Remove floating animation so it stays still while opening
  container.style.animation = 'none';

  // Add opened class → triggers wax seal fade + letter slide
  container.classList.add('opened');

  // Hide CTA text
  envCta.style.opacity    = '0';
  envCta.style.transition = 'opacity 0.4s ease';

  // After letter slides up, fade envelope screen and show welcome message
  setTimeout(() => {
    envScreen.classList.add('fade-out');

    setTimeout(() => {
      envScreen.style.display = 'none';

      // Show welcome overlay
      welcome.classList.remove('hidden');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          welcome.classList.add('visible');
        });
      });

      // After welcome message displays for 2.5s, transition to main site
      setTimeout(() => {
        welcome.classList.add('fade-out');
        setTimeout(() => {
          welcome.style.display = 'none';
          mainSite.classList.remove('hidden');
          mainSite.style.opacity = '0';
          mainSite.style.transition = 'opacity 0.8s ease';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              mainSite.style.opacity = '1';
              // Start countdown
              startCountdown();
              // Trigger scroll reveal for visible sections
              checkReveal();
            });
          });
        }, 600);
      }, 2500);
    }, 700);
  }, 1400);
}


// ============================================================
// 4. COUNTDOWN TIMER — June 17, 2026, 09:00 AM (Philippines, UTC+8)
// ============================================================

function startCountdown() {
  const weddingDate = new Date('June 17, 2026 09:00:00 GMT+0800');

  function updateTimer() {
    const now  = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      // Wedding day has arrived!
      document.getElementById('cdDays').textContent    = '00';
      document.getElementById('cdHours').textContent   = '00';
      document.getElementById('cdMinutes').textContent = '00';
      document.getElementById('cdSeconds').textContent = '00';
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent    = String(days).padStart(2, '0');
    document.getElementById('cdHours').textContent   = String(hours).padStart(2, '0');
    document.getElementById('cdMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cdSeconds').textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}


// ============================================================
// 5. SCROLL REVEAL ANIMATION
// ============================================================

function checkReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const trigger = window.innerHeight * 0.88;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add('visible');
    }
  });
}

// Listen for scroll on main site
document.addEventListener('scroll', checkReveal);


// ============================================================
// 6. NAVIGATION
// ============================================================

// Sticky nav shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('siteNav');
  if (!nav) return;
  nav.style.boxShadow = window.scrollY > 20
    ? '0 4px 30px rgba(0,0,0,0.1)'
    : '0 2px 20px rgba(0,0,0,0.06)';
});

// Mobile nav toggle
const navMenuBtn  = document.getElementById('navMenuBtn');
const mobileNav   = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileNavClose');

if (navMenuBtn) {
  navMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });
}

if (mobileClose) {
  mobileClose.addEventListener('click', closeMobileNav);
}

function closeMobileNav() {
  if (mobileNav) mobileNav.classList.add('hidden');
}

// Close mobile nav if clicked outside
document.addEventListener('click', (e) => {
  if (mobileNav && !mobileNav.classList.contains('hidden')) {
    if (!mobileNav.contains(e.target) && e.target !== navMenuBtn) {
      closeMobileNav();
    }
  }
});


// ============================================================
// 7. RSVP FORM — stores in localStorage
// ============================================================

function submitRSVP() {
  const name     = document.getElementById('rsvpName').value.trim();
  const guests   = document.getElementById('rsvpGuests').value.trim();
  const message  = document.getElementById('rsvpMessage').value.trim();
  const errorMsg = document.getElementById('rsvpError');

  // Basic validation
  if (!name) {
    errorMsg.classList.remove('hidden');
    errorMsg.textContent = 'Please fill in your name.';
    return;
  }

  errorMsg.classList.add('hidden');

  // Save to localStorage
  const existing = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
  existing.push({
    name,
    guests:    guests || '1',
    message,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem('weddingRSVPs', JSON.stringify(existing));

  // Show thank you message
  document.getElementById('rsvpForm').classList.add('hidden');
  document.getElementById('rsvpThanks').classList.remove('hidden');
}


// ============================================================
// 8. MUSIC PLAYER (YouTube embeds)
// ============================================================

// YouTube video IDs for each song
const tracks = [
  { title: 'Perfect',                    artist: 'Ed Sheeran',     yt: '2Vv-BfVoq4g' },
  { title: 'A Thousand Years',           artist: 'Christina Perri', yt: 'rtOvBOTyX00' },
  { title: "Can't Help Falling In Love", artist: 'Elvis Presley',   yt: 'vGJTaP6anOU' },
  { title: 'Beautiful In White',         artist: 'Shane Filan',     yt: 'QJgBQZbmV4M' },
  { title: 'All of Me',                  artist: 'John Legend',     yt: '450p7goxZqg'  },
];

let activeTrackIndex = -1;
let musicModalOpen   = false;
let musicMinimized   = false;

function toggleMusicModal() {
  const modal = document.getElementById('musicModal');
  if (!musicModalOpen) {
    modal.classList.remove('hidden');
    musicModalOpen  = true;
    musicMinimized  = false;
    modal.classList.remove('minimized');
  } else {
    closeMusicModal();
  }
}

function closeMusicModal() {
  const modal = document.getElementById('musicModal');
  stopCurrentTrack();
  modal.classList.add('hidden');
  musicModalOpen  = false;
  musicMinimized  = false;
  modal.classList.remove('minimized');
}

function minimizeMusicModal() {
  const modal = document.getElementById('musicModal');
  musicMinimized = !musicMinimized;
  modal.classList.toggle('minimized', musicMinimized);
}

function playTrack(index, element) {
  // Update active style
  document.querySelectorAll('.playlist-item').forEach(li => li.classList.remove('active'));
  element.classList.add('active');

  activeTrackIndex = index;
  const track = tracks[index];
  const ytFrame    = document.getElementById('ytFrame');
  const ytWrap     = document.getElementById('ytPlayerWrap');

  // Autoplay via YouTube embed URL with autoplay=1
  ytFrame.src = `https://www.youtube.com/embed/${track.yt}?autoplay=1&rel=0&modestbranding=1`;
  ytWrap.classList.add('visible');
}

function stopCurrentTrack() {
  const ytFrame = document.getElementById('ytFrame');
  const ytWrap  = document.getElementById('ytPlayerWrap');
  ytFrame.src   = '';
  ytWrap.classList.remove('visible');
  activeTrackIndex = -1;
  document.querySelectorAll('.playlist-item').forEach(li => li.classList.remove('active'));
}


// ============================================================
// 9. GALLERY — auto-load images from gallery/ folder
//    (GitHub Pages / VS Code can't list directories, so
//    you need to add <img> tags manually in the HTML.
//    This function is a helper if you want to add more via JS.)
// ============================================================

/**
 * HOW TO ADD GALLERY PHOTOS:
 * 1. Place your image files inside the gallery/ folder
 * 2. In index.html, inside <div class="gallery-grid">, add:
 *
 *    <div class="gallery-item">
 *      <img src="gallery/your-photo.jpg" alt="Caption here" loading="lazy">
 *    </div>
 *
 * Or use the helper below by listing your filenames:
 */

const galleryImages = [
  // Add your filenames here, e.g.:
  // 'gallery/photo1.jpg',
  // 'gallery/photo2.jpg',
];

function loadGallery() {
  if (galleryImages.length === 0) return;

  const grid = document.getElementById('galleryGrid');

  // Remove placeholder cards
  grid.innerHTML = '';

  galleryImages.forEach((src, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-item reveal';

    const img = document.createElement('img');
    img.src     = src;
    img.alt     = `Wedding photo ${i + 1}`;
    img.loading = 'lazy';

    div.appendChild(img);
    grid.appendChild(div);
  });

  checkReveal();
}

// Run gallery loader
loadGallery();


// ============================================================
// 10. SMOOTH SCROLL — offset for fixed nav height
// ============================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').substring(1);
    const target   = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();

    const navHeight = 64;
    const top       = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ============================================================
// 11. KEYBOARD ACCESSIBILITY
// ============================================================

// Allow envelope to be opened with Enter/Space key
document.getElementById('envelopeContainer').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openEnvelope();
  }
});
document.getElementById('envelopeContainer').setAttribute('tabindex', '0');
document.getElementById('envelopeContainer').setAttribute('role', 'button');
document.getElementById('envelopeContainer').setAttribute('aria-label', 'Open wedding invitation');


// ============================================================
// 12. TOUCH / SWIPE HINT on envelope (subtle pulse after 2s)
// ============================================================

setTimeout(() => {
  const waxSeal = document.getElementById('waxSeal');
  if (waxSeal && !envelopeOpened) {
    waxSeal.style.animation = 'heartbeat 1.2s ease-in-out 3';
  }
}, 5000);
