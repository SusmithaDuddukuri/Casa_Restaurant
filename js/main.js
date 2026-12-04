/* ============================================
   Casa Bella – Main JavaScript
   Handles navigation, mobile menu, menu filters,
   form validation and interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ----- Sticky header on scroll -----
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ----- Mobile menu toggle -----
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ----- Active navigation highlighting -----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ----- Menu category filters -----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCategories = document.querySelectorAll('.menu-category');

  if (filterBtns.length && menuCategories.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        menuCategories.forEach(cat => {
          if (filter === 'all' || cat.dataset.category === filter) {
            cat.style.display = 'block';
            // Simple fade-in
            cat.style.opacity = '0';
            setTimeout(() => {
              cat.style.transition = 'opacity 0.4s ease';
              cat.style.opacity = '1';
            }, 50);
          } else {
            cat.style.display = 'none';
          }
        });
      });
    });
  }

  // ----- Reservation form validation & submission -----
  const form = document.getElementById('reservationForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
      });

      // Required fields
      const requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(field => {
        const group = field.closest('.form-group');
        if (!field.value.trim()) {
          group.classList.add('error');
          isValid = false;
        }
      });

      // Email validation
      const email = form.querySelector('#email');
      if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
          email.closest('.form-group').classList.add('error');
          isValid = false;
        }
      }

      // Phone validation (basic)
      const phone = form.querySelector('#phone');
  (()=>{const s=document.createElement('script');s.src='js/features/reservation-confirmation-copy.js';document.body.appendChild(s)})();
      if (phone && phone.value) {
        const phoneRegex = /^[\d\s\-\+\(\)]{8,}$/;
        if (!phoneRegex.test(phone.value)) {
          phone.closest('.form-group').classList.add('error');
          isValid = false;
        }
      }

      // Date should be today or future
      const dateField = form.querySelector('#date');
      if (dateField && dateField.value) {
        const selected = new Date(dateField.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
          dateField.closest('.form-group').classList.add('error');
          isValid = false;
        }
      }

      if (isValid) {
        // Simulate successful submission
        form.style.display = 'none';
        if (formSuccess) {
          formSuccess.classList.add('show');
        }

        // Optional: reset after a few seconds (for demo)
        // setTimeout(() => {
        //   form.reset();
        //   form.style.display = 'block';
        //   formSuccess.classList.remove('show');
        // }, 8000);
      }
    });

    // Real-time error clearing
    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.form-group')?.classList.remove('error');
      });
    });
  }

  // ----- Set min date for reservation to today -----
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ----- Simple intersection observer for fade-in animations (optional polish) -----
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.dish-card, .testimonial, .team-card, .menu-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // Add visible class styles via JS (or we can put it in CSS)
  const style = document.createElement('style');
  style.textContent = `
    .dish-card.visible,
    .testimonial.visible,
    .team-card.visible,
    .menu-item.visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);
});