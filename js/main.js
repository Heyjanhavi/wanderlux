/* =============================================
   WANDERLUX — Global JavaScript
   ============================================= */

// ---- NAV SCROLL BEHAVIOR ----
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');
const navMobile = document.querySelector('.nav-mobile');

if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });
}

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMobile.classList.toggle('open');
    document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
  });

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMobile.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ---- ACTIVE NAV LINK ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ---- SCROLL REVEAL ----
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('[data-count]');
      nums.forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stats-grid').forEach(el => counterObserver.observe(el));

// ---- TESTIMONIAL SLIDER ----
const track = document.querySelector('.testimonials-track');
const dots = document.querySelectorAll('.t-dot');
let currentSlide = 0;

function getSlidesPerView() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function slideTo(index) {
  if (!track) return;
  const cards = track.querySelectorAll('.testimonial-card');
  const perView = getSlidesPerView();
  const maxIndex = Math.max(0, cards.length - perView);
  currentSlide = Math.max(0, Math.min(index, maxIndex));

  const cardWidth = cards[0]?.offsetWidth || 0;
  const gap = 32;
  const offset = currentSlide * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;

  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

document.querySelector('.t-prev')?.addEventListener('click', () => slideTo(currentSlide - 1));
document.querySelector('.t-next')?.addEventListener('click', () => slideTo(currentSlide + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => slideTo(i)));
window.addEventListener('resize', () => slideTo(currentSlide));

// ---- LIGHTBOX ----
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    if (lightbox && lightboxImg) {
      lightboxImg.src = src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });
});

document.querySelector('.lightbox-close')?.addEventListener('click', () => {
  if (lightbox) {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
});

lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ---- DESTINATION FILTER ----
const filterBtns = document.querySelectorAll('.filter-btn');
const destCards = document.querySelectorAll('.dest-page-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    destCards.forEach(card => {
      const region = card.dataset.region;
      const show = filter === 'all' || region === filter;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.animation = 'fadeUp 0.5s var(--transition) forwards';
      }
    });
  });
});

// ---- CONTACT FORM VALIDATION ----
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const fields = contactForm.querySelectorAll('[required]');
    fields.forEach(field => {
      const error = field.nextElementSibling;
      field.classList.remove('error');
      if (error && error.classList.contains('field-error')) error.textContent = '';

      if (!field.value.trim()) {
        field.classList.add('error');
        if (error && error.classList.contains('field-error')) {
          error.textContent = 'This field is required.';
        }
        valid = false;
      }

      if (field.type === 'email' && field.value) {
        const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailReg.test(field.value)) {
          field.classList.add('error');
          if (error && error.classList.contains('field-error')) {
            error.textContent = 'Please enter a valid email address.';
          }
          valid = false;
        }
      }

      if (field.name === 'phone' && field.value) {
        const phoneReg = /^[\+\d\s\-\(\)]{7,}$/;
        if (!phoneReg.test(field.value)) {
          field.classList.add('error');
          if (error && error.classList.contains('field-error')) {
            error.textContent = 'Please enter a valid phone number.';
          }
          valid = false;
        }
      }
    });

    if (valid) {
      const formEl = contactForm.querySelector('.form-fields');
      const successEl = contactForm.querySelector('.form-success');
      if (formEl) formEl.style.display = 'none';
      if (successEl) successEl.classList.add('show');
    }
  });

  // Real-time validation clear
  contactForm.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
      const error = field.nextElementSibling;
      if (error && error.classList.contains('field-error')) error.textContent = '';
    });
  });
}

// ---- NEWSLETTER ----
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const btn = form.querySelector('button');
    if (input?.value) {
      btn.textContent = 'Subscribed ✓';
      btn.style.background = '#27ae60';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    }
  });
});

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- SEARCH ----
const searchForm = document.querySelector('.search-card');
if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = searchForm.querySelector('[name="destination"]')?.value;
    if (dest) {
      window.location.href = `destinations.html?q=${encodeURIComponent(dest)}`;
    }
  });
}
