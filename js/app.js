// Modern Web Guidance + AMD-Inspired Portfolio Interactions (ES Module)

const PROJECT_DATA = {
  Edebt: {
    tag: 'SYSTEM 01 // WEB & MOBILE',
    description:
      'A website and mobile app that help keep customer debts and orders organized. Collectors capture handwritten order slips directly in the mobile app and sync them to a structured admin ledger.',
    repoUrl: 'https://github.com/militantezeandrei-ops/Edebt',
    steps: [
      {
        tag: 'Mobile Input',
        title: 'Step 1: Scan handwritten debt slip in mobile app',
        text: 'The collector captures the handwritten order or debt note directly in the app so no one has to encode entries manually.',
        image: 'assets/projects/edebt_handwritten_slip.png',
      },
      {
        tag: 'Text Extraction',
        title: 'Step 2: Extract customer details and debt values',
        text: 'The system reads handwritten text, then maps the name, total amount, items, and due date into editable fields before submission.',
        image: 'assets/projects/edebt_admin.png',
      },
      {
        tag: 'Organize + Save',
        title: 'Step 3: Validate and save organized debt records',
        text: 'After review, the app stores each debt in a structured ledger grouped by customer and payment status for quick retrieval.',
        image: 'assets/projects/edebt_admin1.png',
      },
      {
        tag: 'Admin Monitoring',
        title: 'Step 4: Admin monitors user activity and repayments',
        text: 'Web admins track who created or updated records, monitor repayment progress, and identify overdue accounts in one dashboard.',
        image: 'assets/projects/edebt_admin1.png',
      },
    ],
  },
  EcoDefill: {
    tag: 'SYSTEM 02 // IOT & ANALYTICS',
    description:
      'A recycling and IoT water refill platform where people earn points for dropping off waste and redeem those points for clean drinking water, backed by a real-time station operations dashboard.',
    repoUrl: 'https://github.com/militantezeandrei-ops/EcoDefill',
    steps: [
      {
        tag: 'Mobile UI',
        title: 'Step 1: Use the mobile interface',
        text: 'The mobile screen guides users through waste scanning, point balances, and drinking water refill redemptions in one flow.',
        image: 'assets/projects/EcoDefillMobile.jpg',
      },
      {
        tag: 'Dashboard',
        title: 'Step 2: View machine status and refill metrics',
        text: 'Admins monitor station health, refill volume, and daily operational activity from the EcoDefill web dashboard.',
        image: 'assets/projects/ecodefilldashboard.png',
      },
      {
        tag: 'Users',
        title: 'Step 3: Manage users and reward points',
        text: 'Track user accounts, inspect point balances, and validate reward eligibility from a centralized directory.',
        image: 'assets/projects/ecodefillusers.png',
      },
      {
        tag: 'Transactions',
        title: 'Step 4: Review refill and redemption logs',
        text: 'Every refill and point redemption is recorded so admins can audit activity and resolve discrepancies quickly.',
        image: 'assets/projects/ecodefillTransactionLog.png',
      },
      {
        tag: 'Reports',
        title: 'Step 5: Analyze recycling impact and trends',
        text: 'Generate performance reports to monitor waste converted, user engagement, and machine efficiency over time.',
        image: 'assets/projects/ecodefillReports.png',
      },
    ],
  },
  Marmet: {
    tag: 'SYSTEM 03 // E-COMMERCE',
    description:
      'A full-stack online store and operations dashboard where customers place orders seamlessly while staff manage fulfillment, inventory levels, and sales insights.',
    repoUrl: 'https://github.com/militantezeandrei-ops/Marmet',
    steps: [
      {
        tag: 'Storefront + Admin',
        title: 'Order, stock, and sales workflow',
        text: 'Customers browse and order live, staff fulfill transactions, and admins manage inventory plus sales analytics from one PHP & MySQL web dashboard.',
        image: 'assets/projects/marmet_showcase.png',
      },
    ],
  },
};

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const runViewTransition = (updateDom) => {
  if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
    document.startViewTransition(updateDom);
  } else {
    updateDom();
  }
};

