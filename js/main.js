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
