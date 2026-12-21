/**
 * Rekha's Landing Page — Interactive Modules
 * Vanilla ES2020+, zero dependencies.
 */

'use strict';

/* Replace with Rekha's real WhatsApp number (country code + number, digits only). */
const WHATSAPP_NUMBER = '919876543210';

/* ============================================================
   Module: Header Scroll State & Mobile Navigation
   ============================================================ */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link, .mobile-menu__link'));

  if (!header) return;

  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  const setMenuOpen = (isOpen, restoreFocus = false) => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !isOpen;
    if (!isOpen && restoreFocus) toggle.focus();
  };

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    });
  }

  /* IntersectionObserver active link highlight */
  const sectionIds = ['home', 'about', 'featured', 'reviews', 'enquiry'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ============================================================
   Module: Scroll Reveal Animations & Tab Visibility Pause
   ============================================================ */
function initRevealsAndVisibility() {
  const reveals = document.querySelectorAll('.reveal');
  const badges = document.querySelectorAll('.reveal-badge');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    badges.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const badgeObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    reveals.forEach((el) => revealObserver.observe(el));
    badges.forEach((el) => badgeObserver.observe(el));
  }

  /* Pause CSS animations while tab is hidden */
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('is-tab-hidden', document.hidden);
  });
}

/* ============================================================
   Module: Best Sellers Carousel (Dots, Keyboard, Scroll-Snap)
   ============================================================ */
function initCarousel() {
  const viewport = document.querySelector('.carousel__viewport');
  const track = document.getElementById('carousel-track');
  const dots = Array.from(document.querySelectorAll('.carousel__dot'));
  if (!viewport || !track || dots.length === 0) return;

  const cards = Array.from(track.querySelectorAll('.product-card'));
  let activeIndex = 0;
  let scrollTimer = null;
  let ignoreScrollUntil = 0;

  const updateDots = (index) => {
    activeIndex = Math.max(0, Math.min(cards.length - 1, index));
    dots.forEach((dot, i) => {
      const selected = i === activeIndex;
      dot.classList.toggle('is-active', selected);
      dot.setAttribute('aria-selected', String(selected));
    });
  };

  const scrollToCard = (index) => {
    const clamped = Math.max(0, Math.min(cards.length - 1, index));
    const card = cards[clamped];
    if (!card) return;
    ignoreScrollUntil = Date.now() + 700;
    viewport.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: 'smooth',
    });
    updateDots(clamped);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide || 0);
      scrollToCard(idx);
    });
  });

  viewport.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToCard(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToCard(activeIndex - 1);
    }
  });

  viewport.addEventListener(
    'scroll',
    () => {
      if (Date.now() < ignoreScrollUntil) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        if (Date.now() < ignoreScrollUntil) return;
        const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
        const scrollLeft = viewport.scrollLeft;
        if (maxScrollLeft > 0 && scrollLeft >= maxScrollLeft - 4) {
          updateDots(cards.length - 1);
          return;
        }
        let closest = 0;
        let minDistance = Infinity;
        cards.forEach((card, i) => {
          const dist = Math.abs(card.offsetLeft - track.offsetLeft - scrollLeft);
          if (dist < minDistance) {
            minDistance = dist;
            closest = i;
          }
        });
        updateDots(closest);
      }, 60);
    },
    { passive: true }
  );
}

/* ============================================================
   Module: Product Pre-fill, Enquiry Validation & WhatsApp Handoff
   ============================================================ */
