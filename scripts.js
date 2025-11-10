// Shared interactivity and small UX helpers
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header shadow on scroll
  const header = document.querySelector('header');
  const onScroll = () => {
    if (!header) return;
    const scrolled = window.scrollY > 8;
    header.classList.toggle('shadow-soft', scrolled);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Active nav detection
  const links = document.querySelectorAll('nav a.nav-link');
  const pathname = location.pathname.split('/').pop() || 'index.html';
  links.forEach((a) => {
    const href = a.getAttribute('href');
    if (href === pathname) {
      a.classList.add('active');
    }
  });

  // Accordions (Nutrition page)
  const accordions = document.querySelectorAll('.accordion');
  accordions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      if (!panel) return;
      const isHidden = panel.classList.contains('hidden');
      document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
      document.querySelectorAll('.accordion').forEach(b => b.classList.remove('bg-sand/50'));
      if (isHidden) {
        panel.classList.remove('hidden');
        btn.classList.add('bg-sand/50');
      }
    });
  });

  // Newsletter (footer)
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');
  if (newsletterForm && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterMsg.textContent = 'Thanks for subscribing! (Demo)';
    });
  }

  // Newsletter (contact page)
  const newsletterFormPage = document.getElementById('newsletterFormPage');
  const newsletterMsgPage = document.getElementById('newsletterMsgPage');
  if (newsletterFormPage && newsletterMsgPage) {
    newsletterFormPage.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterMsgPage.textContent = 'Thanks for subscribing! (Demo)';
    });
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  const contactMsg = document.getElementById('contactMsg');
  if (contactForm && contactMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactMsg.textContent = 'Message sent! I will reply soon. (Demo)';
    });
  }

  // Reveal-on-scroll animations with graceful fallback
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-reveal-delay');
          if (delay) entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.remove('opacity-0', 'translate-y-2');
          entry.target.classList.add('opacity-100', 'translate-y-0');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    revealEls.forEach((el) => observer.observe(el));
  }

  // Safety: if animations don’t initialize, ensure content is visible
  setTimeout(() => {
    revealEls.forEach((el) => {
      if (el.classList.contains('opacity-0')) {
        el.classList.remove('opacity-0', 'translate-y-2');
        el.classList.add('opacity-100', 'translate-y-0');
      }
    });
  }, 800);

  // Parallax on scroll for elements with data-parallax (speed factor)
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const parallax = () => {
    const y = window.scrollY;
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
  };
  window.addEventListener('scroll', parallax, { passive: true });
  parallax();

  // Media lightbox (images/videos)
  let mediaModal;
  const ensureModal = () => {
    if (mediaModal) return mediaModal;
    mediaModal = document.createElement('div');
    mediaModal.className = 'media-modal';
    mediaModal.innerHTML = `
      <div class="media-backdrop"></div>
      <div class="media-content">
        <button class="media-close" aria-label="Close media">Close ✕</button>
        <div class="media-body"></div>
      </div>
    `;
    document.body.appendChild(mediaModal);
    mediaModal.querySelector('.media-backdrop').addEventListener('click', closeMedia);
    mediaModal.querySelector('.media-close').addEventListener('click', closeMedia);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMedia(); });
    return mediaModal;
  };

  const openMedia = (type, src, alt = '') => {
    const modal = ensureModal();
    const body = modal.querySelector('.media-body');
    body.innerHTML = '';
    let node;
    if (type === 'video' && src) {
      node = document.createElement('video');
      node.src = src;
      node.controls = true;
      node.autoplay = true;
      node.playsInline = true;
      node.style.maxWidth = '90vw';
      node.style.maxHeight = '85vh';
    } else if (type === 'image' && src) {
      node = document.createElement('img');
      node.src = src;
      node.alt = alt || '';
      node.style.maxWidth = '90vw';
      node.style.maxHeight = '85vh';
      node.loading = 'eager';
    } else {
      node = document.createElement('div');
      node.style.padding = '24px';
      node.innerHTML = '<p class="text-softblack">Media placeholder — please add your file.</p>';
    }
    body.appendChild(node);
    modal.classList.add('open');
    document.body.classList.add('overflow-hidden');
  };

  function closeMedia() {
    if (!mediaModal) return;
    mediaModal.classList.remove('open');
    document.body.classList.remove('overflow-hidden');
  }

  document.querySelectorAll('.media-thumb').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const src = el.getAttribute('data-src') || el.getAttribute('src');
      const alt = el.getAttribute('alt') || '';
      openMedia('image', src, alt);
    });
  });
  document.querySelectorAll('[data-video-src]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const src = btn.getAttribute('data-video-src');
      openMedia('video', src || '');
    });
  });
});