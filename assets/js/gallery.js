/**
 * Wedding Photo Lookbook Engine (Cuốn Sách Ảnh Cưới 20 Trang Nghệ Thuật)
 * Lướt trái/phải mượt mà như lật sách, tự động nhảy ảnh, ẩn thumbnail, không lộ lưới thô
 * Author: Dung Automation
 */

const WeddingGallery = (function () {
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

  let albumPhotos = [];
  let currentIndex = 0;
  let autoPlayTimer = null;
  let isPlaying = true;
  const slideDuration = 3800; // 3.8 seconds per page

  // DOM Elements
  let lookbookImg = null;
  let lookbookTitle = null;
  let lookbookCaption = null;
  let pageCounter = null;
  let progressBar = null;
  let playPauseBtn = null;
  let dotsContainer = null;
  let stageEl = null;

  let lightboxEl = null;
  let lightboxImg = null;
  let lightboxTitle = null;
  let lightboxCounter = null;

  function init() {
    loadPhotosData();
    cacheDOMElements();
    renderCurrentPage('next');
    renderMinimalDots();
    setupEventListeners();
    startAutoPlay();
  }

  function loadPhotosData() {
    if (window.WeddingAdmin && typeof window.WeddingAdmin.getConfig === 'function') {
      const cfg = window.WeddingAdmin.getConfig();
      if (Array.isArray(cfg.albumPhotos) && cfg.albumPhotos.length > 0) {
        albumPhotos = cfg.albumPhotos;
        return;
      }
    }
    albumPhotos = DEFAULT_ALBUM_PHOTOS.slice();
  }

  function cacheDOMElements() {
    lookbookImg = document.getElementById('lookbook-current-img');
    lookbookTitle = document.getElementById('lookbook-slide-title');
    lookbookCaption = document.getElementById('lookbook-slide-caption');
    pageCounter = document.getElementById('lookbook-page-counter');
    progressBar = document.getElementById('lookbook-progress-bar');
    playPauseBtn = document.getElementById('btn-lookbook-playpause');
    dotsContainer = document.getElementById('lookbook-dots');
    stageEl = document.getElementById('lookbook-stage');

    lightboxEl = document.getElementById('lightbox-modal');
    lightboxImg = document.getElementById('lightbox-image');
    lightboxTitle = document.getElementById('lightbox-title');
    lightboxCounter = document.getElementById('lightbox-counter');
  }

  function renderCurrentPage(direction = 'next') {
    if (!albumPhotos || albumPhotos.length === 0) return;
    const item = albumPhotos[currentIndex];
    if (!item) return;

    if (lookbookImg) {
      // Smooth Page Flip / Slide animation class
      const animClass = direction === 'next' ? 'page-flip-next' : 'page-flip-prev';
      lookbookImg.classList.remove('page-active', 'page-flip-next', 'page-flip-prev');
      void lookbookImg.offsetWidth; // Force DOM reflow

      lookbookImg.src = item.src;
      lookbookImg.alt = item.title || `Photo page ${currentIndex + 1}`;
      lookbookImg.classList.add('page-active', animClass);
    }

    if (lookbookTitle) {
      lookbookTitle.textContent = item.title || `Wedding Memory #${currentIndex + 1}`;
    }

    if (lookbookCaption) {
      lookbookCaption.textContent = item.caption || 'Memories from our life together.';
    }

    if (pageCounter) {
      const pad = (n) => String(n).padStart(2, '0');
      pageCounter.innerHTML = `<i class="fa-solid fa-book-bookmark" style="margin-right:6px; color:var(--gold-primary);"></i> Trang <strong>${pad(currentIndex + 1)}</strong> / ${pad(albumPhotos.length)}`;
    }

    updateActiveDot();
    resetProgressBar();
  }

  function renderMinimalDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = albumPhotos.map((_, idx) => `
      <button type="button" class="lookbook-dot ${idx === currentIndex ? 'active' : ''}" data-index="${idx}" title="Page ${idx + 1}" aria-label="Go to page ${idx + 1}"></button>
    `).join('');

    const dots = dotsContainer.querySelectorAll('.lookbook-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(idx);
      });
    });
  }

  function updateActiveDot() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.lookbook-dot');
    dots.forEach((d, i) => {
      if (i === currentIndex) {
        d.classList.add('active');
      } else {
        d.classList.remove('active');
      }
    });
  }

  function setupEventListeners() {
    // Navigation Buttons
    const prevBtn = document.getElementById('btn-lookbook-prev');
    const nextBtn = document.getElementById('btn-lookbook-next');

    if (prevBtn) prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      prevSlide();
    });

    if (nextBtn) nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nextSlide();
    });

    // Play/Pause Button
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAutoPlay();
      });
    }

    // Fullscreen Button
    const fsBtn = document.getElementById('btn-lookbook-fullscreen');
    if (fsBtn) {
      fsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFullscreen();
      });
    }

    // Stage Interaction: Click opens Lightbox, Hover pauses
    if (stageEl) {
      stageEl.addEventListener('mouseenter', () => {
        pauseAutoPlay(false);
      });
      stageEl.addEventListener('mouseleave', () => {
        if (isPlaying) startAutoPlay();
      });
      stageEl.addEventListener('click', (e) => {
        if (!e.target.closest('.lookbook-ctrl-btn') && !e.target.closest('.lookbook-dot')) {
          openLightbox(currentIndex);
        }
      });

      // Mobile Touch Swipe Handling
      let touchStartX = 0;
      let touchStartY = 0;
      let touchEndX = 0;
      let touchEndY = 0;

      stageEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
        pauseAutoPlay(false);
      }, { passive: true });

      stageEl.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipeGesture();
        if (isPlaying) startAutoPlay();
      }, { passive: true });

      function handleSwipeGesture() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        // Ensure horizontal swipe is dominant over vertical scroll
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 35) {
          if (deltaX < 0) {
            nextSlide(); // Swipe left -> Next Page
          } else {
            prevSlide(); // Swipe right -> Previous Page
          }
        }
      }

      // Desktop Mouse Drag Handling
      let mouseStartX = 0;
      let isMouseDown = false;

      stageEl.addEventListener('mousedown', (e) => {
        if (e.target.closest('.lookbook-ctrl-btn')) return;
        isMouseDown = true;
        mouseStartX = e.clientX;
      });

      stageEl.addEventListener('mouseup', (e) => {
        if (!isMouseDown) return;
        isMouseDown = false;
        const deltaX = e.clientX - mouseStartX;
        if (Math.abs(deltaX) > 50) {
          if (deltaX < 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
      });
    }

    // Lightbox Controls
    if (lightboxEl) {
      lightboxEl.addEventListener('click', (e) => {
        if (e.target === lightboxEl || e.target.classList.contains('lightbox-backdrop')) {
          closeLightbox();
        }
      });

      const lbClose = document.getElementById('btn-lightbox-close');
      const lbPrev = document.getElementById('btn-lightbox-prev');
      const lbNext = document.getElementById('btn-lightbox-next');

      if (lbClose) lbClose.addEventListener('click', closeLightbox);
      if (lbPrev) lbPrev.addEventListener('click', prevLightbox);
      if (lbNext) lbNext.addEventListener('click', nextLightbox);
    }

    // Keyboard Navigation
    window.addEventListener('keydown', (e) => {
      if (lightboxEl && lightboxEl.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextLightbox();
        if (e.key === 'ArrowLeft') prevLightbox();
        return;
      }
      // If gallery is in viewport, allow arrow key navigation
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });
  }

  function startAutoPlay() {
    stopAutoPlayTimer();
    resetProgressBar();
    autoPlayTimer = setInterval(() => {
      nextSlide();
    }, slideDuration);
    if (playPauseBtn) {
      playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      playPauseBtn.title = 'Pause automatic page turns';
    }
  }

  function stopAutoPlayTimer() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  function pauseAutoPlay(updateState = true) {
    stopAutoPlayTimer();
    if (progressBar) {
      progressBar.style.animationPlayState = 'paused';
    }
    if (updateState) {
      isPlaying = false;
      if (playPauseBtn) {
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        playPauseBtn.title = 'Resume automatic page turns';
      }
    }
  }

  function toggleAutoPlay() {
    if (isPlaying) {
      pauseAutoPlay(true);
    } else {
      isPlaying = true;
      startAutoPlay();
    }
  }

  function resetProgressBar() {
    if (!progressBar) return;
    progressBar.classList.remove('running');
    void progressBar.offsetWidth;
    if (isPlaying) {
      progressBar.classList.add('running');
    }
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % albumPhotos.length;
    renderCurrentPage('next');
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + albumPhotos.length) % albumPhotos.length;
    renderCurrentPage('prev');
  }

  function goToSlide(index) {
    if (index < 0 || index >= albumPhotos.length) return;
    const direction = index >= currentIndex ? 'next' : 'prev';
    currentIndex = index;
    renderCurrentPage(direction);
    if (isPlaying) {
      startAutoPlay();
    }
  }

  function toggleFullscreen() {
    const container = document.getElementById('wedding-lookbook-container');
    if (!container) return;

    if (!document.fullscreenElement) {
      if (container.requestFullscreen) {
        container.requestFullscreen();
      } else if (container.webkitRequestFullscreen) {
        container.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  /* --------------------------------------------------------------------------
     Lightbox Fullscreen Viewer
     -------------------------------------------------------------------------- */
  let lightboxIndex = 0;

  function openLightbox(index) {
    if (!lightboxEl || !albumPhotos[index]) return;
    lightboxIndex = index;
    updateLightboxContent();
    lightboxEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('active');
    document.body.style.overflow = '';
  }

  function nextLightbox() {
    lightboxIndex = (lightboxIndex + 1) % albumPhotos.length;
    updateLightboxContent();
  }

  function prevLightbox() {
    lightboxIndex = (lightboxIndex - 1 + albumPhotos.length) % albumPhotos.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const photo = albumPhotos[lightboxIndex];
    if (!photo) return;

    if (lightboxImg) {
      lightboxImg.style.opacity = '0';
      setTimeout(() => {
        lightboxImg.src = photo.src;
        lightboxImg.alt = photo.title || 'Wedding photo';
        lightboxImg.style.opacity = '1';
      }, 150);
    }

    if (lightboxTitle) {
      lightboxTitle.innerHTML = `<strong>${photo.title || 'Wedding Memory'}</strong> - <span>${photo.caption || ''}</span>`;
    }

    if (lightboxCounter) {
      const pad = (n) => String(n).padStart(2, '0');
      lightboxCounter.innerHTML = `<i class="fa-solid fa-images" style="margin-right:6px; color:var(--gold-primary);"></i> Trang ${pad(lightboxIndex + 1)} / ${pad(albumPhotos.length)}`;
    }
  }

  return {
    init,
    open: openLightbox,
    close: closeLightbox,
    next: nextSlide,
    prev: prevSlide,
    goTo: goToSlide,
    getPhotos: () => albumPhotos,
    DEFAULT_ALBUM_PHOTOS
  };
})();

document.addEventListener('DOMContentLoaded', WeddingGallery.init);