function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const successPanel = document.getElementById('enquiry-success');
  const reopenLink = document.getElementById('whatsapp-reopen');
  const resetBtn = document.getElementById('enquiry-reset');
  const submitBtn = document.getElementById('enquiry-submit');
  const productSelect = document.getElementById('product');
  const eventDateInput = document.getElementById('event-date');
  const messageInput = document.getElementById('message');
  const messageCounter = document.getElementById('message-counter');

  if (!form || !successPanel) return;

  /* Default minimum event date to 2 days ahead (PRD Q18) */
  if (eventDateInput) {
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 2);
    eventDateInput.min = minDate.toISOString().split('T')[0];
  }

  /* Live character counter */
  if (messageInput && messageCounter) {
    const updateCounter = () => {
      messageCounter.textContent = `${messageInput.value.length} / 500`;
    };
    updateCounter();
    messageInput.addEventListener('input', updateCounter);
  }

  /* Enquire buttons from Best Sellers pre-fill the form product */
  document.querySelectorAll('[data-enquire-product]').forEach((button) => {
    button.addEventListener('click', () => {
      const productName = button.dataset.enquireProduct;
      if (productSelect && productName) {
        productSelect.value = productName;
      }
      if (!successPanel.hidden) {
        successPanel.hidden = true;
        form.hidden = false;
      }
      const section = document.getElementById('enquiry');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      window.setTimeout(() => {
        const nameInput = document.getElementById('full-name');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  const validators = {
    'full-name': (val) => {
      if (!val.trim()) return 'Please enter your full name.';
      if (val.trim().length < 2) return 'Name should be at least 2 characters.';
      return '';
    },
    phone: (val) => {
      const digits = val.replace(/\D/g, '');
      if (!val.trim()) return 'Please enter a phone or WhatsApp number.';
      if (digits.length < 10) return 'Please enter a valid 10-digit phone number.';
      return '';
    },
    email: (val) => {
      if (!val.trim()) return '';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
        ? ''
        : 'Please enter a valid email address.';
    },
    'event-date': (val) => {
      if (!val) return '';
      if (eventDateInput && eventDateInput.min && val < eventDateInput.min) {
        return 'Kindly choose a date at least 2 days ahead.';
      }
      return '';
    },
    message: (val) => {
      if (val.length > 500) return 'Please keep your note under 500 characters.';
      return '';
    },
  };

  const showError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    if (!input || !errorEl) return;

    errorEl.textContent = message;
    if (message) {
      input.classList.remove('is-invalid');
      void input.offsetWidth; // trigger single shake animation
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
    }
  };

  Object.keys(validators).forEach((fieldId) => {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.addEventListener('blur', () => {
      showError(fieldId, validators[fieldId](input.value));
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        showError(fieldId, validators[fieldId](input.value));
      }
    });
  });

  const buildWhatsAppUrl = (data) => {
    const lines = [
      "Hello Rekha's! I would like to enquire about a pure-veg cake:",
      '',
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Occasion: ${data.occasion}`,
      `Cake Selection: ${data.product}`,
      `Weight / Servings: ${data.servings}`,
      data.eventDate ? `Event Date: ${data.eventDate}` : null,
      data.message ? `Notes: ${data.message}` : null,
      data.consent ? 'WhatsApp follow-up consent: Yes' : null,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidId = null;
    Object.keys(validators).forEach((fieldId) => {
      const input = document.getElementById(fieldId);
      if (!input) return;
      const error = validators[fieldId](input.value);
      showError(fieldId, error);
      if (error && !firstInvalidId) {
        firstInvalidId = fieldId;
      }
    });

    if (firstInvalidId) {
      const invalidEl = document.getElementById(firstInvalidId);
      if (invalidEl) invalidEl.focus();
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    const formData = {
      fullName: document.getElementById('full-name').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      occasion: document.getElementById('occasion').value,
      product: productSelect ? productSelect.value : 'Custom Design',
      eventDate: eventDateInput ? eventDateInput.value : '',
      servings: document.getElementById('servings').value,
      message: messageInput ? messageInput.value.trim() : '',
      consent: document.getElementById('consent').checked,
    };

    const whatsappUrl = buildWhatsAppUrl(formData);
    if (reopenLink) reopenLink.href = whatsappUrl;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    form.hidden = true;
    successPanel.hidden = false;
    if (submitBtn) submitBtn.disabled = false;
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      if (messageCounter) messageCounter.textContent = '0 / 500';
      Object.keys(validators).forEach((fieldId) => showError(fieldId, ''));
      successPanel.hidden = true;
      form.hidden = false;
      const firstInput = document.getElementById('full-name');
      if (firstInput) firstInput.focus();
    });
  }
}

/* ============================================================
   Module: Footer Copyright Year
   ============================================================ */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initRevealsAndVisibility();
  initCarousel();
  initEnquiryForm();
  initFooterYear();
});
