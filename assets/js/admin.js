/**
 * Wedding Admin Panel & Batch Link Generator
 * Author: Dung Automation
 */

const WeddingAdmin = (function () {
  const CONFIG_KEY = 'thiepcuoi_wedding_config';

  // 10 Distinct Wedding Theme & Layout Presentation Archetypes
  const THEMES_CATALOG = [
    {
      id: 'vogue-editorial',
      alias: ['classic-bw'],
      name: 'Editorial Magazine',
      badge: 'High Fashion',
      desc: 'Fashion magazine cover with oversized serif type and an asymmetrical layout',
      icon: 'fa-solid fa-newspaper',
      colors: ['#111111', '#c5a059', '#faf9f6']
    },
    {
      id: 'traditional-hy',
      alias: ['lotus-traditional'],
      name: 'Imperial Double Happiness',
      badge: 'Traditional',
      desc: 'Gold Double Happiness emblem and lotus brocade on crimson',
      icon: 'fa-solid fa-scroll',
      colors: ['#b81d24', '#f1c40f', '#fff5f5']
    },
    {
      id: 'romantic-arch',
      alias: ['rose-gold'],
      name: 'Romantic Floral Arch',
      badge: 'Romantic',
      desc: 'Roman arch, pastel roses, and handwritten type',
      icon: 'fa-solid fa-archway',
      colors: ['#d88a95', '#ff9ebb', '#fdf5f7']
    },
    {
      id: 'vintage-newspaper',
      alias: [],
      name: 'The Wedding Times',
      badge: 'Vintage 1920s',
      desc: 'Vintage three-column newspaper with typewriter text and postage stamps',
      icon: 'fa-solid fa-stamp',
      colors: ['#2c241d', '#8b5a2b', '#f5ede0']
    },
    {
      id: 'cinematic-noir',
      alias: ['starry-night'],
      name: 'Cinema Spotlight',
      badge: '35mm Cinema',
      desc: 'Hollywood filmstrip with a dark backdrop and gold VIP tickets',
      icon: 'fa-solid fa-film',
      colors: ['#0b0d13', '#ffd700', '#1c2230']
    },
    {
      id: 'santorini-breeze',
      alias: ['ocean-blue'],
      name: 'Santorini Azure Coast',
      badge: 'Coastal',
      desc: 'Cobalt domes, whitewashed Greek walls, and bougainvillea',
      icon: 'fa-solid fa-water',
      colors: ['#0f3b5f', '#0077b6', '#f2f8fc']
    },
    {
      id: 'boho-rustic',
      alias: ['terracotta'],
      name: 'Boho Pampas Grass',
      badge: 'Bohemian',
      desc: 'Terracotta hues, dried pampas grass, and softly rounded edges',
      icon: 'fa-solid fa-feather',
      colors: ['#a04000', '#d97d4a', '#faf3ed']
    },
    {
      id: 'royal-baroque',
      alias: ['champagne-gold', 'burgundy'],
      name: 'Versailles Baroque',
      badge: 'Royal',
      desc: 'Gold Rococo details, a mirror frame, silk ribbons, and a wax seal',
      icon: 'fa-solid fa-crown',
      colors: ['#d4af37', '#85142b', '#faf7f2']
    },
    {
      id: 'polaroid-scrapbook',
      alias: ['lavender'],
      name: 'Polaroid Keepsake',
      badge: 'Playful',
      desc: 'Tilted Polaroids, washi tape, and handwritten notes',
      icon: 'fa-solid fa-paperclip',
      colors: ['#4a3f55', '#bb8fce', '#faf6fc']
    },
    {
      id: 'minimal-glass',
      alias: ['emerald-green'],
      name: 'Modern Frosted Glass',
      badge: 'Contemporary',
      desc: 'Frosted glass, aurora lighting, and Swiss minimalism',
      icon: 'fa-solid fa-cubes',
      colors: ['#1f4e38', '#528c68', '#f4faf6']
    }
  ];

  // 20 Romantic Pre-Loaded Wedding Album Photos with Captions
  const DEFAULT_ALBUM_PHOTOS = [
    { src: 'assets/images/gallery-1.jpg', title: 'Our Life Together Begins', caption: 'The happiest day of our lives began with your smile.' },
    { src: 'assets/images/gallery-2.jpg', title: 'A Loving Glance', caption: 'One look was all it took to know how much we meant to each other.' },
    { src: 'assets/images/gallery-3.jpg', title: 'Under the Floral Arch', caption: 'Beneath an arch of white flowers, our hearts beat as one.' },
    { src: 'assets/images/gallery-4.jpg', title: 'Radiant Smiles', caption: 'Every smile and every glance held a little sweetness.' },
    { src: 'assets/images/gallery-5.jpg', title: 'Walking Together', caption: 'Hand in hand, we can weather whatever life brings.' },
    { src: 'assets/images/gallery-6.jpg', title: 'Dancing Under the Lights', caption: 'We danced together beneath a thousand twinkling lights.' },
    { src: 'assets/images/gallery-7.jpg', title: 'Vows for a Lifetime', caption: 'I promise to love and cherish you all my life.' },
    { src: 'assets/images/gallery-8.jpg', title: 'A Wedding Toast', caption: 'Our families and friends raised a glass to our happiness.' },
    { src: 'assets/images/gallery-9.jpg', title: 'The Wedding Car', caption: 'The ride that took us to our new home together.' },
    { src: 'assets/images/gallery-10.jpg', title: 'A Candlelit Reception', caption: 'A warm welcome awaited our guests at the reception.' },
    { src: 'assets/images/gallery-11.jpg', title: 'The Bride’s Moment', caption: 'The bride in her white wedding gown.' },
    { src: 'assets/images/gallery-12.jpg', title: 'The Groom’s Moment', caption: 'The groom, ready for the life ahead.' },
    { src: 'assets/images/gallery-13.jpg', title: 'Cutting the Wedding Cake', caption: 'A sweet moment to share with our loved ones.' },
    { src: 'assets/images/gallery-14.jpg', title: 'Golden Sunset', caption: 'The setting sun cast a rosy glow over our promises.' },
    { src: 'assets/images/gallery-15.jpg', title: 'Full of Laughter', caption: 'Some of our happiest moments are spent laughing together.' },
    { src: 'assets/images/gallery-16.jpg', title: 'Fireworks in the Sky', caption: 'Sparks lit up the sky on our wedding night.' },
    { src: 'assets/images/gallery-17.jpg', title: 'The Wedding Ring', caption: 'A small keepsake that carries a lifelong promise.' },
    { src: 'assets/images/gallery-18.jpg', title: 'A Gentle Touch', caption: 'As warm as the morning light in the chapel.' },
    { src: 'assets/images/gallery-19.jpg', title: 'Peace Together', caption: 'Of all the people in the world, we feel lucky to have found each other.' },
    { src: 'assets/images/gallery-20.jpg', title: 'A Love That Lasts', caption: 'The beginning of a new chapter filled with love and hope.' }
  ];

  // Default Wedding Details Configuration
  const DEFAULT_CONFIG = {
    theme: 'royal-baroque',
    images: {
      hero: 'assets/images/wedding-hero.jpg',
      groom: 'assets/images/groom.jpg',
      bride: 'assets/images/bride.jpg',
      rings: 'assets/images/wedding-rings.jpg',
      walk: 'assets/images/wedding-walk.jpg'
    },
    albumPhotos: DEFAULT_ALBUM_PHOTOS.slice(),
    guestMap: {},
    groom: {
      name: 'MD Zihadul Islam',
      fullName: 'MD Zihadul Islam',
      father: 'Groom’s Father',
      mother: 'Groom’s Mother',
      phone: '0988 123 456',
      facebook: 'https://facebook.com',
      bankName: 'MB Bank',
      bankNumber: '0988123456',
      bankAccountName: 'TEN CHU RE'
    },
    bride: {
      name: 'Sadia Afrin Omee',
      fullName: 'Sadia Afrin Omee',
      father: 'Bride’s Father',
      mother: 'Bride’s Mother',
      phone: '0977 654 321',
      facebook: 'https://facebook.com',
      bankName: 'Techcombank',
      bankNumber: '1903678910',
      bankAccountName: 'TEN CO DAU'
    },
    weddingDate: '2026-12-26T19:30',
    ceremonyGroom: {
      title: 'Wedding Reception',
      venue: 'Zaara Convention Hall',
      address: '3rd floor, House # 07, Haque Plaza, Rd 14, Dhaka 1212',
      mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Zaara+Convention+Hall%2C+3rd+floor%2C+House+%23+07%2C+Haque+Plaza%2C+Rd+14%2C+Dhaka+1212'
    }
  };

  function mergePersonConfig(key, saved, placeholder) {
    const defaults = DEFAULT_CONFIG[key];
    if (!saved) return defaults;
    return {
      ...defaults,
      ...saved,
      name: !saved.name || saved.name === placeholder ? defaults.name : saved.name,
      fullName: !saved.fullName || saved.fullName === `${placeholder}’s Full Name`
        ? defaults.fullName : saved.fullName
    };
  }

  function getConfig() {
    try {
      const data = localStorage.getItem(CONFIG_KEY);
      if (!data) return DEFAULT_CONFIG;
      const parsed = JSON.parse(data);
      const reception = parsed.ceremonyGroom;
      const useDefaultVenue = !reception ||
        (!reception.venue && !reception.address && !reception.mapUrl) ||
        reception.mapUrl === 'https://maps.google.com/?q=Trong+Dong+Palace+Hoang+Quoc+Viet';
      return Object.assign({}, DEFAULT_CONFIG, parsed, {
        weddingDate: parsed.weddingDate && parsed.weddingDate !== '2026-11-20T11:00:00' &&
          parsed.weddingDate !== '2026-12-26T18:00'
          ? parsed.weddingDate : DEFAULT_CONFIG.weddingDate,
        ceremonyGroom: useDefaultVenue
          ? { ...DEFAULT_CONFIG.ceremonyGroom, title: reception?.title || DEFAULT_CONFIG.ceremonyGroom.title }
          : reception,
        groom: mergePersonConfig('groom', parsed.groom, 'Groom'),
        bride: mergePersonConfig('bride', parsed.bride, 'Bride'),
        images: Object.assign({}, DEFAULT_CONFIG.images, parsed.images || {}),
        albumPhotos: (Array.isArray(parsed.albumPhotos) && parsed.albumPhotos.length > 0) ? parsed.albumPhotos : DEFAULT_ALBUM_PHOTOS.slice(),
        guestMap: Object.assign({}, DEFAULT_CONFIG.guestMap, parsed.guestMap || {})
      });
    } catch (e) {
      return DEFAULT_CONFIG;
    }
  }

  function getReceptionDate(value) {
    const date = new Date(/[zZ]|[+-]\d{2}:?\d{2}$/.test(value) ? value : value + '+06:00');
    return Number.isNaN(date.getTime()) ? new Date(DEFAULT_CONFIG.weddingDate + '+06:00') : date;
  }

  function formatReceptionDate(value) {
    const date = getReceptionDate(value);
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Dhaka'
    }).format(date) + ' (Bangladesh time)';
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    } catch (e) {
      console.error('Cannot save config to localStorage', e);
    }
  }

  /* --------------------------------------------------------------------------
     Vietnamese Accent Removal & Slug Generation
     -------------------------------------------------------------------------- */
  function removeVietnameseTones(str) {
    str = String(str || '');
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
    str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
    str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
    str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
    str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
    str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
    str = str.replace(/Đ/g, "D");
    return str;
  }

  function slugify(text, mode = 'compact') {
    let clean = removeVietnameseTones(text).toLowerCase();
    clean = clean.replace(/&/g, 'va');
    clean = clean.replace(/[^a-z0-9\s-]/g, '');
    clean = clean.trim();

    if (mode === 'compact') {
      // ví dụ: ?to=tenkhachhang
      return clean.replace(/\s+/g, '');
    } else if (mode === 'hyphen') {
      // ví dụ: ?to=ten-khach-hang
      return clean.replace(/\s+/g, '-').replace(/-+/g, '-');
    } else {
      return encodeURIComponent(text);
    }
  }

  function init() {
    initTheme();
    initBatchGenerator();
    initThemeSelector();
    initImageCustomizer();
    initAlbum20Manager();
    initRSVPDashboard();
    initInfoEditor();
  }

  // Apply theme to body
  function initTheme() {
    const cfg = getConfig();
    if (cfg.theme) {
      document.body.setAttribute('data-theme', cfg.theme);
    }
  }

  /* --------------------------------------------------------------------------
     1. Batch Guest Link Generator (Rút Gọn Link ?to=tenkhachhang)
     -------------------------------------------------------------------------- */
  let generatedLinksList = [];

  function initBatchGenerator() {
    const btnGen = document.getElementById('btn-generate-batch');
    if (!btnGen) return;

    btnGen.addEventListener('click', generateBatchLinks);

    const btnExportCSV = document.getElementById('btn-export-links-csv');
    if (btnExportCSV) {
      btnExportCSV.addEventListener('click', exportGeneratedLinksCSV);
    }
  }

  function generateBatchLinks() {
    const textarea = document.getElementById('admin-guest-input');
    const sideSelect = document.getElementById('admin-default-side');
    const prefixSelect = document.getElementById('admin-prefix');
    const slugModeSelect = document.getElementById('admin-slug-mode');
    const outputContainer = document.getElementById('admin-batch-output');
    const resultsCountEl = document.getElementById('admin-batch-count');

    if (!textarea || !outputContainer) return;

    const rawText = textarea.value.trim();
    if (!rawText) {
      alert('Enter at least one guest name.');
      textarea.focus();
      return;
    }

    const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const side = sideSelect ? sideSelect.value : 'groom';
    const prefix = prefixSelect ? prefixSelect.value : 'You are invited: ';
    const slugMode = slugModeSelect ? slugModeSelect.value : 'compact';

    const baseUrl = window.location.origin + window.location.pathname.replace(/\/admin(\.html)?$/, '/index.html').replace(/\/admin(\.html)?$/, '/');
    const cfg = getConfig();

    generatedLinksList = lines.map((name, index) => {
      const fullGreeting = (prefix ? prefix : '') + name;
      const slug = slugify(name, slugMode);

      // Save mapping in config so the invitation page knows the full beautiful name with accents!
      cfg.guestMap[slug] = fullGreeting;

      const query = new URLSearchParams();
      query.set('to', slug);
      if (side !== 'all') {
        query.set('side', side);
      }
      const fullUrl = `${baseUrl}?${query.toString()}`;

      // Compose gentle invitation message for Zalo/SMS
      const message = `💌 ${fullGreeting}!\n` +
        `${cfg.groom.name} & ${cfg.bride.name} would love to celebrate with you. Join us on ${formatReceptionDate(cfg.weddingDate)}.\n\n` +
        `View the invitation and wedding details: ${fullUrl}\n\n` +
        `We would be delighted to celebrate with you! 💐✨`;

      return {
        id: index + 1,
        guestName: name,
        fullGreeting: fullGreeting,
        slug: slug,
        side: side === 'groom' ? 'Groom’s Side' : (side === 'bride' ? 'Bride’s Side' : 'Both Sides'),
        url: fullUrl,
        message: message
      };
    });

    // Save updated guestMap to persistent config
    saveConfig(cfg);

    if (resultsCountEl) {
      resultsCountEl.textContent = `Generated ${generatedLinksList.length} personalized invitation links`;
    }

    renderBatchLinksTable(generatedLinksList);
  }

  function renderBatchLinksTable(list) {
    const tableBody = document.getElementById('admin-links-tbody');
    if (!tableBody) return;

    if (list.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:20px;">No invitation links have been generated.</td></tr>';
      return;
    }

    tableBody.innerHTML = list.map(item => `
      <tr>
        <td style="font-weight:600; color:var(--ruby-primary);">${item.id}. ${escapeHTML(item.guestName)}</td>
        <td><span class="wish-badge">${item.side}</span></td>
        <td>
          <input type="text" class="form-control" value="${item.url}" readonly style="font-size:0.8rem; padding:6px 10px;" id="link-inp-${item.id}">
        </td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="tool-btn" style="width:34px; height:34px; font-size:0.85rem;" onclick="WeddingAdmin.copyText('${escapeAttr(item.url)}', 'Invitation link copied!')" title="Copy invitation link">
              <i class="fa-solid fa-copy"></i>
            </button>
            <button class="tool-btn" style="width:34px; height:34px; font-size:0.85rem;" onclick="WeddingAdmin.copyText('${escapeAttr(item.message)}', 'Invitation message copied!')" title="Copy invitation message">
              <i class="fa-solid fa-comment-sms"></i>
            </button>
            <a href="${item.url}" target="_blank" class="tool-btn" style="width:34px; height:34px; font-size:0.85rem; text-decoration:none;" title="Preview invitation">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function exportGeneratedLinksCSV() {
    if (generatedLinksList.length === 0) {
      alert('There are no invitation links to export.');
      return;
    }

    let csvContent = '\uFEFF"No.","Guest","Greeting","Link Slug","Side","Invitation Link"\n';
    generatedLinksList.forEach(item => {
      csvContent += `"${item.id}","${item.guestName}","${item.fullGreeting}","${item.slug}","${item.side}","${item.url}"\n`;
    });

    downloadCSV(csvContent, 'danh_sach_link_thiep_cuoi_rut_gon.csv');
  }

  /* --------------------------------------------------------------------------
     2. 10 Template Switcher (Chọn Mẫu Thiệp Cưới)
     -------------------------------------------------------------------------- */
  function initThemeSelector() {
    const container = document.getElementById('admin-theme-selector');
    if (!container) return;

    const cfg = getConfig();
    const activeTheme = cfg.theme || 'royal-baroque';

    container.innerHTML = THEMES_CATALOG.map(t => {
      const isSelected = (t.id === activeTheme) || (t.alias && t.alias.includes(activeTheme));
      return `
        <div class="theme-card-preview ${isSelected ? 'active' : ''}" onclick="WeddingAdmin.applyTheme('${t.id}')">
          <div class="theme-active-tag"><i class="fa-solid fa-check"></i> Selected</div>
          <div class="theme-badge-style"><i class="${t.icon || 'fa-solid fa-gem'}"></i> ${t.badge}</div>
          <div class="theme-chips-row">
            ${t.colors.map(c => `<span class="theme-color-chip" style="background:${c};"></span>`).join('')}
          </div>
          <div class="theme-preview-name">${t.name}</div>
          <div class="theme-preview-desc">${t.desc}</div>
          <div style="margin-top:10px; display:flex; justify-content:space-between; align-items:center;">
            <a href="index.html?theme=${t.id}" target="_blank" class="theme-preview-link" onclick="event.stopPropagation();" title="Preview this theme in a new tab">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Preview Theme            </a>
            <span style="font-size:0.75rem; color:var(--text-muted);"><i class="fa-solid fa-hand-pointer"></i> Select this theme</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function applyTheme(themeId) {
    const cfg = getConfig();
    cfg.theme = themeId;
    saveConfig(cfg);

    document.body.setAttribute('data-theme', themeId);
    initThemeSelector();

    if (WeddingRSVP.showToast) {
      WeddingRSVP.showToast('🎨 New theme applied!');
    }
  }

  /* --------------------------------------------------------------------------
     3. Image Customizer (Tùy Chỉnh Hình Ảnh Cưới & Album 20 Ảnh Tự Động)
     -------------------------------------------------------------------------- */
  const IMAGE_SLOTS = [
    { key: 'hero', title: 'Main Banner Photo', defaultSrc: 'assets/images/wedding-hero.jpg' },
    { key: 'groom', title: 'Groom Portrait', defaultSrc: 'assets/images/groom.jpg' },
    { key: 'bride', title: 'Bride Portrait', defaultSrc: 'assets/images/bride.jpg' },
    { key: 'rings', title: 'Wedding Rings & Roses', defaultSrc: 'assets/images/wedding-rings.jpg' },
    { key: 'walk', title: 'Rose Garden Walk', defaultSrc: 'assets/images/wedding-walk.jpg' }
  ];

  function initImageCustomizer() {
    const container = document.getElementById('admin-images-grid');
    if (!container) return;

    const cfg = getConfig();

    container.innerHTML = IMAGE_SLOTS.map(slot => {
      const currentSrc = (cfg.images && cfg.images[slot.key]) ? cfg.images[slot.key] : slot.defaultSrc;
      return `
        <div class="image-custom-card">
          <div class="image-custom-title">
            <i class="fa-solid fa-image"></i> ${slot.title}
          </div>
          <div class="image-preview-thumbnail" id="preview-box-${slot.key}">
            <img src="${currentSrc}" alt="${slot.title}" id="img-preview-${slot.key}">
          </div>
          <div class="image-custom-actions">
            <label class="btn-upload-label">
              <i class="fa-solid fa-upload"></i> Upload a photo from your device
              <input type="file" accept="image/*" onchange="WeddingAdmin.handleImageUpload('${slot.key}', this)">
            </label>
            <input type="url" class="form-control" placeholder="Or paste an image URL…" value="${currentSrc.startsWith('data:') ? '' : currentSrc}" onchange="WeddingAdmin.handleImageUrl('${slot.key}', this.value)" style="font-size:0.8rem; padding:6px 10px;">
            <button type="button" class="tool-btn" style="width:100%; height:32px; font-size:0.75rem; border-radius:8px;" onclick="WeddingAdmin.resetImage('${slot.key}')">
              <i class="fa-solid fa-rotate-left"></i> Restore Default Photo
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function handleImageUpload(key, inputEl) {
    if (!inputEl.files || !inputEl.files[0]) return;
    const file = inputEl.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      const base64 = e.target.result;
      const cfg = getConfig();
      cfg.images[key] = base64;
      saveConfig(cfg);

      const imgEl = document.getElementById(`img-preview-${key}`);
      if (imgEl) imgEl.src = base64;

      if (WeddingRSVP.showToast) {
        WeddingRSVP.showToast('🖼️ Photo updated!');
      }
    };
    reader.readAsDataURL(file);
  }

  function handleImageUrl(key, url) {
    url = url.trim();
    if (!url) return;
    const cfg = getConfig();
    cfg.images[key] = url;
    saveConfig(cfg);

    const imgEl = document.getElementById(`img-preview-${key}`);
    if (imgEl) imgEl.src = url;

    if (WeddingRSVP.showToast) {
      WeddingRSVP.showToast('🖼️ Image URL saved!');
    }
  }

  function resetImage(key) {
    const slot = IMAGE_SLOTS.find(s => s.key === key);
    if (!slot) return;
    const cfg = getConfig();
    cfg.images[key] = slot.defaultSrc;
    saveConfig(cfg);

    const imgEl = document.getElementById(`img-preview-${key}`);
    if (imgEl) imgEl.src = slot.defaultSrc;

    if (WeddingRSVP.showToast) {
      WeddingRSVP.showToast('🔄 Default photo restored!');
    }
  }

  /* --------------------------------------------------------------------------
     Album 20 Ảnh Cưới Trình Diễn Tự Động (Auto-Slideshow 20 Photos)
     -------------------------------------------------------------------------- */
  function initAlbum20Manager() {
    const container = document.getElementById('admin-album-20-grid');
    if (!container) return;

    const cfg = getConfig();
    const photos = (Array.isArray(cfg.albumPhotos) && cfg.albumPhotos.length > 0)
      ? cfg.albumPhotos
      : DEFAULT_ALBUM_PHOTOS;

    container.innerHTML = photos.map((p, idx) => {
      return `
        <div class="album-slot-card" id="slot-card-${idx}">
          <div class="album-slot-header">
            <span class="album-slot-num"><i class="fa-solid fa-heart" style="color:var(--ruby-primary);"></i> Moment #${idx + 1}</span>
            <button type="button" class="btn-slot-reset" onclick="WeddingAdmin.resetAlbumPhoto(${idx})" title="Restore the default photo for this page">
              <i class="fa-solid fa-rotate-left"></i> Reset
            </button>
          </div>

          <div class="album-slot-preview" id="album-slot-box-${idx}">
            <img src="${p.src}" alt="${escapeHTML(p.title || 'Photo ' + (idx + 1))}" id="album-slot-img-${idx}">
          </div>

          <div class="album-slot-body">
            <div class="form-group" style="margin-bottom:8px;">
              <label class="btn-upload-label" style="font-size:0.75rem; padding:6px 10px; margin-bottom:6px;">
                <i class="fa-solid fa-upload"></i> Upload a photo from your device
                <input type="file" accept="image/*" onchange="WeddingAdmin.handleAlbumPhotoUpload(${idx}, this)">
              </label>
              <input type="url" class="form-control" placeholder="Or paste an image URL…" value="${p.src.startsWith('data:') ? '' : escapeAttr(p.src)}" onchange="WeddingAdmin.handleAlbumPhotoUrl(${idx}, this.value)" style="font-size:0.75rem; padding:5px 8px;">
            </div>

            <div class="form-group" style="margin-bottom:6px;">
              <input type="text" class="form-control" placeholder="Photo title…" value="${escapeAttr(p.title || '')}" onchange="WeddingAdmin.handleAlbumPhotoText(${idx}, 'title', this.value)" style="font-size:0.75rem; padding:5px 8px; font-weight:600;">
            </div>

            <div class="form-group" style="margin-bottom:0;">
              <textarea class="form-control" rows="2" placeholder="Photo caption…" onchange="WeddingAdmin.handleAlbumPhotoText(${idx}, 'caption', this.value)" style="font-size:0.72rem; padding:4px 6px;">${escapeHTML(p.caption || '')}</textarea>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function handleAlbumPhotoUpload(idx, inputEl) {
    if (!inputEl.files || !inputEl.files[0]) return;
    const file = inputEl.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      const base64 = e.target.result;
      const cfg = getConfig();
      if (!Array.isArray(cfg.albumPhotos)) {
        cfg.albumPhotos = DEFAULT_ALBUM_PHOTOS.slice();
      }
      if (!cfg.albumPhotos[idx]) {
        cfg.albumPhotos[idx] = { src: '', title: `Moment #${idx + 1}`, caption: '' };
      }
      cfg.albumPhotos[idx].src = base64;
      saveConfig(cfg);

      const imgEl = document.getElementById(`album-slot-img-${idx}`);
      if (imgEl) imgEl.src = base64;

      if (WeddingRSVP.showToast) {
        WeddingRSVP.showToast(`🖼️ Updated album photo #${idx + 1}!`);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleAlbumPhotoUrl(idx, url) {
    url = url.trim();
    if (!url) return;
    const cfg = getConfig();
    if (!Array.isArray(cfg.albumPhotos)) {
      cfg.albumPhotos = DEFAULT_ALBUM_PHOTOS.slice();
    }
    if (!cfg.albumPhotos[idx]) {
      cfg.albumPhotos[idx] = { src: '', title: `Moment #${idx + 1}`, caption: '' };
    }
    cfg.albumPhotos[idx].src = url;
    saveConfig(cfg);

    const imgEl = document.getElementById(`album-slot-img-${idx}`);
    if (imgEl) imgEl.src = url;

    if (WeddingRSVP.showToast) {
      WeddingRSVP.showToast(`🖼️ Saved the URL for photo #${idx + 1}!`);
    }
  }

  function handleAlbumPhotoText(idx, field, value) {
    const cfg = getConfig();
    if (!Array.isArray(cfg.albumPhotos)) {
      cfg.albumPhotos = DEFAULT_ALBUM_PHOTOS.slice();
    }
    if (!cfg.albumPhotos[idx]) {
      cfg.albumPhotos[idx] = { src: '', title: '', caption: '' };
    }
    cfg.albumPhotos[idx][field] = value.trim();
    saveConfig(cfg);
  }

  function resetAlbumPhoto(idx) {
    const defaultP = DEFAULT_ALBUM_PHOTOS[idx];
    if (!defaultP) return;

    const cfg = getConfig();
    if (!Array.isArray(cfg.albumPhotos)) {
      cfg.albumPhotos = DEFAULT_ALBUM_PHOTOS.slice();
    }
    cfg.albumPhotos[idx] = Object.assign({}, defaultP);
    saveConfig(cfg);

    initAlbum20Manager();

    if (WeddingRSVP.showToast) {
      WeddingRSVP.showToast(`🔄 Restored the default photo for page #${idx + 1}!`);
    }
  }

  function restoreDefault20Photos() {
    if (!confirm('Restore all 20 default wedding photos?')) {
      return;
    }
    const cfg = getConfig();
    cfg.albumPhotos = DEFAULT_ALBUM_PHOTOS.slice();
    saveConfig(cfg);

    initAlbum20Manager();

    if (WeddingRSVP.showToast) {
      WeddingRSVP.showToast('✨ Restored all 20 default wedding photos!');
    }
  }

  /* --------------------------------------------------------------------------
     4. RSVP Attendance Dashboard
     -------------------------------------------------------------------------- */
  function initRSVPDashboard() {
    renderRSVPTable();

    const btnExport = document.getElementById('btn-export-rsvp-csv');
    if (btnExport) {
      btnExport.addEventListener('click', exportRSVPCSV);
    }
  }

  function renderRSVPTable() {
    const list = WeddingRSVP.getRSVPList ? WeddingRSVP.getRSVPList() : [];
    let totalConfirmed = 0;
    let totalDeclined = 0;
    let totalHeadcount = 0;

    list.forEach(r => {
      if (r.attending === 'yes') {
        totalConfirmed++;
        totalHeadcount += (parseInt(r.guestsCount, 10) || 1);
      } else {
        totalDeclined++;
      }
    });

    const statTotalEl = document.getElementById('stat-total-rsvp');
    const statAttendEl = document.getElementById('stat-attend-rsvp');
    const statDeclineEl = document.getElementById('stat-decline-rsvp');
    const statHeadcountEl = document.getElementById('stat-headcount-rsvp');

    if (statTotalEl) statTotalEl.textContent = list.length;
    if (statAttendEl) statAttendEl.textContent = totalConfirmed;
    if (statDeclineEl) statDeclineEl.textContent = totalDeclined;
    if (statHeadcountEl) statHeadcountEl.textContent = totalHeadcount;

    const tbody = document.getElementById('admin-rsvp-tbody');
    if (!tbody) return;

    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:20px;">No RSVP responses yet.</td></tr>';
      return;
    }

    tbody.innerHTML = list.map((item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td style="font-weight:700; color:var(--ruby-primary);">${escapeHTML(item.name)}</td>
        <td><span class="wish-badge">${escapeHTML(item.side || 'Groom’s Side')}</span></td>
        <td>
          ${item.attending === 'yes' 
            ? `<span style="color:#2e7d32; font-weight:700;"><i class="fa-solid fa-circle-check"></i> Attending (${item.guestsCount || 1} guests)</span>` 
            : `<span style="color:#c62828;"><i class="fa-solid fa-circle-xmark"></i> Declined</span>`}
        </td>
        <td style="font-size:0.85rem; max-width:240px;">${escapeHTML(item.message)}</td>
        <td>
          <button class="tool-btn" style="width:32px; height:32px; font-size:0.75rem; color:#c62828;" onclick="WeddingAdmin.deleteRSVPItem(${item.id})" title="Delete this response">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }

  function deleteRSVPItem(id) {
    if (!confirm('Delete this RSVP response?')) return;
    let list = WeddingRSVP.getRSVPList();
    list = list.filter(item => item.id !== id);
    WeddingRSVP.saveRSVPList(list);
    renderRSVPTable();
    if (WeddingRSVP.renderWishes) WeddingRSVP.renderWishes();
  }

  function exportRSVPCSV() {
    const list = WeddingRSVP.getRSVPList();
    if (list.length === 0) {
      alert('There are no RSVP responses to export.');
      return;
    }

    let csvContent = '\uFEFF"No.","Full Name","Side","RSVP Status","Guests","Message","Date"\n';
    list.forEach((item, idx) => {
      const statusText = item.attending === 'yes' ? 'Attending' : 'Declined';
      csvContent += `"${idx + 1}","${item.name}","${item.side}","${statusText}","${item.guestsCount || 0}","${item.message}","${item.createdAt || ''}"\n`;
    });

    downloadCSV(csvContent, 'wedding-rsvps.csv');
  }

  /* --------------------------------------------------------------------------
     5. Wedding Info Editor (Chỉnh Sửa Thông Tin Hôn Lễ)
     -------------------------------------------------------------------------- */
  function initInfoEditor() {
    const form = document.getElementById('admin-config-form');
    if (!form) return;

    const cfg = getConfig();
    populateForm(cfg);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const current = getConfig();
      const newCfg = Object.assign({}, current, {
        groom: {
          name: document.getElementById('cfg-groom-name').value.trim() || current.groom.name,
          fullName: document.getElementById('cfg-groom-fullname').value.trim() || current.groom.fullName,
          father: document.getElementById('cfg-groom-father').value.trim(),
          mother: document.getElementById('cfg-groom-mother').value.trim(),
          phone: document.getElementById('cfg-groom-phone').value.trim(),
          bankName: document.getElementById('cfg-groom-bank').value.trim(),
          bankNumber: document.getElementById('cfg-groom-banknum').value.trim(),
          bankAccountName: document.getElementById('cfg-groom-bankacc').value.trim()
        },
        bride: {
          name: document.getElementById('cfg-bride-name').value.trim() || current.bride.name,
          fullName: document.getElementById('cfg-bride-fullname').value.trim() || current.bride.fullName,
          father: document.getElementById('cfg-bride-father').value.trim(),
          mother: document.getElementById('cfg-bride-mother').value.trim(),
          phone: document.getElementById('cfg-bride-phone').value.trim(),
          bankName: document.getElementById('cfg-bride-bank').value.trim(),
          bankNumber: document.getElementById('cfg-bride-banknum').value.trim(),
          bankAccountName: document.getElementById('cfg-bride-bankacc').value.trim()
        },
        weddingDate: document.getElementById('cfg-wedding-date').value || current.weddingDate,
        ceremonyGroom: {
          title: document.getElementById('cfg-ceremony-groom-title').value.trim(),
          venue: document.getElementById('cfg-ceremony-groom-venue').value.trim(),
          address: document.getElementById('cfg-ceremony-groom-address').value.trim(),
          mapUrl: document.getElementById('cfg-ceremony-groom-map').value.trim()
        }
      });

      saveConfig(newCfg);
      alert('Wedding details saved! The invitation will use the updated information.');
      window.location.reload();
    });
  }

  function populateForm(cfg) {
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val || '';
    };

    setVal('cfg-groom-name', cfg.groom.name);
    setVal('cfg-groom-fullname', cfg.groom.fullName);
    setVal('cfg-groom-father', cfg.groom.father);
    setVal('cfg-groom-mother', cfg.groom.mother);
    setVal('cfg-groom-phone', cfg.groom.phone);
    setVal('cfg-groom-bank', cfg.groom.bankName);
    setVal('cfg-groom-banknum', cfg.groom.bankNumber);
    setVal('cfg-groom-bankacc', cfg.groom.bankAccountName);

    setVal('cfg-bride-name', cfg.bride.name);
    setVal('cfg-bride-fullname', cfg.bride.fullName);
    setVal('cfg-bride-father', cfg.bride.father);
    setVal('cfg-bride-mother', cfg.bride.mother);
    setVal('cfg-bride-phone', cfg.bride.phone);
    setVal('cfg-bride-bank', cfg.bride.bankName);
    setVal('cfg-bride-banknum', cfg.bride.bankNumber);
    setVal('cfg-bride-bankacc', cfg.bride.bankAccountName);

    setVal('cfg-wedding-date', cfg.weddingDate);

    setVal('cfg-ceremony-groom-title', cfg.ceremonyGroom.title);
    setVal('cfg-ceremony-groom-venue', cfg.ceremonyGroom.venue);
    setVal('cfg-ceremony-groom-address', cfg.ceremonyGroom.address);
    setVal('cfg-ceremony-groom-map', cfg.ceremonyGroom.mapUrl);

  }

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function copyText(text, successMsg = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text)
      .then(() => {
        if (WeddingRSVP.showToast) {
          WeddingRSVP.showToast('📋 ' + successMsg);
        } else {
          alert(successMsg);
        }
      })
      .catch(() => {
        const inp = document.createElement('textarea');
        inp.value = text;
        document.body.appendChild(inp);
        inp.select();
        document.execCommand('copy');
        document.body.removeChild(inp);
        alert(successMsg);
      });
  }

  function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  function escapeAttr(str) {
    return String(str || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
  }

  return {
    init,
    getConfig,
    getReceptionDate,
    formatReceptionDate,
    saveConfig,
    copyText,
    applyTheme,
    handleImageUpload,
    handleImageUrl,
    resetImage,
    handleAlbumPhotoUpload,
    handleAlbumPhotoUrl,
    handleAlbumPhotoText,
    resetAlbumPhoto,
    restoreDefault20Photos,
    deleteRSVPItem,
    renderRSVPTable,
    THEMES_CATALOG,
    DEFAULT_ALBUM_PHOTOS
  };
})();

document.addEventListener('DOMContentLoaded', WeddingAdmin.init);
