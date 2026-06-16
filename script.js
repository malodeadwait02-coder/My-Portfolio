(function(){
  'use strict';

  // ===== THEME TOGGLE =====
  const html = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if (stored) html.setAttribute('data-theme', stored);

  themeBtn.addEventListener('click', () => {
    const cur = html.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // ===== SCROLL PROGRESS =====
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (winScroll / height) * 100 + '%';
  });

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 80) {
      navbar.style.transform = y > lastScroll ? 'translateY(-100%)' : 'translateY(0)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = y;
  });

  // ===== MOBILE MENU =====
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // ===== INTERSECTION OBSERVER =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        if (entry.target.dataset.observer === 'skills') animateSkills(entry.target);
        if (entry.target.dataset.observer === 'counters') animateCounters(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  // observe timeline items
  document.querySelectorAll('.tl-item').forEach(el => observer.observe(el));

  // ===== SKILL BAR ANIMATION =====
  function animateSkills(container) {
    container.querySelectorAll('.skill-bar-item').forEach(item => {
      const pct = parseInt(item.dataset.pct);
      const fill = item.querySelector('.sk-fill');
      const label = item.querySelector('.sk-pct');
      setTimeout(() => {
        fill.style.width = pct + '%';
        if (label) label.textContent = pct + '%';
      }, 200);
    });
  }

  // Observe skills section
  const skillsSection = document.querySelector('#skills .skills-grid');
  if (skillsSection) {
    skillsSection.dataset.observer = 'skills';
    observer.observe(skillsSection);
  }

  // ===== STAT COUNTERS =====
  function animateCounters(container) {
    container.querySelectorAll('.stat-number[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      let current = 0;
      const step = Math.ceil(target / 40);
      const interval = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(interval); }
        el.textContent = current + (el.dataset.count === '20' ? '+' : el.dataset.count === '15' ? '+' : '');
      }, 40);
    });
  }

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    heroStats.dataset.observer = 'counters';
    observer.observe(heroStats);
  }

  // ===== PROJECT FILTERING =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          card.style.opacity = '0';
          requestAnimationFrame(() => { card.style.opacity = '1'; });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ===== CONTACT FORM =====
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn');
      const orig = btn.textContent;
      btn.textContent = 'Sent ✓';
      btn.style.pointerEvents = 'none';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.pointerEvents = '';
        form.reset();
      }, 2500);
    });
  }

  // ===== SMOOTH REVEAL ON LOAD =====
  document.addEventListener('DOMContentLoaded', () => {
    // Add fade-up to section headers
    document.querySelectorAll('.section-header, .about-grid, .skills-grid, .projects-grid, .casestudy-steps, .blog-grid, .testimonial-grid, .contact-grid, .resume-card').forEach(el => {
      el.classList.add('fade-up');
      observer.observe(el);
    });
    // Also observe project cards individually for filter
    projectCards.forEach(c => { c.style.transition = 'opacity .4s ease'; });
  });

})();
