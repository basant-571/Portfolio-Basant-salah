/**
 * Basant Salah Portfolio — Main JavaScript
 * Handles animations, theme toggle, navigation, and interactions
 */

(function () {
  'use strict';

  /* --- Data --- */
  const UX_SKILLS = [
    { name: 'User Research', level: 92 },
    { name: 'User Personas', level: 90 },
    { name: 'Empathy Mapping', level: 88 },
    { name: 'Information Architecture', level: 91 },
    { name: 'User Flow Design', level: 93 },
    { name: 'Wireframing', level: 95 },
    { name: 'Low-Fidelity Prototyping', level: 90 },
    { name: 'High-Fidelity Prototyping', level: 94 },
    { name: 'Interaction Design', level: 92 },
    { name: 'Visual Design', level: 93 },
    { name: 'Usability Testing', level: 87 },
    { name: 'Accessibility Design', level: 85 },
    { name: 'Design Systems', level: 89 },
    { name: 'Responsive Design', level: 94 },
    { name: 'UX Writing', level: 86 }
  ];

  const TECH_SKILLS = [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 93 },
    { name: 'JavaScript', level: 88 },
    { name: 'Python', level: 82 },
    { name: 'Object-Oriented Programming (OOP)', level: 85 },
    { name: 'Flutter Mobile Development', level: 78 },
    { name: 'Frontend Development', level: 90 },
    { name: 'Web Design', level: 94 }
  ];

  const SERVICES = [
    { name: 'UX Research', icon: 'search' },
    { name: 'User Persona Creation', icon: 'users' },
    { name: 'Information Architecture', icon: 'sitemap' },
    { name: 'User Flow Design', icon: 'flow' },
    { name: 'Wireframing', icon: 'wireframe' },
    { name: 'Interactive Prototyping', icon: 'prototype' },
    { name: 'UI Design', icon: 'palette' },
    { name: 'Mobile App Design', icon: 'mobile' },
    { name: 'Web Application Design', icon: 'web' },
    { name: 'Design Systems', icon: 'grid' },
    { name: 'Usability Testing', icon: 'test' },
    { name: 'Responsive Design', icon: 'responsive' },
    { name: 'Dashboard Design', icon: 'dashboard' },
    { name: 'Landing Page Design', icon: 'landing' },
    { name: 'Frontend Development', icon: 'code' }
  ];

  const TYPING_PHRASES = [
    'UI/UX Designer',
    'Frontend Developer',
    'Computer Science Researcher'
  ];

  const SERVICE_ICONS = {
    search: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    users: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    sitemap: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    flow: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    wireframe: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    prototype: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    palette: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    mobile: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    web: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    grid: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    test: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    responsive: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    dashboard: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    landing: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    code: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  };

  /* --- DOM Elements --- */
  const loader = document.getElementById('loader');
  const cursorDot = document.getElementById('cursorDot');
  const cursorOutline = document.getElementById('cursorOutline');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const scrollProgress = document.getElementById('scrollProgress');
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const themeToggle = document.getElementById('themeToggle');
  const typingText = document.getElementById('typingText');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const particlesContainer = document.getElementById('particles');
  const uxSkillsContainer = document.getElementById('uxSkills');
  const techSkillsContainer = document.getElementById('techSkills');
  const servicesGrid = document.getElementById('servicesGrid');

  let lastScrollY = 0;
  let ticking = false;

  /* --- Loading Screen --- */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        initRevealAnimations();
      }, 2000);
    });
  }

  /* --- Theme Toggle --- */
  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  /* --- Custom Cursor --- */
  function initCursor() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateOutline() {
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;
      cursorOutline.style.left = outlineX + 'px';
      cursorOutline.style.top = outlineY + 'px';
      requestAnimationFrame(animateOutline);
    }
    animateOutline();

    const hoverTargets = document.querySelectorAll('a, button, .project-card, .service-card, .glass-card, input, textarea');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
    });
  }

  /* --- Particles --- */
  function initParticles() {
    const count = window.innerWidth < 768 ? 20 : 40;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (8 + Math.random() * 12) + 's';
      particle.style.animationDelay = Math.random() * 10 + 's';
      particle.style.width = particle.style.height = (2 + Math.random() * 4) + 'px';
      particlesContainer.appendChild(particle);
    }
  }

  /* --- Scroll Handlers --- */
  function updateScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    scrollProgressBar.style.width = progress + '%';
    scrollProgress.setAttribute('aria-valuenow', Math.round(progress));

    header.classList.toggle('scrolled', scrollY > 50);

    if (scrollY > 300) {
      header.classList.toggle('hidden', scrollY > lastScrollY && scrollY > 400);
    } else {
      header.classList.remove('hidden');
    }

    backToTop.classList.toggle('visible', scrollY > 500);

    lastScrollY = scrollY;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }

  /* --- Active Nav Link --- */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
      const scrollPos = window.scrollY + 120;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });
    highlightNav();
  }

  /* --- Mobile Navigation --- */
  function initMobileNav() {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Typing Animation --- */
  function initTyping() {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = TYPING_PHRASES[phraseIndex];

      if (isDeleting) {
        typingText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === current.length) {
        delay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
        delay = 500;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* --- Scroll Reveal --- */
  function initRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* --- Counter Animation --- */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  /* --- Skill Bars --- */
  function renderSkills(container, skills) {
    container.innerHTML = skills
      .map(
        (skill) => `
        <div class="skill-card reveal">
          <div class="skill-header">
            <span class="skill-name">${skill.name}</span>
            <span class="skill-percent">${skill.level}%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-progress" data-level="${skill.level}"></div>
          </div>
        </div>`
      )
      .join('');
  }

  function initSkillBars() {
    renderSkills(uxSkillsContainer, UX_SKILLS);
    renderSkills(techSkillsContainer, TECH_SKILLS);

    const bars = document.querySelectorAll('.skill-progress');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const level = entry.target.getAttribute('data-level');
            entry.target.style.width = level + '%';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    bars.forEach((bar) => observer.observe(bar));

    document.querySelectorAll('.skills-grid .reveal').forEach((el) => {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealObserver.observe(el);
    });
  }

  /* --- Services Grid --- */
  function initServices() {
    servicesGrid.innerHTML = SERVICES.map(
      (service, i) => `
      <div class="service-card reveal" style="transition-delay: ${(i % 5) * 0.05}s">
        <div class="service-icon">${SERVICE_ICONS[service.icon]}</div>
        <span class="service-name">${service.name}</span>
      </div>`
    ).join('');

    const cards = servicesGrid.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((card) => observer.observe(card));
  }

  /* --- Parallax --- */
  function initParallax() {
    const shapes = document.querySelectorAll('.shape');
    const heroVisual = document.querySelector('.hero-visual');

    window.addEventListener(
      'scroll',
      () => {
        const scrollY = window.scrollY;

        shapes.forEach((shape, i) => {
          const speed = 0.03 + i * 0.01;
          shape.style.transform = `translateY(${scrollY * speed}px)`;
        });

        if (heroVisual && scrollY < window.innerHeight) {
          heroVisual.style.transform = `translateY(${scrollY * 0.15}px)`;
        }
      },
      { passive: true }
    );
  }

  /* --- Back to Top --- */
  function initBackToTop() {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Contact Form --- */
  function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      formStatus.className = 'form-status';
      formStatus.textContent = '';

      if (!name || !email || !subject || !message) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill in all fields.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      const mailtoLink = `mailto:basantsalah610@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`;

      window.location.href = mailtoLink;

      formStatus.className = 'form-status success';
      formStatus.textContent = 'Opening your email client... Thank you for reaching out!';
      contactForm.reset();
    });
  }

  /* --- Smooth Section Transitions --- */
  function initSmoothNav() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* --- Initialize --- */
  function init() {
    initLoader();
    initTheme();
    initCursor();
    initParticles();
    initTyping();
    initSkillBars();
    initServices();
    initActiveNav();
    initMobileNav();
    initCounters();
    initParallax();
    initBackToTop();
    initContactForm();
    initSmoothNav();

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
