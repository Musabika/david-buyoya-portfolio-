// David Buyoya - Portfolio Main Interactivity

document.addEventListener('DOMContentLoaded', () => {
  initHeroCarousel();
  initLightbox();
  initTranscriptModal();
  initMobileNav();
  initContactForm();
  initBackToTop();
  initScrollSpy();
});

/* ----------------------------------------------------
   1. HERO CAROUSEL
------------------------------------------------------- */
function initHeroCarousel() {
  const container = document.getElementById('heroCarousel');
  if (!container) return;

  const slides = container.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const counterEl = document.getElementById('slideCounter');
  const dotsContainer = document.getElementById('carouselDots');

  if (!slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const totalSlides = slides.length;

  // Build dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('data-index', idx);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });
  }

  function updateSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    if (counterEl) {
      counterEl.textContent = `${index + 1} / ${totalSlides}`;
    }

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    }

    currentIndex = index;
  }

  function nextSlide() {
    let next = (currentIndex + 1) % totalSlides;
    updateSlide(next);
  }

  function prevSlide() {
    let prev = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlide(prev);
  }

  function goToSlide(index) {
    updateSlide(index);
    resetAutoplay();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 5500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);

  // Touch Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetAutoplay();
    }
  }

  startAutoplay();
}

/* ----------------------------------------------------
   2. LIGHTBOX IMAGE ZOOM MODAL
------------------------------------------------------- */
function initLightbox() {
  const lightboxModal = document.getElementById('lightboxModal');
  if (!lightboxModal) return;

  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeBtn = document.getElementById('lightboxClose');

  document.addEventListener('click', (e) => {
    const zoomTarget = e.target.closest('[data-zoom-src]');
    if (!zoomTarget) return;

    e.preventDefault();
    const imgSrc = zoomTarget.getAttribute('data-zoom-src');
    const title = zoomTarget.getAttribute('data-zoom-title') || 'Ecological Field Record';
    const desc = zoomTarget.getAttribute('data-zoom-desc') || 'Biodiversity monitoring observation by David Buyoya.';

    if (lightboxImg) lightboxImg.src = imgSrc;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
      closeLightbox();
    }
  });
}

/* ----------------------------------------------------
   3. TRANSCRIPT & CREDENTIALS MODAL
------------------------------------------------------- */
function initTranscriptModal() {
  const transcriptModal = document.getElementById('transcriptModal');
  if (!transcriptModal) return;

  const modalBody = document.getElementById('transcriptBody');
  const closeBtn = document.getElementById('transcriptClose');

  const TRANSCRIPT_DATA = {
    msc: {
      title: "MSc in Biodiversity Conservation & Natural Resources Management",
      institution: "University of Rwanda, College of Science and Technology (CST)",
      period: "2024 – 2026",
      status: "Ongoing Candidate",
      focus: "Albertine Rift Biodiversity, Terrestrial Arthropod Taxonomy & Ecosystem Restoration",
      details: [
        "Advanced course modules in conservation genetics, population dynamics, landscape ecology, and spatial biodiversity informatics.",
        "UR-CoEB Research Fellow active on national and international research initiatives (UNESCO, IUCN, ARCOS, RFA).",
        "Field thesis research centered on terrestrial macro-invertebrate monitoring and forest restoration effectiveness."
      ]
    },
    bsc: {
      title: "BSc in Biology (Option: Zoology & Conservation)",
      institution: "University of Rwanda, College of Science and Technology",
      period: "2019 – 2023",
      status: "Graduated with Distinction",
      focus: "Zoological Taxonomy, Ecology, Animal Physiology & Field Conservation",
      details: [
        "Elected and served as Biology Department Class Representative across all four undergraduate academic years (2019–2023).",
        "Completed comprehensive training in taxonomic mounting, insect pinning, vegetation sampling, and vertebrate surveys.",
        "Demonstrated working proficiency in scientific writing in English and statistical computing in R."
      ]
    }
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-transcript]');
    if (!btn) return;

    e.preventDefault();
    const type = btn.getAttribute('data-transcript');
    const data = TRANSCRIPT_DATA[type];
    if (!data) return;

    if (modalBody) {
      modalBody.innerHTML = `
        <div style="border-bottom: 2px solid var(--accent-gold); padding-bottom: 12px; margin-bottom: 20px;">
          <span style="background: rgba(17, 56, 89, 0.1); color: var(--secondary); font-weight: 700; font-size: 0.8rem; padding: 4px 10px; border-radius: 12px; text-transform: uppercase;">University of Rwanda Official Record</span>
          <h2 style="font-size: 1.6rem; color: var(--primary); margin: 8px 0 4px;">${data.title}</h2>
          <p style="font-size: 0.95rem; color: var(--text-muted); font-weight: 600;">${data.institution} | ${data.period}</p>
        </div>
        <div style="background: var(--bg-cream); padding: 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid var(--accent-gold);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <strong style="color: var(--primary);">Academic Standing:</strong>
            <span style="background: #e8f5e9; color: #145a32; font-weight: 700; padding: 4px 12px; border-radius: 12px; font-size: 0.92rem;">${data.status}</span>
          </div>
          <div style="color: #334155; font-size: 0.9rem;">
            <strong>Specialization Focus:</strong> <em>"${data.focus}"</em>
          </div>
        </div>
        <h4 style="font-size: 1.1rem; color: var(--primary); margin-bottom: 12px;">Curricular Competencies &amp; Highlights</h4>
        <ul style="list-style: none; padding-left: 0;">
          ${data.details.map(item => `
            <li style="position: relative; padding-left: 24px; margin-bottom: 10px; font-size: 0.92rem; color: #334155; line-height: 1.5;">
              <span style="position: absolute; left: 0; top: 0; color: var(--accent-gold);">🌿</span>
              ${item}
            </li>
          `).join('')}
        </ul>
        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end;">
          <button id="closeModalInner" style="background: var(--secondary); color: white; padding: 8px 20px; border-radius: 20px; font-weight: 600; font-size: 0.85rem;">Close Record</button>
        </div>
      `;

      const innerClose = document.getElementById('closeModalInner');
      if (innerClose) {
        innerClose.addEventListener('click', closeTranscript);
      }
    }

    transcriptModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closeTranscript() {
    transcriptModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeTranscript);
  }

  transcriptModal.addEventListener('click', (e) => {
    if (e.target === transcriptModal) {
      closeTranscript();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && transcriptModal.classList.contains('active')) {
      closeTranscript();
    }
  });
}

