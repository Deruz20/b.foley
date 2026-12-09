export function initSiteInteractions(): void {
  const header = document.querySelector('.headerTwo');
  const animatedBars = document.querySelectorAll('.animated-bars');

  // 1. Sticky Header (>= 45px) & Animated Bars (>= 300px)
  const handleScroll = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) {
      if (scrollY >= 45) header.classList.add('stuck');
      else header.classList.remove('stuck');
    }
    animatedBars.forEach((bar) => {
      if (scrollY >= 300) bar.classList.add('start_animation');
      else bar.classList.remove('start_animation');
    });
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 2. MegaMenu hover/keyboard behavior (matches script.js menuMap)
  const menuMap: Record<string, string> = {
    mmaa: 'mma',
    mmbb: 'mmb',
    mmcc: 'mmc',
    mmdd: 'mmd',
    mmee: 'mme',
    mmff: 'mmf',
    mmhh: 'mmh',
  };
  const megaMenuEl = document.querySelector('.megaMenu') as HTMLElement | null;
  let closeTimer: number | null = null;

  const hideMegaMenus = () => {
    if (!megaMenuEl) return;
    megaMenuEl.style.display = 'none';
    Object.values(menuMap).forEach((panelCls) => {
      const p = megaMenuEl.querySelector(`.${panelCls}`) as HTMLElement | null;
      if (p) p.style.display = 'none';
    });
    document.querySelectorAll('.headerMenu .Menu a').forEach((a) => a.classList.remove('mm-open'));
  };

  const openMegaMenu = (triggerCls: string, triggerLink?: Element) => {
    if (!megaMenuEl || window.innerWidth < 1024) return;
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    megaMenuEl.style.display = 'block';
    Object.values(menuMap).forEach((panelCls) => {
      const p = megaMenuEl.querySelector(`.${panelCls}`) as HTMLElement | null;
      if (p) p.style.display = 'none';
    });
    const targetCls = menuMap[triggerCls];
    const target = megaMenuEl.querySelector(`.${targetCls}`) as HTMLElement | null;
    if (target) target.style.display = 'block';
    document.querySelectorAll('.headerMenu .Menu a').forEach((a) => a.classList.remove('mm-open'));
    triggerLink?.classList.add('mm-open');
  };

  const scheduleHideMegaMenu = () => {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(hideMegaMenus, 120);
  };

  Object.keys(menuMap).forEach((triggerCls) => {
    const el = document.querySelector(`.headerMenu .${triggerCls}`);
    if (!el) return;
    el.addEventListener('mouseenter', () => openMegaMenu(triggerCls, el));
    el.addEventListener('focus', () => openMegaMenu(triggerCls, el));
    el.addEventListener('click', (e) => {
      const targetPanel = megaMenuEl?.querySelector(`.${menuMap[triggerCls]}`) as HTMLElement | null;
      const isOpen = megaMenuEl?.style.display === 'block' && targetPanel?.style.display === 'block';
      // On touch or closed state (without hover), open MegaMenu first; second click navigates
      if (!isOpen && window.matchMedia('(hover: none)').matches) {
        e.preventDefault();
        openMegaMenu(triggerCls, el);
      }
    });
    el.addEventListener('mouseleave', scheduleHideMegaMenu);
  });

  if (megaMenuEl) {
    megaMenuEl.addEventListener('mouseenter', () => {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    });
    megaMenuEl.addEventListener('mouseleave', scheduleHideMegaMenu);
  }

  // 3. Current Families dropdown accessibility (CSS :hover already works, click/focus enhances)
  const cfDropdown = document.querySelector('.utilityBarDropDown > ul > li');
  const cfTrigger = cfDropdown?.querySelector(':scope > a');
  if (cfDropdown && cfTrigger) {
    cfTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      cfDropdown.classList.toggle('dd-open');
    });
    document.addEventListener('click', (e) => {
      if (!cfDropdown.contains(e.target as Node)) cfDropdown.classList.remove('dd-open');
    });
  }

  // 4. Search Bar toggle
  const searchBtns = document.querySelectorAll('.headerTwo .searchBtn');
  const searchBar = document.querySelector('.headerTwo .searchBar') as HTMLElement | null;
  const searchInput = document.querySelector('.headerTwo .searchBar input[name="q"]') as HTMLInputElement | null;
  searchBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      header?.classList.toggle('searchBar-active');
      if (searchBar?.classList.contains('active')) {
        btn.classList.remove('active');
        searchBar.classList.remove('active');
        searchInput?.blur();
      } else {
        searchBtns.forEach((b) => b.classList.add('active'));
        searchBar?.classList.add('active');
        searchInput?.focus();
      }
    });
  });

  // 5. Mobile Menu & Accordions
  const burgerOpen = document.querySelector('.headerMobileMenu .burgerOne');
  const mobileMenu = document.querySelector('.mobileMenuOne');
  const mobileClosers = document.querySelectorAll('.mobileMenuOne .mobileMenuClose, .mobileMenuOne .mobileMenuBackdrop');
  const openMobileMenu = () => {
    if (!mobileMenu) return;
    document.body.classList.add('_overflow-hidden');
    mobileMenu.classList.add('active');
    mobileMenu.setAttribute('aria-hidden', 'false');
  };
  const closeMobileMenu = () => {
    if (!mobileMenu) return;
    document.body.classList.remove('_overflow-hidden');
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
  };
  burgerOpen?.addEventListener('click', openMobileMenu);
  mobileClosers.forEach((el) => el.addEventListener('click', closeMobileMenu));

  document.querySelectorAll('.accordion.active > .accordionWrap > .accordionContent').forEach((el) => {
    (el as HTMLElement).style.display = 'block';
  });

  document.querySelectorAll('.accordion .accordionBtn, .accordionBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const accordionEl = btn.closest('.accordion');
      const wrap = btn.closest('.accordionWrap');
      const content = wrap?.querySelector('.accordionContent') as HTMLElement | null;
      if (!content) return;
      const isOpen = accordionEl?.classList.contains('active') || content.style.display === 'block';
      // Close siblings only inside mobile drawer or explicit accordionGroup
      const container = btn.closest('.mobileMenuNav, .accordionGroup');
      container?.querySelectorAll('.accordionWrap').forEach((sib) => {
        if (sib !== wrap) {
          sib.classList.remove('active');
          sib.closest('.accordion')?.classList.remove('active');
          const c = sib.querySelector('.accordionContent') as HTMLElement | null;
          if (c) c.style.display = 'none';
        }
      });
      if (isOpen) {
        wrap?.classList.remove('active');
        accordionEl?.classList.remove('active');
        content.style.display = 'none';
      } else {
        wrap?.classList.add('active');
        accordionEl?.classList.add('active');
        content.style.display = 'block';
      }
    });
  });

  // 6. Accessibility Toolbar
  const accBox = document.getElementById('accessibility');
  const accBtn = document.getElementById('accessibilityBtn');
  accBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    accBox?.classList.toggle('open');
  });

  let fontScale = 1;
  const scalableEls = () => Array.from(document.querySelectorAll('main p, main li, main h1, main h2, main h3, main h4, main h5, main h6')) as HTMLElement[];
  const applyScale = (factor: number) => {
    fontScale = Math.min(1.35, Math.max(0.8, factor));
    document.documentElement.style.setProperty('--a11y-font-scale', String(fontScale));
    scalableEls().forEach((el) => {
      if (!el.dataset.baseSize) {
        el.dataset.baseSize = window.getComputedStyle(el).fontSize;
      }
      const base = parseFloat(el.dataset.baseSize);
      if (!Number.isNaN(base)) {
        el.style.fontSize = `${(base * fontScale).toFixed(1)}px`;
      }
    });
  };
  document.querySelector('#accessibility .increase')?.addEventListener('click', (e) => {
    e.preventDefault();
    applyScale(fontScale * 1.08);
  });
  document.querySelector('#accessibility .decrease')?.addEventListener('click', (e) => {
    e.preventDefault();
    applyScale(fontScale / 1.08);
  });
  document.getElementById('allLinks')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('accessibility-highlight');
  });
  document.querySelector('#accessibility .reset')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('accessibility-regularFont');
  });
  document.getElementById('accessibilityResetAll')?.addEventListener('click', (e) => {
    e.preventDefault();
    fontScale = 1;
    scalableEls().forEach((el) => {
      el.style.fontSize = '';
    });
    document.body.classList.remove('accessibility-highlight', 'accessibility-regularFont');
    accBox?.classList.remove('open');
  });

  // 7. Stats Tabs & CountUp Animation
  const runCountUp = (container: Element) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.querySelectorAll('.countUpNum').forEach((el) => {
      const targetStr = el.getAttribute('data-target') || el.textContent || '0';
      const target = parseInt(targetStr, 10);
      if (Number.isNaN(target)) return;
      if (prefersReduced) {
        el.textContent = String(target);
        return;
      }
      const duration = 800;
      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        el.textContent = String(Math.floor(progress * target));
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      };
      requestAnimationFrame(step);
    });
  };

  const tabBtns = document.querySelectorAll('.tabsRightMenu > div[data-tab]');
  const tabPanels = document.querySelectorAll('.tabcontentWrap > div[data-tab]');
  const tabsLeft = document.querySelector('.tabsLeft');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-tab');
      if (!key) return;
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tabPanels.forEach((p) => {
        const el = p as HTMLElement;
        if (el.getAttribute('data-tab') === key) {
          el.style.display = 'block';
          el.classList.add('active');
          runCountUp(el);
        } else {
          el.style.display = 'none';
          el.classList.remove('active');
        }
      });
      if (tabsLeft) {
        tabsLeft.classList.remove('Academics', 'Athletics', 'Extracurricular');
        tabsLeft.classList.add(key);
      }
    });
  });

  // Observe stats container for initial reveal
  const statsSection = document.querySelector('.homeTabsWrap');
  if (statsSection) {
    const activePanel = statsSection.querySelector('.tabcontentWrap > div[data-tab="Academics"]');
    if ('IntersectionObserver' in window) {
      let triggered = false;
      const io = new IntersectionObserver(
        (entries) => {
          if (!triggered && entries.some((e) => e.isIntersecting)) {
            triggered = true;
            if (activePanel) runCountUp(activePanel);
            io.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      io.observe(statsSection);
    } else if (activePanel) {
      runCountUp(activePanel);
    }
  }

  // 8. Generic .tabsTwo / Page Tabs (e.g. Calendar page)
  document.querySelectorAll('.tabsTwo, .bfc-tabs-root').forEach((tabsRoot) => {
    const triggers = tabsRoot.querySelectorAll('[data-tab-target]');
    const panels = tabsRoot.querySelectorAll('[data-tab-panel]');
    triggers.forEach((t) => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        const target = t.getAttribute('data-tab-target');
        triggers.forEach((x) => x.classList.remove('active'));
        t.classList.add('active');
        panels.forEach((p) => {
          const el = p as HTMLElement;
          el.style.display = el.getAttribute('data-tab-panel') === target ? 'block' : 'none';
        });
      });
    });
  });

  // 9. Testimonial & Photo Carousels
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const slides = Array.from(root.querySelectorAll('[data-carousel-slide]')) as HTMLElement[];
    const dots = Array.from(root.querySelectorAll('[data-carousel-dot]'));
    const prevBtn = root.querySelector('[data-carousel-prev]');
    const nextBtn = root.querySelector('[data-carousel-next]');
    if (!slides.length) return;
    let current = 0;
    const show = (idx: number) => {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const isActive = i === current;
        s.style.display = isActive ? 'block' : 'none';
        s.classList.toggle('is-active', isActive);
      });
      dots.forEach((d, i) => d.classList.toggle('slick-active', i === current));
    };
    show(0);
    prevBtn?.addEventListener('click', () => show(current - 1));
    nextBtn?.addEventListener('click', () => show(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    window.setInterval(() => show(current + 1), 6500);
  });

  // 10. Video & Student Perspective Modal
  const videoModal = document.getElementById('bfcVideoModal');
  const videoEl = document.getElementById('bfcModalVideo') as HTMLVideoElement | null;
  const videoTitle = document.getElementById('bfcModalTitle');
  const videoDesc = document.getElementById('bfcModalDesc');

  const closeVideoModal = () => {
    if (!videoModal) return;
    videoModal.style.display = 'none';
    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
    }
    document.body.classList.remove('_overflow-hidden');
  };

  document.querySelectorAll('.video-popup, [data-video-src]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (!videoModal || !videoEl) return;
      const src = trigger.getAttribute('data-video-src') || trigger.getAttribute('href') || '/videos/HomeVid2026.webm';
      const title = trigger.getAttribute('data-video-title') || trigger.textContent?.trim() || 'Bishop Foley Catholic Video';
      const summary = trigger.getAttribute('data-video-summary') || '';
      if (videoTitle) videoTitle.textContent = title;
      if (videoDesc) videoDesc.textContent = summary;
      videoEl.src = src;
      videoModal.style.display = 'flex';
      document.body.classList.add('_overflow-hidden');
      videoEl.play().catch(() => {});
    });
  });

  videoModal?.querySelector('.bfc-modal-close')?.addEventListener('click', closeVideoModal);
  videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  // 11. Form & Newsletter Submit + Thank You Modal
  const tyPopup = document.getElementById('request_thankyou');
  const closeThankYouModal = () => {
    if (tyPopup) tyPopup.style.display = 'none';
  };
  tyPopup?.querySelector('.mdCloseB')?.addEventListener('click', closeThankYouModal);
  tyPopup?.addEventListener('click', (e) => {
    if (e.target === tyPopup) closeThankYouModal();
  });

  document.querySelectorAll('form[data-bfc-form], main form:not([action="/search"]):not(#pageSearchForm)').forEach((form) => {
    form.removeAttribute('onsubmit');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formEl = form as HTMLFormElement;
      const statusBox = formEl.querySelector('.mwFormStatus');
      const requiredInputs = Array.from(formEl.querySelectorAll('input[required], textarea[required], select[required]')) as HTMLInputElement[];
      const invalid = requiredInputs.find((inp) => !inp.value.trim());
      if (invalid) {
        invalid.focus();
        if (statusBox) statusBox.textContent = 'Please complete all required fields.';
        return;
      }
      if (statusBox) statusBox.textContent = '';
      formEl.reset();
      formEl.closest('.mdPopupWrap')?.classList.remove('open');
      if (tyPopup) tyPopup.style.display = 'flex';
    });
  });

  // Interior Sidebars (.sidebarOpen / .sidebarClose + active link highlight)
  const currentPath = (window.location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  document.querySelectorAll('.leftMenu a').forEach((a) => {
    const href = (a.getAttribute('href') || '').replace(/\/+$/, '').toLowerCase();
    if (href && href === currentPath) {
      a.classList.add('active');
      a.closest('li')?.classList.add('current', 'active');
    }
  });
  document.querySelectorAll('.sidebarOpen').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.closest('.sidebar')?.querySelector('.sidebarSide')?.classList.toggle('active');
    });
  });
  document.querySelectorAll('.sidebarClose').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.closest('.sidebarSide')?.classList.remove('active');
    });
  });

  // Staff Directory & Popup Modals (.mdPopupWrap)
  document.querySelectorAll('.mdBtn, [data-md-popup], .foleyContact-open, .foleyContact-open a').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const holder = btn.closest('.foleyContact-open') || btn;
      const recipient = holder.getAttribute('rel-title') || '';
      const block = btn.closest('.contentArea, .mwPageBlock');
      const next =
        block?.querySelector('.mdPopupWrap') ||
        block?.nextElementSibling?.querySelector('.mdPopupWrap') ||
        document.querySelector('.mdPopupWrap');
      if (next) {
        if (recipient) {
          const h = next.querySelector('h2, h3, h4, .Caption') as HTMLElement | null;
          if (h && !h.dataset.origTitle) h.dataset.origTitle = h.textContent || 'Contact';
          if (h) h.textContent = `${h.dataset.origTitle} — ${recipient}`;
        }
        next.classList.add('open');
      }
    });
  });
  document.querySelectorAll('.mdPopupWrap .mdClose, .mdPopupWrap').forEach((el) => {
    el.addEventListener('click', (e) => {
      const wrap = el.classList.contains('mdPopupWrap') ? el : el.closest('.mdPopupWrap');
      if (el.classList.contains('mdPopupWrap') && e.target !== wrap) return;
      wrap?.classList.remove('open');
    });
  });

  // Donate payment tabs (.paymentOptionsTabs .tab)
  document.querySelectorAll('.paymentOptionsTabs .tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const wrap = tab.closest('.paymentOptionsTabs');
      wrap?.querySelectorAll('.tab').forEach((t) => t.classList.remove('active', 'selected'));
      tab.classList.add('active', 'selected');
    });
  });

  // Photo Lightbox Modal
  const lbModal = document.getElementById('bfcLightboxModal');
  const lbImg = document.getElementById('bfcLightboxImg') as HTMLImageElement | null;
  const closeLbModal = () => {
    if (lbModal) lbModal.style.display = 'none';
  };
  document.querySelectorAll('a[data-lightbox-img]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const src = a.getAttribute('data-lightbox-img') || a.getAttribute('href') || '';
      if (lbModal && lbImg && src) {
        lbImg.src = src;
        lbModal.style.display = 'flex';
      }
    });
  });
  lbModal?.querySelector('.bfc-lightbox-close')?.addEventListener('click', closeLbModal);
  lbModal?.addEventListener('click', (e) => {
    if (e.target === lbModal) closeLbModal();
  });

  // Calendar Widget toolbar interactions
  document.querySelectorAll('.bfc-cal-card').forEach((card) => {
    const titleEl = card.querySelector('.bfc-cal-title');
    const viewBtns = card.querySelectorAll('.bfc-cal-btn-group:last-of-type .bfc-cal-btn');
    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        viewBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    const ranges = ['Aug 30 – Sep 5, 2026', 'Sep 6 – Sep 12, 2026', 'Sep 13 – Sep 19, 2026'];
    let rangeIdx = 0;
    const prev = card.querySelector('[aria-label="Previous week"]');
    const next = card.querySelector('[aria-label="Next week"]');
    const todayBtn = Array.from(card.querySelectorAll('.bfc-cal-btn')).find((b) => b.textContent?.trim() === 'Today');
    prev?.addEventListener('click', () => {
      rangeIdx = (rangeIdx - 1 + ranges.length) % ranges.length;
      if (titleEl) titleEl.textContent = ranges[rangeIdx];
    });
    next?.addEventListener('click', () => {
      rangeIdx = (rangeIdx + 1) % ranges.length;
      if (titleEl) titleEl.textContent = ranges[rangeIdx];
    });
    todayBtn?.addEventListener('click', () => {
      rangeIdx = 0;
      if (titleEl) titleEl.textContent = ranges[0];
    });
  });

  // Immediately reveal in-viewport AOS blocks cleanly without lag
  window.setTimeout(() => {
    document.querySelectorAll('[data-aos]').forEach((el) => el.classList.add('aos-animate'));
  }, 150);

  // 12. Lightweight AOS scroll reveal without invisible traps
  const aosEls = document.querySelectorAll('[data-aos]');
  if (aosEls.length) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      aosEls.forEach((el) => el.classList.add('aos-animate'));
    } else {
      const aosObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('aos-animate');
              aosObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '200px 0px', threshold: 0.01 }
      );
      aosEls.forEach((el) => aosObserver.observe(el));
    }
  }

  // 13. Global Escape & Keyboard activation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideMegaMenus();
      closeVideoModal();
      closeThankYouModal();
      closeLbModal();
      closeMobileMenu();
    }
  });
}
