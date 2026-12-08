/**
 * Main Wedding Invitation Controller
 * Author: Dung Automation
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initURLParams();
  initCountdown();
  initWeddingData();
  initVenueCarousel();
  initEnvelopeOpener();
});

/* --------------------------------------------------------------------------
   0. Theme Initialization & Distinct Layout Presentation
   -------------------------------------------------------------------------- */
function initTheme() {
  const urlParams = new URLSearchParams(window.location.search);
  const themeParam = urlParams.get('theme');
  
  let currentTheme = 'royal-baroque';

  if (themeParam) {
    currentTheme = themeParam.trim();
  } else if (typeof WeddingAdmin !== 'undefined') {
    const cfg = WeddingAdmin.getConfig();
    if (cfg && cfg.theme) {
      currentTheme = cfg.theme;
    }
  }

  document.body.setAttribute('data-theme', currentTheme);
  injectThemeOrnaments(currentTheme);
}

function injectThemeOrnaments(theme) {
  const banner = document.getElementById('theme-masthead-banner');
  const frame = document.getElementById('theme-frame-ornament');

  if (!banner || !frame) return;

  // Clear previous ornaments
  banner.innerHTML = '';
  frame.innerHTML = '';

  // 1. Editorial Magazine (Vogue Style)
  if (theme === 'vogue-editorial' || theme === 'classic-bw') {
    banner.innerHTML = `
      <div class="vogue-masthead">
        <div class="vogue-meta-top">
          <span>VOL. 2026 • SPECIAL WEDDING ISSUE</span>
          <span>EST. LOVE</span>
        </div>
        <div class="vogue-title">V O G U E</div>
        <div class="vogue-subtitle">THE WEDDING CELEBRATION • COLLECTOR'S EDITION</div>
        <div class="vogue-line"></div>
      </div>
    `;
    frame.innerHTML = `
      <div class="vogue-frame-barcode">
        <i class="fa-solid fa-barcode"></i>
        <span>LOVE-STORY-2026-VIP</span>
      </div>
    `;
  }
  // 2. Traditional Song Hỷ (Hoàng Cung Á Đông)
  else if (theme === 'traditional-hy' || theme === 'lotus-traditional') {
    banner.innerHTML = `
      <div class="traditional-hy-banner">
        <div class="traditional-clouds">
          <i class="fa-solid fa-fan"></i>
          <span class="traditional-hy-emblem">囍</span>
          <i class="fa-solid fa-fan"></i>
        </div>
        <div class="traditional-title-badge">WEDDING ANNOUNCEMENT</div>
      </div>
    `;
    frame.innerHTML = `
      <div class="traditional-corner corner-tl"></div>
      <div class="traditional-corner corner-tr"></div>
      <div class="traditional-corner corner-bl"></div>
      <div class="traditional-corner corner-br"></div>
    `;
  }
  // 3. Vintage Newspaper (The Wedding Chronicle 1920s)
  else if (theme === 'vintage-newspaper') {
    banner.innerHTML = `
      <div class="newspaper-masthead">
        <div class="newspaper-top-bar">
          <span>HANOI, VIETNAM • 2026</span>
          <span class="news-title-tag">★ THE WEDDING CHRONICLE ★</span>
          <span>PRICE: PRICELESS</span>
        </div>
        <h2 class="newspaper-main-headline">THE LOVE STORY OF THE CENTURY: THEY SAID YES!</h2>
        <div class="newspaper-sub-meta">A special edition celebrating the happy couple’s wedding day</div>
        <div class="newspaper-divider-line"></div>
      </div>
    `;
    frame.innerHTML = `
      <div class="newspaper-stamp-badge">
        <i class="fa-solid fa-stamp"></i> OFFICIAL PHOTO
      </div>
    `;
  }
  // 4. Cinematic Noir (35mm Filmstrip Cinema)
  else if (theme === 'cinematic-noir' || theme === 'starry-night') {
    banner.innerHTML = `
      <div class="cinema-marquee">
        <div class="cinema-spotlight-beam"></div>
        <div class="cinema-presents">A CINEMATIC LOVE STORY PRESENTS</div>
        <div class="cinema-tagline">STARRING THE BRIDE &amp; THE GROOM • DIRECTED BY DESTINY</div>
      </div>
    `;
    frame.innerHTML = `
      <div class="filmstrip-sprockets sprockets-left"></div>
      <div class="filmstrip-sprockets sprockets-right"></div>
      <div class="cinema-badge-ticket"><i class="fa-solid fa-film"></i> 35MM CINEMA ARCHIVE</div>
    `;
  }
  // 5. Romantic Arch (Vườn Địa Đàng)
  else if (theme === 'romantic-arch' || theme === 'rose-gold') {
    banner.innerHTML = `
      <div class="romantic-arch-header">
        <div class="arch-floral-flourish">
          <i class="fa-solid fa-heart" style="color:#d88a95;"></i>
          <span>Our Love Journey</span>
          <i class="fa-solid fa-heart" style="color:#d88a95;"></i>
        </div>
      </div>
    `;
  }
  // 6. Bohemian Pampas (Đồi Cỏ Cháy)
  else if (theme === 'boho-rustic' || theme === 'terracotta') {
    banner.innerHTML = `
      <div class="boho-header-badge">
        <i class="fa-solid fa-seedling"></i>
        <span>WILD AT HEART • BOHO PAMPAS VIBE</span>
        <i class="fa-solid fa-seedling"></i>
      </div>
    `;
  }
  // 7. Santorini Breeze (Địa Trung Hải)
  else if (theme === 'santorini-breeze' || theme === 'ocean-blue') {
    banner.innerHTML = `
      <div class="santorini-header">
        <span class="santorini-dome-pill"><i class="fa-solid fa-water"></i> SANTORINI COAST • AEGEAN BREEZE</span>
      </div>
    `;
  }
  // 8. Royal Baroque (Hoàng Gia Versailles)
  else if (theme === 'royal-baroque' || theme === 'champagne-gold' || theme === 'burgundy') {
    banner.innerHTML = `
      <div class="royal-crest-header">
        <div class="royal-crest-flower" aria-hidden="true">&#10087; &#10047; &#10087;</div>
        <span class="royal-crest-tag">The Wedding Celebration</span>
      </div>
    `;
    frame.innerHTML = `
      <div class="royal-filigree-corner r-corner-tl"></div>
      <div class="royal-filigree-corner r-corner-tr"></div>
      <div class="royal-filigree-corner r-corner-bl"></div>
      <div class="royal-filigree-corner r-corner-br"></div>
    `;
  }
  // 9. Polaroid Scrapbook (Nhật Ký Kỷ Niệm)
  else if (theme === 'polaroid-scrapbook' || theme === 'lavender') {
    frame.innerHTML = `
      <div class="washi-tape washi-left"></div>
      <div class="washi-tape washi-right"></div>
      <div class="polaroid-paperclip"><i class="fa-solid fa-paperclip"></i></div>
    `;
  }
  // 10. Minimal Glass (Kính Mờ Đương Đại)
  else if (theme === 'minimal-glass' || theme === 'emerald-green') {
    banner.innerHTML = `
      <div class="glass-modern-header">
        <span class="glass-pill-badge"><i class="fa-solid fa-cube"></i> MINIMAL GLASS &amp; AURORA</span>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   1. Guest Name & URL Parameter Personalization (Rút Gọn Slug)
   -------------------------------------------------------------------------- */
function initURLParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const guestParam = urlParams.get('to') || urlParams.get('guest');
  const sideParam = urlParams.get('side');

  let guestName = 'Guest & Family';

  if (guestParam) {
    const rawTo = guestParam.trim();
    const cfg = typeof WeddingAdmin !== 'undefined' ? WeddingAdmin.getConfig() : null;

    // 1. Check if slug exists in Admin guest mapping dictionary
    if (cfg && cfg.guestMap && cfg.guestMap[rawTo]) {
      guestName = cfg.guestMap[rawTo];
    } 
    // 2. If it's a hyphenated slug (e.g., ?to=anh-nam-va-gia-dinh)
    else if (rawTo.includes('-')) {
      const words = rawTo.split('-').filter(w => w.length > 0);
      const titleCased = words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      guestName = 'You are invited: ' + titleCased;
    }
    // 3. If it's a compact slug (e.g., ?to=tenkhachhang)
    else if (/^[a-z0-9]+$/i.test(rawTo) && rawTo.length > 1) {
      guestName = 'You are invited: ' + rawTo.charAt(0).toUpperCase() + rawTo.slice(1);
    }
    // 4. Default decoded string
    else {
      guestName = decodeURIComponent(rawTo);
    }
  }

  // Update Envelope Guest Name
  const envelopeGuestEl = document.getElementById('envelope-guest-name');
  if (envelopeGuestEl) {
    envelopeGuestEl.textContent = guestName;
  }

  // Update Hero Guest Callout
  const heroGuestEl = document.getElementById('hero-guest-name');
  if (heroGuestEl) {
    heroGuestEl.textContent = guestName;
  }

  // Pre-fill RSVP Name Input
  const rsvpNameInput = document.getElementById('rsvp-name');
  if (rsvpNameInput && guestParam) {
    const cleanName = guestName.replace(/^(?:You are invited:|Dear\s|We warmly invite\s|Hello\s|Trân trọng kính mời|Kính mời|Thân mời|Mời bạn):?\s*/i, '');
    rsvpNameInput.value = cleanName;
  }

  // Pre-select Side in RSVP if specified
  if (sideParam) {
    const radioGroom = document.getElementById('side-groom');
    const radioBride = document.getElementById('side-bride');
    if (sideParam.toLowerCase() === 'bride' && radioBride) {
      radioBride.checked = true;
    } else if (sideParam.toLowerCase() === 'groom' && radioGroom) {
      radioGroom.checked = true;
    }
  }
}

/* --------------------------------------------------------------------------
   2. Envelope Opening Experience
   -------------------------------------------------------------------------- */
function initEnvelopeOpener() {
  const openBtn = document.getElementById('btn-open-envelope');
  const envelopeOverlay = document.getElementById('envelope-modal');

  if (!openBtn || !envelopeOverlay) return;

  openBtn.addEventListener('click', () => {
    if (window.triggerHeartBurst) {
      window.triggerHeartBurst(window.innerWidth / 2, window.innerHeight * 0.45, 40);
    }

    if (window.WeddingAudio && typeof window.WeddingAudio.play === 'function') {
      window.WeddingAudio.play();
    }

    envelopeOverlay.classList.add('opened');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   3. Real-time Countdown Timer
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('count-days');
  const hoursEl = document.getElementById('count-hours');
  const minutesEl = document.getElementById('count-minutes');
  const secondsEl = document.getElementById('count-seconds');

  if (!daysEl) return;

  const cfg = typeof WeddingAdmin !== 'undefined' ? WeddingAdmin.getConfig() : null;
  const targetDateStr = cfg && cfg.weddingDate;
  const targetDate = targetDateStr
    ? WeddingAdmin.getReceptionDate(targetDateStr).getTime()
    : Date.parse('2026-12-26T18:00:00+06:00');

  function update() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   4. Sync Wedding Details
   -------------------------------------------------------------------------- */
function initVenueCarousel() {
  const carousel = document.getElementById('venue-carousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.venue-slide'));
  const controls = carousel.querySelector('.venue-carousel-controls');
  const toggle = document.getElementById('venue-carousel-toggle');
  let current = 0;
  let timer;

  function move(step) {
    slides[current].hidden = true;
    current = (current + step + slides.length) % slides.length;
    slides[current].hidden = false;
  }

  function setPlaying(playing) {
    clearInterval(timer);
    timer = playing ? setInterval(() => move(1), 4500) : undefined;
    toggle.textContent = playing ? 'Pause' : 'Play';
  }

  controls.querySelectorAll('[data-venue-step]').forEach(button => {
    button.addEventListener('click', () => {
      setPlaying(false);
      move(Number(button.dataset.venueStep));
    });
  });
  toggle.addEventListener('click', () => setPlaying(timer === undefined));
  controls.hidden = false;
  setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function initWeddingData() {
  if (typeof WeddingAdmin === 'undefined') return;
  const cfg = WeddingAdmin.getConfig();

  // Populate Couple Names
  const coupleNamesEl = document.getElementById('hero-couple-names');
  if (coupleNamesEl) {
    coupleNamesEl.textContent = `${cfg.groom.name} & ${cfg.bride.name}`;
  }

  const envelopeCoupleEl = document.getElementById('envelope-couple-names');
  if (envelopeCoupleEl) {
    envelopeCoupleEl.textContent = `${cfg.groom.name} & ${cfg.bride.name}`;
  }

  const receptionDate = WeddingAdmin.getReceptionDate(cfg.weddingDate);
  const dateParts = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka'
  }).formatToParts(receptionDate);
  const { weekday, day, month, year } = Object.fromEntries(
    dateParts.map(({ type, value }) => [type, value])
  );
  const coverDate = document.getElementById('wedding-cover-date');
  if (coverDate) {
    const monthNumber = new Intl.DateTimeFormat('en-GB', {
      month: '2-digit',
      timeZone: 'Asia/Dhaka'
    }).format(receptionDate);
    coverDate.dateTime = `${year}-${monthNumber}-${day.padStart(2, '0')}`;
    setText('cover-calendar-month', `${month} ${year}`);
    setText('cover-calendar-day', day);
    setText('cover-calendar-weekday', weekday);
  }

  // Populate Groom Info
  setText('groom-fullname', cfg.groom.fullName);
  setFamilyIntro('groom-parents', 'Youngest son', cfg.groom, 'Groom');

  // Populate Bride Info
  setText('bride-fullname', cfg.bride.fullName);
  setFamilyIntro('bride-parents', 'Youngest daughter', cfg.bride, 'Bride');

  const reception = cfg.ceremonyGroom;
  const heading = document.querySelector('.events-section .section-title');
  if (heading) heading.textContent = reception.title || 'Wedding Reception';
  setText('ceremony-groom-time', WeddingAdmin.formatReceptionDate(cfg.weddingDate));
  setText('ceremony-groom-venue', reception.venue || 'Venue to be announced');
  setText('ceremony-groom-address', reception.address);

  const location = [reception.venue, reception.address].filter(Boolean).join(', ');
  const map = document.getElementById('reception-map');
  if (map) {
    map.parentElement.hidden = !location;
    if (location) {
      const params = new URLSearchParams({ q: location, output: 'embed' });
      const embedUrl = 'https://maps.google.com/maps?' + params;
      if (map.src !== embedUrl) map.src = embedUrl;
    } else {
      map.removeAttribute('src');
    }
  }

  const directions = document.getElementById('ceremony-groom-map-link');
  if (directions) {
    const destination = new URLSearchParams({ api: '1', destination: location });
    const url = reception.mapUrl || (location && 'https://www.google.com/maps/dir/?' + destination);
    directions.hidden = !url;
    if (url) directions.href = url;
  }

  const calendar = document.getElementById('reception-calendar-link');
  if (calendar) {
    const start = WeddingAdmin.getReceptionDate(cfg.weddingDate).toISOString().replace(/[-:]|\.\d{3}/g, '');
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: reception.title || 'Wedding Reception',
      dates: start + '/' + start
    });
    if (location) params.set('location', location);
    calendar.href = 'https://calendar.google.com/calendar/render?' + params;
  }
}

function setFamilyIntro(id, relationship, person, role) {
  const parents = [person.father, person.mother].filter(
    name => name && name !== `${role}’s Father` && name !== `${role}’s Mother`
  );
  setText(id, `${relationship} of ${parents.join(' & ') || 'the family'}`);
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el && text) el.textContent = text;
}