/* ----------------------------------------------------
   4. MOBILE NAVIGATION
------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (!toggleBtn || !mainNav) return;

  toggleBtn.addEventListener('click', () => {
    mainNav.classList.toggle('mobile-open');
    toggleBtn.classList.toggle('active');
  });

  const directLinks = mainNav.querySelectorAll('.nav-link');
  directLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        mainNav.classList.remove('mobile-open');
      }
    });
  });
}

/* ----------------------------------------------------
   5. CONTACT FORM HANDLING
------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = form.querySelector('.btn-submit');
  const alertBox = document.getElementById('formAlert');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.querySelector('#contactName').value.trim();
    const email = form.querySelector('#contactEmail').value.trim();
    const subjectInput = form.querySelector('#contactSubject');
    const subject = subjectInput ? subjectInput.value.trim() : '';
    const message = form.querySelector('#contactMessage').value.trim();

    const showAlert = (kind, text) => {
      if (!alertBox) return;
      alertBox.className = `form-alert ${kind}`;
      alertBox.textContent = text;
      alertBox.style.display = 'block';
    };

    if (!name || !email || !message) {
      showAlert('error', 'Please fill out all required fields.');
      return;
    }

    if (submitBtn) {
      submitBtn.textContent = 'Sending message...';
      submitBtn.disabled = true;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Could not send');
      showAlert('success', `Murakoze, ${name}! Your message has been received. David Buyoya will reply to you shortly.`);
      form.reset();
      if (submitBtn) submitBtn.textContent = 'Message Sent!';
    } catch (err) {
      showAlert('error', `Sorry, the message could not be sent (${err.message}). Please email davidbuyoya@gmail.com directly.`);
    } finally {
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = '<span>Submit Message</span> &rarr;';
          submitBtn.disabled = false;
        }
      }, 3000);
    }
  });
}

/* ----------------------------------------------------
   6. BACK TO TOP BUTTON
------------------------------------------------------- */
function initBackToTop() {
  const topBtn = document.getElementById('backToTop');
  if (!topBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      topBtn.classList.add('visible');
    } else {
      topBtn.classList.remove('visible');
    }
  });

  topBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ----------------------------------------------------
   7. SCROLL SPY FOR NAVIGATION
------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  });
}