/* ==========================================================================
   1. THEME TOGGLE (Dark-first AMD Obsidian <-> Precision Light)
   ========================================================================== */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const labelEl = document.getElementById('theme-toggle-label');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  if (!toggleBtn) return;

  const saved = localStorage.getItem('zdm-theme');
  const initialTheme = saved === 'light' ? 'light' : 'dark';

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const isLight = theme === 'light';
    toggleBtn.setAttribute('aria-pressed', String(isLight));
    toggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    if (labelEl) labelEl.textContent = isLight ? 'Dark' : 'Light';
    if (iconSun) iconSun.hidden = isLight;
    if (iconMoon) iconMoon.hidden = !isLight;
  };

  applyTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('zdm-theme', next);
    runViewTransition(() => applyTheme(next));
  });
}

/* ==========================================================================
   2. SCROLL PROGRESS & REVEAL FALLBACKS (CSS-first, JS only if unsupported)
   ========================================================================== */
function initScrollFallbacks() {
  const progressBar = document.querySelector('.scroll-progress');
  if (progressBar && !CSS.supports('animation-timeline', 'scroll()') && !prefersReducedMotion()) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsViewTimeline && !prefersReducedMotion()) {
    document.documentElement.classList.add('js-reveal-ready');
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => observer.observe(el));
  }
}

/* ==========================================================================
   3. SCROLLSPY NAVIGATION
   ========================================================================== */
function initScrollSpy() {
  const navLinks = [...document.querySelectorAll('.primary-nav .nav-link')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = (id) => {
    for (const link of navLinks) {
      const match = link.getAttribute('href') === `#${id}`;
      if (match) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   4. PROJECT CATEGORY FILTER (With View Transitions)
   ========================================================================== */
function initProjectFilter() {
  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.project-card')];
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      runViewTransition(() => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        cards.forEach((card) => {
          const category = card.dataset.category;
          card.hidden = filter !== 'all' && category !== filter;
        });
      });
    });
  });
}

/* ==========================================================================
   5. NATIVE <dialog> ENHANCEMENTS (Light-dismiss + Exit Transition Fallbacks)
   ========================================================================== */
let supportsDiscreteDisplay;
function canTransitionTopLayerExit() {
  if (supportsDiscreteDisplay !== undefined) return supportsDiscreteDisplay;
  if (
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !window.CSS?.supports?.('transition-property', 'overlay') ||
    !document.body
  ) {
    supportsDiscreteDisplay = false;
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDiscreteDisplay = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDiscreteDisplay;
}

function closeDialogGracefully(dialog) {
  if (!dialog.open) return;
  if (canTransitionTopLayerExit() || prefersReducedMotion()) {
    dialog.close();
    return;
  }
  dialog.dataset.closing = '';
  const animations = dialog.getAnimations({ subtree: true });
  Promise.allSettled(animations.map((a) => a.finished)).then(() => {
    delete dialog.dataset.closing;
    if (dialog.open) dialog.close();
  });
}

function enhanceDialogs() {
  const dialogs = document.querySelectorAll('dialog[closedby="any"]');

  // Light-dismiss fallback when closedby is unsupported (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    dialogs.forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          closeDialogGracefully(dialog);
        }
      });
    });
  }

  // Fallback for browsers without native Invoker Commands (command="show-modal")
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button[command][commandfor]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('commandfor'));
      if (!(target instanceof HTMLDialogElement)) return;
      const cmd = btn.getAttribute('command');
      if (cmd === 'show-modal' && !target.open) target.showModal();
      if (cmd === 'close' && target.open) closeDialogGracefully(target);
    });
  }

  // Close mobile popover drawer when clicking internal anchor links or contact CTA
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a[href^="#"], button[data-close-drawer]')) {
        if (typeof drawer.hidePopover === 'function') {
          drawer.hidePopover();
        }
      }
    });
  }
}

