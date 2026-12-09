/**
 * RSVP (Xác Nhận Tham Dự) & Guestbook Wishes System
 * Author: Dung Automation
 */

const WeddingRSVP = (function () {
  const STORAGE_KEY = 'thiepcuoi_rsvp_list';
  const localPreview = location.protocol === 'file:' ||
    ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const guestbookEndpoint = '/.netlify/functions/guestbook';
  let sharedWishes = [];

  // Default seed wishes so guestbook looks warm and inviting
  const DEFAULT_WISHES = [
    {
      id: 1,
      name: 'আরিফ ও সুমাইয়া',
      side: 'Groom’s Side',
      attending: 'yes',
      guestsCount: 2,
      message: 'Wishing you a lifetime of happiness together! 🎉🥂',
      createdAt: '2026-10-01T08:30:00.000Z'
    },
    {
      id: 2,
      name: 'নুসরাত জাহান',
      side: 'Bride’s Side',
      attending: 'yes',
      guestsCount: 1,
      message: 'So happy for you both! May your love stay as sweet as it was on the day you met! 💖🌸',
      createdAt: '2026-10-01T09:15:00.000Z'
    },
    {
      id: 3,
      name: 'তানভীর ও পরিবার',
      side: 'Groom’s Side',
      attending: 'yes',
      guestsCount: 3,
      message: 'Congratulations! May your home be filled with laughter and good fortune! 💐✨',
      createdAt: '2026-10-01T11:00:00.000Z'
    }
  ];

  // Match the original demo messages before replacing them with English copies.
  const legacyDemoMessages = ["Chúc hai em trăm năm hạnh phúc, đầu bạc răng long, sớm đón thiên thần nhỏ nhé! 🎉🥂", "Mừng cho cô dâu xinh đẹp nhất quả đất! Chúc hai bạn luôn ngọt ngào như ngày đầu yêu nhau! 💖🌸", "Chúc mừng hạnh phúc hai cháu! Chúc gia đình nhỏ luôn tràn ngập tiếng cười và tài lộc dồi dào! 💐✨"];

  const legacyDemoNames = ['Tuấn & Mai', 'Thanh Trúc', 'Hùng and Family'];

  function getRSVPList() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WISHES));
        return DEFAULT_WISHES;
      }
      return JSON.parse(data).map(item => {
        const demo = DEFAULT_WISHES[item.id - 1];
        if (demo && (item.message === legacyDemoMessages[item.id - 1] ||
            (item.name === legacyDemoNames[item.id - 1] &&
             item.createdAt === demo.createdAt && item.message === demo.message))) return demo;
        const side = item.side === 'Nhà Trai' ? 'Groom’s Side'
          : item.side === 'Nhà Gái' ? 'Bride’s Side' : item.side;
        return { ...item, side };
      });
    } catch (e) {
      return DEFAULT_WISHES;
    }
  }

  function saveRSVPList(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.error('Cannot save RSVP to localStorage', e);
    }
  }

  function init() {
    renderWishes();
    if (!localPreview && document.getElementById('wishes-list')) {
      refreshWishes();
      window.addEventListener('focus', refreshWishes);
    }

    const form = document.getElementById('rsvp-form');
    if (form) {
      form.addEventListener('submit', handleSubmit);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton.disabled) return;

    const nameInput = document.getElementById('rsvp-name');
    const sideInput = document.querySelector('input[name="rsvp-side"]:checked');
    const attendInput = document.querySelector('input[name="rsvp-attending"]:checked');
    const messageInput = document.getElementById('rsvp-message');

    const name = nameInput ? nameInput.value.trim() : '';
    const side = sideInput ? sideInput.value : 'Groom’s Side';
    const attending = attendInput ? attendInput.value : 'yes';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name) {
      showToast('⚠️ Please enter your full name.');
      if (nameInput) nameInput.focus();
      return;
    }

    const newEntry = {
      id: Date.now(),
      name,
      side,
      attending,
      guestsCount: attending === 'yes' ? 1 : 0,
      message: message || (attending === 'yes' ? 'Wishing you a lifetime of happiness!' : 'I am sorry I cannot attend. Wishing you both a lifetime of happiness!'),
      createdAt: new Date().toISOString()
    };

    let publicationFailed = false;
    if (!localPreview) {
      const data = new FormData(form);
      data.set('rsvp-name', name);
      data.set('rsvp-message', message);

      submitButton.disabled = true;
      try {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(data).toString()
        });
        if (!response.ok) throw new Error(`RSVP returned HTTP ${response.status}`);
        if (message) {
          try {
            const published = await fetch(guestbookEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name, message })
            });
            if (!published.ok) throw new Error('Could not publish wish');
            sharedWishes.unshift(await published.json());
          } catch {
            publicationFailed = true;
          }
        }
      } catch {
        showToast('Your RSVP could not be sent. Please try again.');
        return;
      } finally {
        submitButton.disabled = false;
      }
    }

    const list = getRSVPList();
    list.unshift(newEntry);
    saveRSVPList(list);

    // Heart burst celebration
    if (window.triggerHeartBurst) {
      window.triggerHeartBurst(window.innerWidth / 2, window.innerHeight * 0.4, 35);
    }

    if (publicationFailed) {
      showToast('Your RSVP was saved, but your wish could not be published.');
    } else if (attending === 'yes') {
      showToast('💌 Thank you! Your RSVP has been saved. 🎉');
    } else {
      showToast('💐 Thank you for your kind wishes!');
    }

    // Reset form inputs except name if from URL
    if (messageInput && !publicationFailed) messageInput.value = '';
    renderWishes();
  }

  async function refreshWishes() {
    try {
      const response = await fetch(guestbookEndpoint);
      if (!response.ok) return;
      sharedWishes = await response.json();
      renderWishes();
    } catch (error) {
      console.error('Could not load shared wishes', error);
    }
  }

  function renderWishes() {
    const listEl = document.getElementById('wishes-list');
    if (!listEl) return;

    const list = localPreview ? getRSVPList() : [...sharedWishes, ...DEFAULT_WISHES];
    if (list.length === 0) {
      listEl.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:15px;">Be the first to leave a wedding wish!</p>';
      return;
    }

    listEl.innerHTML = list.map(item => `
      <div class="wish-item">
        <div class="wish-author">
          <span class="wish-name"><i class="fa-solid fa-heart" style="color:var(--rose-blush); margin-right:6px;"></i>${escapeHTML(item.name)}</span>
          <span class="wish-badge">${localPreview ? escapeHTML(item.side || 'Guest') : 'Guest'} • Sent wishes</span>
        </div>
        <div class="wish-text">${escapeHTML(item.message)}</div>
      </div>
    `).join('');
  }

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  function showToast(msg) {
    let toast = document.getElementById('toast-notification');
    if (!toast) return;
    const textEl = toast.querySelector('span') || toast;
    textEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  return {
    init,
    getRSVPList,
    saveRSVPList,
    renderWishes,
    showToast
  };
})();

document.addEventListener('DOMContentLoaded', WeddingRSVP.init);
