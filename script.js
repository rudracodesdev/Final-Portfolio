/* ==========================================================================
   RUDRA PRATAP JENA — INTERACTIVE PORTFOLIO ENGINE (script.js)
   Features:
   1. Live Interactive Neural Particle Canvas
   2. Scroll-Linked Home/About Fade & Branch SVG Drawing
   3. Kinetic Role Typewriter & Animated Metric Counters
   4. 3D Magnetic Tilt Cards & Spotlight Tracking
   5. Project Deep-Dive Modal & Certificate Lightbox Viewer
   6. Portrait Upload Preview & Interactive Contact Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initCursorSpotlight();
  initNavigation();
  initRoleTypewriter();
  initScrollEffects();
  initCounters();
  initTiltCards();
  initAvatarUploader();
  initProjectModal();
  initCertificateLightbox();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. LIVE INTERACTIVE NEURAL PARTICLE CANVAS
   -------------------------------------------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null, radius: 140 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  });

  let particles = [];
  function createParticles() {
    const count = Math.min(75, Math.floor((width * height) / 17000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        size: Math.random() * 2 + 1
      });
    }
  }

  createParticles();

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Subtle mouse repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x += (dx / dist) * force * 1.8;
          p.y += (dy / dist) * force * 1.8;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(129, 140, 248, 0.55)';
      ctx.fill();

      // Connect nearby nodes
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. AMBIENT CURSOR SPOTLIGHT
   -------------------------------------------------------------------------- */
function initCursorSpotlight() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

/* --------------------------------------------------------------------------
   3. NAVBAR & MOBILE DRAWER
   -------------------------------------------------------------------------- */
function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   4. KINETIC ROLE TYPEWRITER
   -------------------------------------------------------------------------- */
function initRoleTypewriter() {
  const el = document.getElementById('typedRole');
  if (!el) return;

  const roles = [
    'Full-Stack Web Developer',
    'AI Application Builder',
    'Odisha State Hackathon Winner',
    'TypeScript & Python Engineer'
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
    }

    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  }

  setTimeout(tick, 1600);
}

/* --------------------------------------------------------------------------
   5. SCROLL-LINKED HOME FADE, BRANCH DRAWING & REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const homeSection = document.getElementById('home');
  const homeStage = document.getElementById('homeStage');
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  // IntersectionObserver for reveal elements & SVG branches
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible', 'drawn');
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll('.reveal-up, .branch-bridge').forEach((el) => observer.observe(el));

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Top scroll progress bar
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollY / docHeight) * 100}%`;
    }

    // Navbar scrolled styling
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 30);
    }

    // Smooth Home/About fade-out as user scrolls into the Projects branch
    if (homeSection && homeStage) {
      const heroHeight = homeSection.offsetHeight || 720;
      const progress = Math.min(Math.max(scrollY / (heroHeight * 0.85), 0), 1);
      const opacity = Math.max(1 - progress * 0.92, 0.08);
      const translateY = progress * -36;
      const scale = 1 - progress * 0.04;

      homeStage.style.opacity = opacity.toFixed(3);
      homeStage.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }

    // Active navigation link highlight
    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 180;
      if (scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   6. ANIMATED STAT COUNTERS
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.metric-value[data-target]');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 25));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = String(target);
        clearInterval(timer);
      } else {
        counter.textContent = String(current);
      }
    }, 55);
  });
}

/* --------------------------------------------------------------------------
   7. 3D MAGNETIC CARD TILT & RADIAL SPOTLIGHT
   -------------------------------------------------------------------------- */
function initTiltCards() {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const rotateY = ((x / rect.width) - 0.5) * 7;
      const rotateX = ((y / rect.height) - 0.5) * -7;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

/* --------------------------------------------------------------------------
   8. OPTIONAL PORTRAIT PHOTO UPLOADER (WITH LOCALSTORAGE PERSISTENCE)
   -------------------------------------------------------------------------- */
function initAvatarUploader() {
  const input = document.getElementById('avatarUpload');
  const img = document.getElementById('profileImage');
  const monogram = document.getElementById('avatarMonogram');
  if (!input || !img || !monogram) return;

  const saved = localStorage.getItem('rudra_portfolio_avatar');
  if (saved) {
    img.src = saved;
    img.classList.remove('hidden');
    monogram.classList.add('hidden');
  }

  input.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      img.src = dataUrl;
      img.classList.remove('hidden');
      monogram.classList.add('hidden');
      try {
        localStorage.setItem('rudra_portfolio_avatar', dataUrl);
      } catch (_) {
        // Ignore storage quota errors for very large images
      }
      showToast('Portrait photo updated!');
    };
    reader.readAsDataURL(file);
  });
}