/* ==========================================================================
   6. PROJECT ARCHITECTURE WALKTHROUGH DIALOG
   ========================================================================== */
function initProjectDialog() {
  const dialog = document.getElementById('project-dialog');
  if (!dialog) return;

  const titleEl = document.getElementById('project-dialog-title');
  const tagEl = document.getElementById('project-dialog-tag');
  const descEl = document.getElementById('project-dialog-desc');
  const repoEl = document.getElementById('project-dialog-repo');
  const imgEl = document.getElementById('walkthrough-img');
  const stepTagEl = document.getElementById('walkthrough-tag');
  const stepTitleEl = document.getElementById('walkthrough-title');
  const stepTextEl = document.getElementById('walkthrough-text');
  const dotsEl = document.getElementById('walkthrough-dots');
  const statusEl = document.getElementById('walkthrough-status');
  const prevBtn = document.getElementById('walkthrough-prev');
  const nextBtn = document.getElementById('walkthrough-next');

  let currentSteps = [];
  let currentIndex = 0;

  const renderStep = () => {
    const step = currentSteps[currentIndex];
    if (!step) return;

    imgEl.src = step.image;
    imgEl.alt = step.title;
    stepTagEl.textContent = step.tag;
    stepTitleEl.textContent = step.title;
    stepTextEl.textContent = step.text;
    statusEl.textContent = `STEP 0${currentIndex + 1} / 0${currentSteps.length}`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === currentSteps.length - 1;

    dotsEl.querySelectorAll('.walkthrough-dot').forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.setAttribute('aria-current', 'step');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  };

  const goToStep = (index) => {
    const clamped = Math.min(Math.max(index, 0), currentSteps.length - 1);
    if (clamped === currentIndex) return;
    currentIndex = clamped;
    runViewTransition(renderStep);
  };

  const openProject = (key) => {
    const data = PROJECT_DATA[key];
    if (!data) return;

    titleEl.textContent = key;
    tagEl.textContent = data.tag;
    descEl.textContent = data.description;
    repoEl.href = data.repoUrl;

    currentSteps = data.steps;
    currentIndex = 0;

    dotsEl.replaceChildren(
      ...currentSteps.map((step, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'walkthrough-dot';
        dot.setAttribute('aria-label', `Go to ${step.title}`);
        dot.addEventListener('click', () => goToStep(idx));
        return dot;
      })
    );

    renderStep();
    if (!dialog.open) dialog.showModal();
  };

  document.querySelectorAll('[data-inspect-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.inspectProject));
  });

  prevBtn.addEventListener('click', () => goToStep(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToStep(currentIndex + 1));

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToStep(currentIndex - 1);
    if (e.key === 'ArrowRight') goToStep(currentIndex + 1);
  });
}

/* ==========================================================================
   7. COPY EMAIL & CONTACT FORM (Formspree + Accessible Live Announcements)
   ========================================================================== */
function initContactControls() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copyValue;
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    if (!submitBtn) return;

    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusEl.dataset.state = '';
    statusEl.textContent = 'Submitting your message...';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        statusEl.dataset.state = 'success';
        statusEl.textContent = 'Message sent successfully. Thank you for reaching out!';
        form.reset();
      } else {
        statusEl.dataset.state = 'error';
        statusEl.textContent = 'Could not send via API. Please try emailing militantezeandrei@gmail.com directly.';
      }
    } catch {
      statusEl.dataset.state = 'error';
      statusEl.textContent = 'Network issue detected. You can reach me directly at militantezeandrei@gmail.com.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });
}

/* ==========================================================================
   INIT
   ========================================================================== */
initThemeToggle();
initScrollFallbacks();
initScrollSpy();
initProjectFilter();
enhanceDialogs();
initProjectDialog();
initContactControls();
