/* ============================================================
   SIRIKWA HOTEL — PRODUCTION INTERACTIVE SCRIPT
   Vanilla JS · EmailJS Integration · Multi-step Booking
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Config Reference ---------- */
  const CFG = window.SIRIKWA_CONFIG || {};
  const EJ = CFG.emailjs || {};

  /* ---------- Page Loader ----------
     CRITICAL: Do NOT wait for window.load — that waits for ALL images
     and the hero video to download, which can take 10+ seconds on slow
     connections. Hide the loader as soon as the DOM is ready. */
  function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      loader.classList.add('hidden');
      // Remove from DOM after transition to free up resources
      setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 700);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideLoader);
  } else {
    hideLoader();
  }
  // Failsafe: hide loader after 3 seconds no matter what
  setTimeout(hideLoader, 3000);

  /* ---------- DOM Ready ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initEmailJS();
    initTheme();
    initHeader();
    initMobileNav();
    initScrollProgress();
    initReveal();
    initStatsCounter();
    renderRoomsFromConfig();
    renderVenuesFromConfig();
    renderPackagesFromConfig();
    initQuickBooking();
    initBookingModal();
    initRoomFavorites();
    initVirtualTour();
    initGallery();
    initLightbox();
    initWeddingSlider();
    initTestimonials();
    initForm('conferenceForm', 'conference');
    initForm('eventForm', 'wedding');
    initForm('contactForm', 'contact');
    initNewsletter();
    initBackToTop();
    initYear();
    initSmoothNav();
    initParallax();
    initInquiryButtons();
  });

  /* ---------- EmailJS Init ---------- */
  function initEmailJS() {
    if (!EJ.enabled || !window.emailjs) return;
    try {
      emailjs.init({ publicKey: EJ.publicKey });
      console.info('[Sirikwa] EmailJS initialised');
    } catch (e) {
      console.warn('[Sirikwa] EmailJS init failed', e);
    }
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const stored = localStorage.getItem('sirikwa-theme');
    if (stored) {
      html.setAttribute('data-theme', stored);
      updateThemeIcon(stored);
    }
    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme') || 'light';
        const next = current === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('sirikwa-theme', next);
        updateThemeIcon(next);
      });
    }
  }
  function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  /* ---------- Header ---------- */
  function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Nav ---------- */
  function initMobileNav() {
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('navToggle');
    const close = document.getElementById('navClose');
    if (!nav) return;
    const open = () => {
      nav.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
    };
    const closeNav = () => {
      nav.classList.remove('open');
      document.body.style.overflow = '';
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    };
    if (toggle) toggle.addEventListener('click', open);
    if (close) close.addEventListener('click', closeNav);
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
    });
  }

  /* ---------- Scroll Progress ---------- */
  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    const update = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Reveal on Scroll ---------- */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    items.forEach(item => io.observe(item));
  }

  /* ---------- Animated Stats Counter ---------- */
  function initStatsCounter() {
    const nums = document.querySelectorAll('.stat-number');
    if (!nums.length) return;
    const animate = (el) => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 2200;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString('en-US') + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString('en-US') + suffix;
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(n => io.observe(n));
  }

  /* ---------- Render Rooms from Config ---------- */
  function renderRoomsFromConfig() {
    const grid = document.getElementById('roomsGrid');
    if (!grid || !CFG.rooms) return;
    grid.innerHTML = CFG.rooms.map((r, i) => {
      const tagClass = r.id === 'executive' ? 'gold' : (r.id === 'presidential' ? 'gold-dark' : '');
      const featured = r.id === 'presidential' ? 'room-featured' : '';
      const badge = r.id === 'presidential' ? '<span class="room-badge">Most Luxurious</span>' : '';
      return `
        <article class="room-card ${featured} reveal" data-delay="${i}">
          <div class="room-image">
            <img src="${r.image}" alt="${r.name} at Sirikwa Hotel" loading="lazy" />
            <span class="room-tag ${tagClass}">${r.category}</span>
            ${badge}
            <button class="room-fav" aria-label="Add ${r.name} to favourites"><i class="far fa-heart" aria-hidden="true"></i></button>
          </div>
          <div class="room-body">
            <h3 class="room-name">${r.name}</h3>
            <div class="room-meta">
              <span><i class="fas fa-user" aria-hidden="true"></i> ${r.capacity} Guests</span>
              <span><i class="fas fa-bed" aria-hidden="true"></i> ${r.bed}</span>
              <span><i class="fas fa-expand" aria-hidden="true"></i> ${r.size} m²</span>
            </div>
            <ul class="room-amenities">
              ${r.amenities.slice(0, 4).map(a => `<li><i class="fas fa-check" aria-hidden="true"></i> ${a}</li>`).join('')}
            </ul>
            <div class="room-footer">
              <div class="room-price"><span>from</span> <strong>Ksh ${r.price.toLocaleString()}</strong> <span>/night</span></div>
              <div class="room-actions">
                <button class="btn-ghost-sm" data-tour="${r.name}"><i class="fas fa-vr-cardboard" aria-hidden="true"></i> Virtual Tour</button>
                <button class="btn btn-gold-sm" data-open-booking="${r.id}">Book</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
    // Re-init reveal for newly added items
    initReveal();
    initRoomFavorites();
    initVirtualTour();
    initInquiryButtons();
  }

  /* ---------- Render Venues from Config ---------- */
  function renderVenuesFromConfig() {
    const grid = document.getElementById('venuesGrid');
    if (!grid || !CFG.venues) return;
    grid.innerHTML = CFG.venues.map((v, i) => `
      <div class="venue-card glass-dark reveal" data-delay="${i}">
        <div class="venue-image">
          <img src="${v.image}" alt="${v.name}" loading="lazy" />
        </div>
        <div class="venue-body">
          <span class="venue-tag">${v.type}</span>
          <h3>${v.name}</h3>
          <p>Capacity: ${v.capacity} delegates · Layout: ${v.layout}</p>
          <ul class="venue-meta">
            ${v.features.map(f => `<li><i class="fas fa-check" aria-hidden="true"></i> ${f}</li>`).join('')}
          </ul>
        </div>
      </div>`).join('');
    initReveal();
  }

  /* ---------- Render Packages from Config ---------- */
  function renderPackagesFromConfig() {
    const grid = document.getElementById('packagesGrid');
    if (!grid || !CFG.packages) return;
    grid.innerHTML = CFG.packages.map((p, i) => `
      <div class="package-card reveal" data-delay="${i}">
        <div class="package-icon" aria-hidden="true"><i class="fas fa-${p.icon}"></i></div>
        <h3>${p.name}</h3>
        <p>Up to ${p.capacity} guests</p>
        <ul>
          ${p.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>`).join('');
    initReveal();
  }

  /* ---------- Quick Booking (hero section) ---------- */
  function initQuickBooking() {
    const form = document.getElementById('quickBookingForm');
    if (!form) return;
    const today = new Date().toISOString().split('T')[0];
    const checkIn = form.querySelector('#checkIn');
    const checkOut = form.querySelector('#checkOut');
    if (checkIn) checkIn.min = today;
    if (checkOut) {
      checkOut.min = today;
      if (checkIn) {
        checkIn.addEventListener('change', () => {
          checkOut.min = checkIn.value || today;
          if (checkOut.value && checkOut.value < checkOut.min) checkOut.value = checkOut.min;
        });
      }
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ci = checkIn?.value;
      const co = checkOut?.value;
      const guests = form.querySelector('#guests')?.value;
      const room = form.querySelector('#roomType')?.value;
      if (!ci || !co) return showToast('Please select check-in and check-out dates.', 'error');
      if (new Date(co) <= new Date(ci)) return showToast('Check-out must be after check-in.', 'error');

      // Open the full booking modal pre-filled
      openBookingModal({ checkIn: ci, checkOut: co, guests, roomType: room });
    });
  }

  /* ---------- Multi-step Booking Modal ---------- */
  function initBookingModal() {
    const modal = document.getElementById('bookingModal');
    const form = document.getElementById('modalBookingForm');
    if (!modal || !form) return;

    const today = new Date().toISOString().split('T')[0];
    const m_checkIn = form.querySelector('#m_checkIn');
    const m_checkOut = form.querySelector('#m_checkOut');
    if (m_checkIn) m_checkIn.min = today;
    if (m_checkOut) {
      m_checkOut.min = today;
      if (m_checkIn) {
        m_checkIn.addEventListener('change', () => {
          m_checkOut.min = m_checkIn.value || today;
          if (m_checkOut.value && m_checkOut.value < m_checkOut.min) m_checkOut.value = m_checkOut.min;
          updateBookingSummary();
        });
      }
      m_checkOut.addEventListener('change', updateBookingSummary);
    }
    form.querySelector('#m_roomType')?.addEventListener('change', updateBookingSummary);
    form.querySelector('#m_guests')?.addEventListener('change', updateBookingSummary);

    // Open triggers
    document.querySelectorAll('[data-open-booking]').forEach(btn => {
      btn.addEventListener('click', () => openBookingModal({ preselectRoom: btn.dataset.openBooking }));
    });

    // Close triggers
    modal.querySelectorAll('[data-close-booking]').forEach(el => {
      el.addEventListener('click', closeBookingModal);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeBookingModal();
    });

    // Step navigation
    form.querySelectorAll('[data-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.next;
        if (validateStep(currentStep())) goToStep(target);
      });
    });
    form.querySelectorAll('[data-prev]').forEach(btn => {
      btn.addEventListener('click', () => goToStep(btn.dataset.prev));
    });

    // Form submit
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateStep(3)) return;
      await submitBooking(form);
    });

    function currentStep() {
      return parseInt(form.querySelector('.step-pane.active')?.dataset.pane || '1', 10);
    }
    function goToStep(n) {
      form.querySelectorAll('.step-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === String(n)));
      form.querySelectorAll('.booking-step').forEach(s => {
        const sn = parseInt(s.dataset.step, 10);
        s.classList.toggle('active', sn === n);
        s.classList.toggle('completed', sn < n);
      });
      if (n === 3) renderReviewBlock(form);
      const content = modal.querySelector('.booking-modal-content');
      if (content) content.scrollTop = 0;
    }
    function validateStep(step) {
      const pane = form.querySelector(`.step-pane[data-pane="${step}"]`);
      if (!pane) return true;
      let valid = true;
      pane.querySelectorAll('[required]').forEach(input => {
        const ok = validateField(input);
        if (!ok) valid = false;
      });
      if (step === 1) {
        const ci = form.querySelector('#m_checkIn').value;
        const co = form.querySelector('#m_checkOut').value;
        const rt = form.querySelector('#m_roomType').value;
        if (!ci) { showError('checkIn', 'Please select check-in date'); valid = false; }
        if (!co) { showError('checkOut', 'Please select check-out date'); valid = false; }
        if (ci && co && new Date(co) <= new Date(ci)) {
          showError('checkOut', 'Check-out must be after check-in'); valid = false;
        }
        if (!rt) { showError('roomType', 'Please select a room type'); valid = false; }
      }
      return valid;
    }
  }

  function openBookingModal(opts = {}) {
    const modal = document.getElementById('bookingModal');
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Reset to step 1
    const form = document.getElementById('modalBookingForm');
    if (form) {
      form.querySelectorAll('.step-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === '1'));
      form.querySelectorAll('.booking-step').forEach(s => {
        s.classList.toggle('active', s.dataset.step === '1');
        s.classList.remove('completed');
      });
      form.reset();
      // Pre-fill from quick booking
      if (opts.checkIn) form.querySelector('#m_checkIn').value = opts.checkIn;
      if (opts.checkOut) form.querySelector('#m_checkOut').value = opts.checkOut;
      if (opts.guests) form.querySelector('#m_guests').value = opts.guests;
      if (opts.roomType) form.querySelector('#m_roomType').value = opts.roomType;
      else if (opts.preselectRoom && opts.preselectRoom !== 'any') {
        form.querySelector('#m_roomType').value = opts.preselectRoom;
      }
      updateBookingSummary();
    }
  }

  function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function updateBookingSummary() {
    const form = document.getElementById('modalBookingForm');
    const summary = document.getElementById('bookingSummary');
    if (!form || !summary) return;
    const ci = form.querySelector('#m_checkIn')?.value;
    const co = form.querySelector('#m_checkOut')?.value;
    const room = form.querySelector('#m_roomType')?.value;
    if (ci && co && room) {
      const nights = Math.ceil((new Date(co) - new Date(ci)) / (1000 * 60 * 60 * 24));
      const roomData = (CFG.rooms || []).find(r => r.id === room);
      if (roomData && nights > 0) {
        const total = roomData.price * nights;
        summary.classList.remove('empty');
        summary.innerHTML = `<i class="fas fa-info-circle"></i> <strong>${nights} night(s)</strong> × ${roomData.name} = <strong>Ksh ${total.toLocaleString()}</strong>`;
      }
    } else {
      summary.classList.add('empty');
      summary.textContent = 'Select dates and room to see price estimate';
    }
  }

  function renderReviewBlock(form) {
    const block = document.getElementById('reviewBlock');
    if (!block) return;
    const ci = form.querySelector('#m_checkIn')?.value;
    const co = form.querySelector('#m_checkOut')?.value;
    const guests = form.querySelector('#m_guests')?.value;
    const roomId = form.querySelector('#m_roomType')?.value;
    const name = form.querySelector('#m_name')?.value;
    const email = form.querySelector('#m_email')?.value;
    const phone = form.querySelector('#m_phone')?.value;
    const country = form.querySelector('#m_country')?.value;
    const requests = form.querySelector('#m_requests')?.value;
    const room = (CFG.rooms || []).find(r => r.id === roomId);
    if (!room) return;
    const nights = Math.ceil((new Date(co) - new Date(ci)) / (1000 * 60 * 60 * 24));
    const subtotal = room.price * nights;
    const taxes = Math.round(subtotal * 0.16);
    const total = subtotal + taxes;
    block.innerHTML = `
      <h4>Review Your Reservation</h4>
      <div class="review-row"><span>Guest</span><span>${name || '-'}</span></div>
      <div class="review-row"><span>Email</span><span>${email || '-'}</span></div>
      <div class="review-row"><span>Phone</span><span>${phone || '-'}</span></div>
      <div class="review-row"><span>Country</span><span>${country || '-'}</span></div>
      <div class="review-row"><span>Room</span><span>${room.name}</span></div>
      <div class="review-row"><span>Check-in</span><span>${ci || '-'}</span></div>
      <div class="review-row"><span>Check-out</span><span>${co || '-'}</span></div>
      <div class="review-row"><span>Guests</span><span>${guests || '-'}</span></div>
      <div class="review-row"><span>Nights</span><span>${nights}</span></div>
      ${requests ? `<div class="review-row"><span>Special Requests</span><span>${requests}</span></div>` : ''}
      <div class="review-row"><span>Rate / night</span><span>Ksh ${room.price.toLocaleString()}</span></div>
      <div class="review-row"><span>Subtotal</span><span>Ksh ${subtotal.toLocaleString()}</span></div>
      <div class="review-row"><span>VAT (16%)</span><span>Ksh ${taxes.toLocaleString()}</span></div>
      <div class="review-row review-total"><span>Total</span><span>Ksh ${total.toLocaleString()}</span></div>
    `;
  }

  async function submitBooking(form) {
    const btn = form.querySelector('button[type="submit"]');
    setLoading(btn, true);

    // Honeypot check
    if (form.querySelector('[name="company_website"]')?.value) {
      showToast('Spam detected.', 'error');
      setLoading(btn, false);
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const room = (CFG.rooms || []).find(r => r.id === data.roomType);
    const nights = Math.ceil((new Date(data.checkOut) - new Date(data.checkIn)) / (1000 * 60 * 60 * 24));
    const subtotal = room ? room.price * nights : 0;
    const taxes = Math.round(subtotal * 0.16);
    const total = subtotal + taxes;

    const payload = {
      hotel_name: CFG.hotel?.name || 'Sirikwa Hotel',
      to_email: CFG.contact?.reservationsEmail || 'reservations@sirikwahotel.com',
      guest_name: data.name,
      guest_email: data.email,
      guest_phone: data.phone,
      guest_country: data.country || '',
      check_in: data.checkIn,
      check_out: data.checkOut,
      guests: data.guests,
      room_type: room?.name || data.roomType,
      nights: String(nights),
      rate_per_night: `Ksh ${room?.price.toLocaleString() || ''}`,
      subtotal: `Ksh ${subtotal.toLocaleString()}`,
      taxes: `Ksh ${taxes.toLocaleString()}`,
      total: `Ksh ${total.toLocaleString()}`,
      special_requests: data.requests || 'None',
      submitted_at: new Date().toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }),
    };

    try {
      if (EJ.enabled && window.emailjs) {
        await emailjs.send(EJ.serviceId, EJ.templates.booking, payload);
      } else {
        // Demo mode — simulate network delay
        await new Promise(r => setTimeout(r, 1200));
        console.info('[Sirikwa] Booking submitted (demo mode):', payload);
      }
      showToast(`Reservation confirmed! A confirmation email has been sent to ${data.email}. Our team will contact you within 2 hours.`, 'success');
      setTimeout(() => {
        closeBookingModal();
        form.reset();
      }, 1500);
    } catch (err) {
      console.error('[Sirikwa] Booking error:', err);
      showToast('Sorry, we could not submit your booking. Please call us on +254 728 680 000.', 'error');
    } finally {
      setLoading(btn, false);
    }
  }

  /* ---------- Generic Form Handler ---------- */
  function initForm(formId, type) {
    const form = document.getElementById(formId);
    if (!form) return;

    // Real-time validation
    form.querySelectorAll('[required]').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(input => {
        if (!validateField(input)) valid = false;
      });
      if (!valid) {
        showToast('Please correct the highlighted fields.', 'error');
        return;
      }

      // Honeypot
      if (form.querySelector('[name="company_website"]')?.value) {
        showToast('Spam detected.', 'error');
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      setLoading(btn, true);

      const data = Object.fromEntries(new FormData(form));
      const payload = {
        hotel_name: CFG.hotel?.name || 'Sirikwa Hotel',
        to_email: CFG.contact?.reservationsEmail || 'reservations@sirikwahotel.com',
        form_type: type,
        submitted_at: new Date().toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }),
        ...data,
      };

      try {
        if (EJ.enabled && window.emailjs) {
          const templateKey = { conference: 'conference', wedding: 'wedding', contact: 'contact' }[type];
          await emailjs.send(EJ.serviceId, EJ.templates[templateKey], payload);
        } else {
          await new Promise(r => setTimeout(r, 1200));
          console.info(`[Sirikwa] ${type} form submitted (demo mode):`, payload);
        }
        const messages = {
          conference: 'Conference inquiry received! Our events team will respond within 24 hours.',
          wedding: 'Event inquiry received! Our wedding team will craft a bespoke proposal for you shortly.',
          contact: 'Message sent! We will respond within a few hours.',
        };
        showToast(messages[type] || 'Form submitted successfully!', 'success');
        form.reset();
        form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
        form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
      } catch (err) {
        console.error(`[Sirikwa] ${type} form error:`, err);
        showToast('Sorry, we could not submit your inquiry. Please call +254 728 680 000.', 'error');
      } finally {
        setLoading(btn, false);
      }
    });
  }

  /* ---------- Field Validation ---------- */
  function validateField(input) {
    if (!input || !input.name) return true;
    const value = (input.value || '').trim();
    let ok = true;
    let msg = '';

    if (input.hasAttribute('required') && !value) {
      ok = false;
      msg = 'This field is required';
    } else if (value) {
      if (input.type === 'email') {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(value)) { ok = false; msg = 'Please enter a valid email address'; }
      } else if (input.type === 'tel') {
        const digits = value.replace(/[^\d+]/g, '');
        if (digits.length < 9) { ok = false; msg = 'Please enter a valid phone number'; }
      } else if (input.type === 'date') {
        if (input.name === 'checkOut') {
          const ci = input.form?.querySelector('[name="checkIn"], #m_checkIn')?.value;
          if (ci && new Date(value) <= new Date(ci)) {
            ok = false; msg = 'Check-out must be after check-in';
          }
        }
        if (ok && input.name === 'eventDate') {
          const today = new Date(); today.setHours(0,0,0,0);
          if (new Date(value) < today) { ok = false; msg = 'Date cannot be in the past'; }
        }
      } else if (input.type === 'number') {
        if (parseInt(value, 10) < 1) { ok = false; msg = 'Please enter a valid number'; }
      }
    }

    input.classList.toggle('invalid', !ok);
    showError(input.name, ok ? '' : msg);
    return ok;
  }

  function showError(name, msg) {
    const err = document.querySelector(`.form-error[data-for="${name}"]`);
    if (err) err.textContent = msg;
  }

  function setLoading(btn, loading) {
    if (!btn) return;
    btn.classList.toggle('loading', loading);
    btn.disabled = loading;
  }

  /* ---------- Newsletter ---------- */
  function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input.value.trim();
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }
      const btn = form.querySelector('button');
      setLoading(btn, true);
      try {
        if (EJ.enabled && window.emailjs) {
          await emailjs.send(EJ.serviceId, EJ.templates.newsletter, {
            hotel_name: CFG.hotel?.name,
            to_email: CFG.contact?.reservationsEmail,
            subscriber_email: email,
            submitted_at: new Date().toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }),
          });
        } else {
          await new Promise(r => setTimeout(r, 800));
        }
        showToast(`Subscribed! Welcome to the Sirikwa Hotel family.`, 'success');
        form.reset();
      } catch (err) {
        showToast('Subscription failed. Please try again.', 'error');
      } finally {
        setLoading(btn, false);
      }
    });
  }

  /* ---------- Inquiry Buttons (data-open-inquiry) ---------- */
  function initInquiryButtons() {
    document.querySelectorAll('[data-open-inquiry]').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.openInquiry;
        const target = document.getElementById('contact');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => {
            const subject = document.querySelector('#contactForm [name="subject"]');
            if (subject) {
              const map = {
                dining: 'Restaurant Booking',
                room: 'Room Reservation',
                conference: 'Conference Inquiry',
                wedding: 'Wedding & Events',
              };
              if (map[type]) subject.value = map[type];
            }
          }, 600);
        }
      });
    });
  }

  /* ---------- Room Favourites ---------- */
  function initRoomFavorites() {
    document.querySelectorAll('.room-fav').forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('active');
        const icon = btn.querySelector('i');
        if (icon) { icon.classList.toggle('far'); icon.classList.toggle('fas'); }
        showToast(btn.classList.contains('active') ? 'Added to favourites' : 'Removed from favourites');
      });
    });
  }

  /* ---------- Virtual Tour ---------- */
  function initVirtualTour() {
    const modal = document.getElementById('tourModal');
    const tourImg = document.getElementById('tourImage');
    const tourTitle = document.getElementById('tourTitle');
    const closeBtn = document.getElementById('tourClose');
    if (!modal) return;
    const tourImages = {
      'Standard Room': 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
      'Deluxe Room': 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80',
      'Executive Suite': 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
      'Family Suite': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80',
      'Presidential Suite': 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80'
    };
    document.querySelectorAll('[data-tour]').forEach(btn => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        const name = btn.dataset.tour;
        tourImg.src = tourImages[name] || '';
        tourTitle.textContent = name;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
    const close = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) close();
    });
  }

  /* ---------- Gallery Filter ---------- */
  function initGallery() {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.masonry-item');
    if (!buttons.length) return;
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        items.forEach(item => {
          const cat = item.dataset.category;
          if (filter === 'all' || cat === filter) {
            item.style.display = '';
            item.style.animation = 'fadeIn 0.5s ease';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbClose = document.getElementById('lightboxClose');
    const lbPrev = document.getElementById('lightboxPrev');
    const lbNext = document.getElementById('lightboxNext');
    const lbFs = document.getElementById('lightboxFullscreen');
    if (!lb) return;
    let images = [];
    let index = 0;
    const update = () => { if (images[index]) lbImg.src = images[index].src; };
    const open = (i) => {
      images = Array.from(document.querySelectorAll('.masonry-item'))
        .filter(item => item.style.display !== 'none')
        .map(item => item.querySelector('img'));
      index = Math.min(i, images.length - 1);
      update();
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    const next = () => { index = (index + 1) % images.length; update(); };
    const prev = () => { index = (index - 1 + images.length) % images.length; update(); };
    document.querySelectorAll('.masonry-item').forEach((item, i) => {
      item.addEventListener('click', () => open(i));
    });
    if (lbClose) lbClose.addEventListener('click', close);
    if (lbNext) lbNext.addEventListener('click', next);
    if (lbPrev) lbPrev.addEventListener('click', prev);
    if (lbFs) lbFs.addEventListener('click', () => {
      if (!document.fullscreenElement) lb.requestFullscreen?.();
      else document.exitFullscreen?.();
    });
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });
  }

  /* ---------- Wedding Slider ---------- */
  function initWeddingSlider() {
    const track = document.getElementById('weddingSlider');
    const prev = document.getElementById('wprev');
    const next = document.getElementById('wnext');
    if (!track) return;
    const slides = track.children.length;
    let index = 0, timer;
    const go = (i) => { index = (i + slides) % slides; track.style.transform = `translateX(-${index * 100}%)`; };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 5000); };
    if (prev) prev.addEventListener('click', () => { go(index - 1); auto(); });
    if (next) next.addEventListener('click', () => { go(index + 1); auto(); });
    track.parentElement.addEventListener('mouseenter', () => clearInterval(timer));
    track.parentElement.addEventListener('mouseleave', auto);
    auto();
  }

  /* ---------- Testimonials ---------- */
  function initTestimonials() {
    const track = document.getElementById('testimonialTrack');
    const prev = document.getElementById('tPrev');
    const next = document.getElementById('tNext');
    const dotsWrap = document.getElementById('testimonialDots');
    if (!track) return;
    const slides = Array.from(track.children);
    let index = 0, timer;
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
      dot.setAttribute('role', 'tab');
      dot.addEventListener('click', () => { go(i); resetAuto(); });
      dotsWrap.appendChild(dot);
    });
    const go = (i) => {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dotsWrap.querySelectorAll('.dot').forEach((d, di) => d.classList.toggle('active', di === index));
    };
    const auto = () => { timer = setInterval(() => go(index + 1), 6000); };
    const resetAuto = () => { clearInterval(timer); auto(); };
    if (prev) prev.addEventListener('click', () => { go(index - 1); resetAuto(); });
    if (next) next.addEventListener('click', () => { go(index + 1); resetAuto(); });
    track.parentElement.addEventListener('mouseenter', () => clearInterval(timer));
    track.parentElement.addEventListener('mouseleave', auto);
    auto();
  }

  /* ---------- Back to Top ---------- */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function initYear() {
    const el = document.getElementById('currentYear');
    if (el) el.textContent = new Date().getFullYear();
  }

  function initSmoothNav() {
    const links = document.querySelectorAll('.nav-link');
    const sections = Array.from(links).map(l => {
      const id = l.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
        }
      });
    }, { threshold: 0.3, rootMargin: '-30% 0px -50% 0px' });
    sections.forEach(s => { if (s) io.observe(s); });
  }

  function initParallax() {
    const bg = document.querySelector('.parallax-bg');
    if (!bg) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    window.addEventListener('scroll', () => {
      const section = bg.parentElement;
      const rect = section.getBoundingClientRect();
      const offset = rect.top * 0.4;
      bg.style.transform = `translateY(${offset * -0.2}px)`;
    }, { passive: true });
  }

  /* ---------- Toast ---------- */
  function showToast(message, type) {
    const toast = document.getElementById('toast');
    if (!toast) { alert(message); return; }
    toast.textContent = message;
    toast.style.borderLeftColor = type === 'error' ? '#e74c3c' : 'var(--gold)';
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 5000);
  }

  window.SirikwaToast = showToast;
})();