/* --------------------------------------------------------------------------
   9. PROJECT "KNOW MORE" MODAL
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const projectData = {
    flexerz: {
      category: 'GEN-Z TREND E-COMMERCE',
      title: 'Flexerz',
      summary:
        'An e-commerce platform built exclusively around fast-moving Gen-Z fashion and streetwear trends, combining bold visual merchandising with intuitive drop discovery.',
      features: [
        'Trend-first streetwear collections curated specifically for Gen-Z aesthetics.',
        'Interactive category & style filtering with responsive product cards.',
        'Streamlined cart and checkout user flow built with clean semantic markup.'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
      repo: 'https://github.com/rudracodesdev/Thread-Co'
    },
    aegiscare: {
      category: 'ELDERLY CARE & MEDICATION PLATFORM',
      title: 'AegisCare',
      summary:
        'An accessible elderly care and medication management web platform engineered to simplify daily dosage tracking, caregiver coordination, and medication safety.',
      features: [
        'High-contrast, senior-friendly dashboard designed for effortless daily navigation.',
        'Structured medication schedules with smart dosage reminders and caregiver alerts.',
        'Type-safe full-stack data models paired with Python-powered health intelligence.'
      ],
      tags: ['TypeScript', 'Python', 'HTML', 'CSS'],
      repo: 'https://github.com/rudracodesdev/AegisCare-AI'
    },
    dailybugle: {
      category: 'AI CIVIC INTELLIGENCE & NEWS ENGINE',
      title: 'Daily Bugle',
      summary:
        'A modern news and civic intelligence platform engineered to aggregate, verify, and structure real-time updates into an engaging editorial feed.',
      features: [
        'Automated news ingestion and structured incident categorization powered by Python.',
        'Credibility-first editorial layout built for fast scanning and source clarity.',
        'Type-safe frontend data contracts ensuring reliable real-time feed rendering.'
      ],
      tags: ['Python', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
      repo: 'https://github.com/rudracodesdev/daily-bugle'
    }
  };

  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeProjectModal');
  const catEl = document.getElementById('modalProjectCategory');
  const titleEl = document.getElementById('modalProjectTitle');
  const summaryEl = document.getElementById('modalProjectSummary');
  const featuresEl = document.getElementById('modalProjectFeatures');
  const tagsEl = document.getElementById('modalProjectTags');
  const repoEl = document.getElementById('modalProjectRepo');

  if (!modal) return;

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-project');
      const data = projectData[key];
      if (!data) return;

      catEl.textContent = data.category;
      titleEl.textContent = data.title;
      summaryEl.textContent = data.summary;
      repoEl.href = data.repo;

      featuresEl.innerHTML = data.features.map((item) => `<li>${item}</li>`).join('');
      tagsEl.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* --------------------------------------------------------------------------
   10. FULL-SCREEN CERTIFICATE LIGHTBOX VIEWER
   -------------------------------------------------------------------------- */
function initCertificateLightbox() {
  const modal = document.getElementById('certModal');
  const closeBtn = document.getElementById('closeCertModal');
  const titleEl = document.getElementById('certModalTitle');
  const imgEl = document.getElementById('certModalImg');

  if (!modal) return;

  document.querySelectorAll('.cert-preview-box').forEach((box) => {
    box.addEventListener('click', () => {
      const src = box.getAttribute('data-cert-src');
      const title = box.getAttribute('data-cert-title') || 'Hackathon Certificate';
      if (!src) return;

      titleEl.textContent = title;
      imgEl.src = src;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeLightbox);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeLightbox();
  });
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM, COPY-TO-CLIPBOARD & TOAST FEEDBACK
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const msgInput = document.getElementById('senderMessage');
  const charCount = document.getElementById('charCount');

  if (msgInput && charCount) {
    msgInput.addEventListener('input', () => {
      charCount.textContent = `${msgInput.value.length} / 600`;
    });
  }

  // Copy email buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied!';
        showToast(`Copied ${value} to clipboard`);
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 2000);
      } catch (_) {
        showToast(value);
      }
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subject = document.getElementById('inquirySubject').value;
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in your name, email, and message.');
        return;
      }

      const mailSubject = encodeURIComponent(`[Portfolio — ${subject}] from ${name}`);
      const mailBody = encodeURIComponent(
        `Name: ${name}
Email: ${email}
Topic: ${subject}

Message:
${message}`
      );

      showToast('Message ready! Opening your email client...');
      window.location.href = `mailto:rudrajena928@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      form.reset();
      if (charCount) charCount.textContent = '0 / 600';
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
