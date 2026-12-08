document.addEventListener('DOMContentLoaded', () => {
  // 1. Hero 3-Image Slider (Auto-play, Arrows, Dots, Touch Swipe)
  const heroSlider = document.getElementById('heroSlider');
  const heroSlidesTrack = document.getElementById('heroSlides');
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.slider-dot'));
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let currentSlide = 0;
  let sliderTimer = null;

  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    if (heroSlidesTrack) {
      heroSlidesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlide);
    });
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  function stopAutoSlide() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide || 0);
      goToSlide(idx);
      startAutoSlide();
    });
  });

  if (heroSlider) {
    heroSlider.addEventListener('mouseenter', stopAutoSlide);
    heroSlider.addEventListener('mouseleave', startAutoSlide);

    let touchStartX = 0;
    heroSlider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      stopAutoSlide();
    }, { passive: true });

    heroSlider.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
      }
      startAutoSlide();
    }, { passive: true });
  }

  startAutoSlide();

  // 2. Sticky Header Shadow & Active Nav Highlight
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', window.scrollY > 16);
    }
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec, idx) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach((l) => l.classList.remove('active'));
        navLinks[idx].classList.add('active');
      }
    });
  }, { passive: true });

  // 3. Mobile Drawer Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));

  function openDrawer() {
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileDrawerBackdrop.hidden = false;
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawerBackdrop.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (mobileDrawerBackdrop) mobileDrawerBackdrop.addEventListener('click', closeDrawer);
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  // 4. EV Scooty Filter Tabs
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const modelCards = Array.from(document.querySelectorAll('.model-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      modelCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // 5. Fuel vs EV Savings Calculator
  const dailyKmRange = document.getElementById('dailyKmRange');
  const dailyKmValue = document.getElementById('dailyKmValue');
  const yearlySavingsEl = document.getElementById('yearlySavings');
  const monthlySavingsEl = document.getElementById('monthlySavings');
  const threeYearSavingsEl = document.getElementById('threeYearSavings');
  const co2SavedEl = document.getElementById('co2Saved');

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function updateSavings() {
    if (!dailyKmRange) return;
    const kmPerDay = Number(dailyKmRange.value);
    const petrolCostPerKm = 2.30;
    const evCostPerKm = 0.18;
    const netSavingPerKm = petrolCostPerKm - evCostPerKm;

    const yearly = kmPerDay * 365 * netSavingPerKm;
    const monthly = yearly / 12;
    const threeYear = yearly * 3;
    const co2Kg = Math.round(kmPerDay * 365 * 0.07);

    dailyKmValue.textContent = kmPerDay;
    yearlySavingsEl.textContent = formatINR(yearly);
    monthlySavingsEl.textContent = formatINR(monthly);
    threeYearSavingsEl.textContent = formatINR(threeYear);
    co2SavedEl.textContent = `${co2Kg.toLocaleString('en-IN')} kg`;
  }

  if (dailyKmRange) {
    dailyKmRange.addEventListener('input', updateSavings);
    updateSavings();
  }

  // 6. Scroll Reveal Animations
  const revealItems = Array.from(document.querySelectorAll('.reveal-up'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // 7. Test Ride Booking Modal
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const modalModelInput = document.getElementById('mModel');
  const openBookingBtns = Array.from(document.querySelectorAll('.open-booking-btn'));

  function openModal(modelName) {
    closeDrawer();
    if (modalModelInput && modelName) {
      modalModelInput.value = modelName;
    }
    bookingModal.hidden = false;
  }

  function closeModal() {
    bookingModal.hidden = true;
  }

  openBookingBtns.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.model || 'Any EV Scooty'));
  });

  if (closeBookingModal) closeBookingModal.addEventListener('click', closeModal);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeModal();
    });
  }

  // 8. Gallery Lightbox
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activeGalleryIndex = 0;

  function showLightbox(index) {
    if (!galleryItems.length) return;
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    lightboxImg.src = item.dataset.full;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightboxModal.hidden = false;
  }

  function hideLightbox() {
    lightboxModal.hidden = true;
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => showLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', hideLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightbox(activeGalleryIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightbox(activeGalleryIndex + 1));
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) hideLightbox();
    });
  }

  // Global Escape & Arrow Key Handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
      hideLightbox();
    }
    if (!lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') showLightbox(activeGalleryIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(activeGalleryIndex + 1);
    }
  });

  // 9. Form Submissions & Toast
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  }

  function handleEnquirySubmit(form, isModal) {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[name="name"]');
      const phoneInput = form.querySelector('input[name="phone"]');
      const modelField = form.querySelector('[name="model"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';

      if (name.length < 2) {
        showToast('Please enter your name.');
        nameInput?.focus();
        return;
      }
      if (!/^[0-9+\s-]{10,15}$/.test(phone)) {
        showToast('Please enter a valid 10-digit mobile number.');
        phoneInput?.focus();
        return;
      }

      const chosenModel = modelField ? modelField.value : 'EV Scooty';
      showToast(`Thank you, ${name}! Test ride request for ${chosenModel} received. We'll call ${phone} shortly.`);
      form.reset();
      if (isModal) closeModal();
    });
  }

  handleEnquirySubmit(document.getElementById('contactForm'), false);
  handleEnquirySubmit(document.getElementById('modalBookingForm'), true);

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