/* ----------------------------------------------------
   SOCIAL MEDIA ICONS
   Each icon opens David's account in a new tab. An icon only appears once
   its link is filled in under Admin > Profile & Settings > Social media.
------------------------------------------------------- */
const SOCIAL_NETWORKS = [
  { key: 'linkedin', label: 'LinkedIn',
    svg: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-1.95 3.77-1.95 4.03 0 4.77 2.55 4.77 5.86V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.69V21h-4z"/>' },
  { key: 'scholar', label: 'Google Scholar',
    svg: '<path d="M12 3 1 9.5l4 2.36V17c0 1.66 3.13 3.5 7 3.5s7-1.84 7-3.5v-5.14l2-1.18V16h2V9.5zm0 2.3 7.1 4.2L12 13.7 4.9 9.5z"/>' },
  { key: 'orcid', label: 'ORCID',
    svg: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.2 7.1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM7.4 10h1.6v7.4H7.4zm3.2 0h3.1c2.6 0 4 1.7 4 3.7 0 2.2-1.6 3.7-4 3.7h-3.1zm1.6 1.4v4.6h1.4c1.7 0 2.5-1.1 2.5-2.3 0-1.3-.8-2.3-2.5-2.3z"/>' },
  { key: 'researchgate', label: 'ResearchGate',
    svg: '<path d="M3 3h18v18H3zm4.2 4.5V17h1.7v-3.6h1l2.1 3.6h2l-2.4-3.9c1.1-.4 1.7-1.3 1.7-2.4 0-1.9-1.3-3.2-3.3-3.2zm1.7 1.4h1.1c.9 0 1.5.5 1.5 1.4 0 .8-.6 1.4-1.5 1.4H8.9zm6.6-1.6c-1.1 0-1.9.8-1.9 2.1v.9c0 1.3.8 2.1 1.9 2.1 1 0 1.8-.6 1.8-1.9v-.8h-1.8v.8h.9c0 .7-.4 1-.9 1-.6 0-.9-.4-.9-1.2v-.9c0-.8.3-1.2.9-1.2.5 0 .8.3.9.8h.9c-.1-1-.8-1.7-1.8-1.7z"/>' },
  { key: 'x', label: 'X (Twitter)',
    svg: '<path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>' },
  { key: 'facebook', label: 'Facebook',
    svg: '<path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.87.25-1.46 1.5-1.46h1.6V4.36A21 21 0 0 0 14.3 4.2c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/>' },
  { key: 'instagram', label: 'Instagram',
    svg: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-8.97a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 4.6c2.4 0 2.7 0 3.65.05 2.45.11 3.6 1.28 3.7 3.7.05.95.05 1.24.05 3.65s0 2.7-.05 3.65c-.1 2.42-1.24 3.59-3.7 3.7-.95.05-1.24.05-3.65.05s-2.7 0-3.65-.05c-2.46-.11-3.6-1.28-3.7-3.7C4.6 14.7 4.6 14.4 4.6 12s0-2.7.05-3.65c.11-2.43 1.25-3.59 3.7-3.7C9.3 4.6 9.6 4.6 12 4.6zM12 3c-2.44 0-2.75 0-3.71.05-3.27.15-5.09 1.96-5.24 5.24C3 9.25 3 9.56 3 12s0 2.75.05 3.71c.15 3.27 1.97 5.09 5.24 5.24.96.04 1.27.05 3.71.05s2.75 0 3.71-.05c3.27-.15 5.09-1.96 5.24-5.24.04-.96.05-1.27.05-3.71s0-2.75-.05-3.71c-.15-3.27-1.96-5.09-5.24-5.24C14.75 3 14.44 3 12 3z"/>' },
  { key: 'youtube', label: 'YouTube',
    svg: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>' },
  { key: 'whatsapp', label: 'WhatsApp',
    svg: '<path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 5 5.1-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08c0 1.23.9 2.42 1.02 2.58.12.17 1.76 2.69 4.27 3.77 1.59.69 2.2.75 3 .63.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29z"/>' },
  { key: 'email', label: 'Email',
    svg: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.4 2L12 12.3 19.6 7zM4 8.9V17h16V8.9l-8 5.6z"/>' }
];

function socialHref(key, value, profile) {
  value = String(value || '').trim();
  if (key === 'email') {
    const email = value || profile.email || '';
    return /^[^\s@<>"]+@[^\s@<>"]+$/.test(email) ? 'mailto:' + email : '';
  }
  if (key === 'whatsapp') {
    const digits = (value || profile.phone || '').replace(/[^\d]/g, '');
    return digits.length >= 9 ? 'https://wa.me/' + digits : '';
  }
  // Only real web addresses become links (protects against bad input)
  return /^https:\/\/[^\s<>"]+$/i.test(value) ? value : '';
}

function renderSocialLinks(profile) {
  profile = profile || {};
  const containers = document.querySelectorAll('[data-social-links]');
  if (!containers.length) return;

  const items = SOCIAL_NETWORKS.map(net => {
    const href = socialHref(net.key, profile[net.key], profile);
    if (!href) return '';
    const external = href.startsWith('https://');
    const label = net.key === 'email' ? 'Email David' : `David Buyoya on ${net.label}`;
    return `<a class="social-icon" href="${href.replace(/"/g, '&quot;')}"` +
      (external ? ' target="_blank" rel="noopener noreferrer"' : '') +
      ` title="${net.label}" aria-label="${label}" data-track-click="social_${net.key}">` +
      `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${net.svg}</svg></a>`;
  }).join('');

  containers.forEach(c => { c.innerHTML = items; });
}
window.renderSocialLinks = renderSocialLinks;

// Show email + WhatsApp straight away, before the live profile loads
document.addEventListener('DOMContentLoaded', () => {
  renderSocialLinks({
    email: 'davidbuyoya@gmail.com',
    phone: '+250 782 079 199',
    orcid: 'https://orcid.org/0009-0007-4643-2086'
  });
});
