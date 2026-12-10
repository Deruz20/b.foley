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

  // 2. MegaMenu hover/keyboard behavior with authentic live slideUp/slideDown + directional sweep
  const menuOrder = ['mmaa', 'mmbb', 'mmcc', 'mmdd', 'mmee', 'mmff', 'mmhh'];
  const menuMap: Record<string, string> = {
    mmaa: 'mma',
    mmbb: 'mmb',
    mmcc: 'mmc',
    mmdd: 'mmd',
    mmee: 'mme',
    mmff: 'mmf',
    mmhh: 'mmh',
  };
  const allDropdownsSel = '.mma, .mmb, .mmc, .mmd, .mme, .mmf, .mmg, .mmh';
  const megaMenuEl = document.querySelector('.megaMenu') as HTMLElement | null;
  const jqGlobal = (window as unknown as {
    jQuery?: (sel: unknown) => {
      not: (s: unknown) => { stop: (a?: boolean, b?: boolean) => { removeClass: (c: string) => { slideUp: (d: number) => void } } };
      stop: (a?: boolean, b?: boolean) => {
        removeClass: (c: string) => { slideUp: (d: number) => void };
        addClass: (c: string) => { slideDown: (d: number) => void };
      };
    };
  }).jQuery;
  let closeTimer: number | null = null;
  let activeMenuIdx = -1;

  const hideMegaMenus = () => {
    if (!megaMenuEl) return;
    activeMenuIdx = -1;
    if (jqGlobal) {
      jqGlobal(allDropdownsSel).stop(true, true).removeClass('active mm-dir-ltr mm-dir-rtl').slideUp(320);
    } else {
      Object.values(menuMap).forEach((panelCls) => {
        const p = megaMenuEl.querySelector(`.${panelCls}`) as HTMLElement | null;
        if (p) {
          p.classList.remove('active', 'mm-dir-ltr', 'mm-dir-rtl');
          p.style.display = 'none';
        }
      });
    }
    document.querySelectorAll('.headerMenu .Menu a').forEach((a) => {
      a.classList.remove('mm-open');
      a.setAttribute('aria-expanded', 'false');
    });
  };

  const openMegaMenu = (triggerCls: string, triggerLink?: Element) => {
    if (!megaMenuEl || window.innerWidth < 1024) return;
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    const targetCls = menuMap[triggerCls];
    const targetSel = `.${targetCls}`;
    const target = megaMenuEl.querySelector(targetSel) as HTMLElement | null;
    const nextIdx = menuOrder.indexOf(triggerCls);
    const dirCls = activeMenuIdx !== -1 && nextIdx !== activeMenuIdx ? (nextIdx > activeMenuIdx ? 'mm-dir-ltr' : 'mm-dir-rtl') : '';
    activeMenuIdx = nextIdx;

    megaMenuEl.style.display = 'block';
    if (target) {
      target.classList.remove('mm-dir-ltr', 'mm-dir-rtl');
      if (dirCls) {
        void target.offsetWidth;
        target.classList.add(dirCls);
      }
    }

    if (jqGlobal) {
      jqGlobal(allDropdownsSel).not(targetSel).stop(true, true).removeClass('active mm-dir-ltr mm-dir-rtl').slideUp(360);
      jqGlobal(targetSel).stop(true, true).addClass('active').slideDown(360);
    } else {
      Object.values(menuMap).forEach((panelCls) => {
        const p = megaMenuEl.querySelector(`.${panelCls}`) as HTMLElement | null;
        if (p && panelCls !== targetCls) {
          p.classList.remove('active', 'mm-dir-ltr', 'mm-dir-rtl');
          p.style.display = 'none';
        }
      });
      if (target) {
        target.classList.add('active');
        target.style.display = 'block';
      }
    }
    document.querySelectorAll('.headerMenu .Menu a').forEach((a) => {
      a.classList.remove('mm-open');
      a.setAttribute('aria-expanded', 'false');
    });
    if (triggerLink) {
      triggerLink.classList.add('mm-open');
      triggerLink.setAttribute('aria-expanded', 'true');
    }
  };

  const scheduleHideMegaMenu = () => {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(hideMegaMenus, 180);
  };

  Object.keys(menuMap).forEach((triggerCls) => {
    const el = document.querySelector(`.headerMenu .${triggerCls}`);
    if (!el) return;
    el.addEventListener('mouseenter', () => openMegaMenu(triggerCls, el));
    el.addEventListener('focus', () => openMegaMenu(triggerCls, el));
    el.addEventListener('click', (e) => {
      // Top-level category links act purely as MegaMenu triggers (href="#")
      if (el.getAttribute('href') === '#') e.preventDefault();
      const targetPanel = megaMenuEl?.querySelector(`.${menuMap[triggerCls]}`) as HTMLElement | null;
      const isOpen = targetPanel?.classList.contains('active');
      if (!isOpen) {
        openMegaMenu(triggerCls, el);
      } else if (window.matchMedia('(hover: none)').matches) {
        hideMegaMenus();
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

  document
    .querySelectorAll(
      '.contentArea, .headerLogo, .subfooter, .footerWrap, .videoBannerWrap, .homeBannerWrap, .headerUtilityBar, .utilityBarSearch, .pageBannerSimple, .tabs'
    )
    .forEach((zone) => {
      zone.addEventListener('mouseenter', () => {
        if (activeMenuIdx !== -1) hideMegaMenus();
      });
    });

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
      const jq = (window as unknown as { jQuery?: (s: string) => { slick?: (cmd: string) => void } }).jQuery;
      if (jq) {
        const sl = jq('.slick-initialized');
        if (sl && typeof sl.slick === 'function') sl.slick('setPosition');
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

  // 8. Generic Morweb .tabs (both [data-tab-target] and standard index-based .tabsNav / .tabsContent)
  document.querySelectorAll('.tabs, .bfc-tabs-root').forEach((tabsRoot) => {
    const triggers = tabsRoot.querySelectorAll('[data-tab-target]');
    const panels = tabsRoot.querySelectorAll('[data-tab-panel]');
    if (triggers.length > 0 && panels.length > 0) {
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
      return;
    }

    const navs = Array.from(tabsRoot.querySelectorAll('.tabsNavs > .tabsNav'));
    const contents = Array.from(tabsRoot.querySelectorAll('.tabsContents > .tabsContent')) as HTMLElement[];
    if (!navs.length || !contents.length) return;
    const activateTab = (idx: number) => {
      navs.forEach((n, i) => n.classList.toggle('active', i === idx));
      contents.forEach((c, i) => {
        c.style.display = i === idx ? 'block' : 'none';
      });
      const jq = (window as unknown as { jQuery?: (el: unknown) => { find: (s: string) => { slick?: (cmd: string) => void } } }).jQuery;
      if (jq) {
        const sl = jq(tabsRoot).find('.slick-initialized');
        if (sl && typeof sl.slick === 'function') sl.slick('setPosition');
      }
    };
    activateTab(0);
    navs.forEach((nav, idx) => {
      nav.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab(idx);
      });
    });
  });

  // 8b. Donation Amount Presets & Morweb styleDialog Form Enhancer (/donate, /update-information-form, /staff-directory)
  document.querySelectorAll('.Dialog').forEach((dialogRoot) => {
    dialogRoot
      .querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="number"], textarea, select')
      .forEach((field) => {
        if (field.closest('.mwInput')) return;
        const wrap = document.createElement('div');
        if (field.tagName === 'TEXTAREA') {
          wrap.className = 'mwInput textarea';
        } else if (field.tagName === 'SELECT') {
          wrap.className = 'mwInput select';
        } else {
          wrap.className = 'mwInput text';
        }
        field.parentNode?.insertBefore(wrap, field);
        wrap.appendChild(field);
      });

    dialogRoot.querySelectorAll('input[type="checkbox"]').forEach((chk) => {
      const box = chk as HTMLInputElement;
      if (box.closest('.mwInput')) return;
      const cap = box.getAttribute('cap') || box.getAttribute('title') || '';
      const label = document.createElement('label');
      label.className = `mwInput checkbox${box.checked ? ' checked' : ''}`;
      label.style.cursor = 'pointer';
      box.style.position = 'absolute';
      box.style.opacity = '0';
      box.style.pointerEvents = 'none';
      const icon = document.createElement('span');
      icon.className = 'icon';
      const txt = document.createElement('span');
      txt.textContent = cap;
      icon.appendChild(txt);
      box.parentNode?.insertBefore(label, box);
      label.appendChild(box);
      label.appendChild(icon);
      box.addEventListener('change', () => {
        label.classList.toggle('checked', box.checked);
      });
    });
  });

  document.querySelectorAll('.donationForm').forEach((formRoot) => {
    const amountBtns = Array.from(formRoot.querySelectorAll('.mwPayment-button[data-value]'));
    const customInput = formRoot.querySelector('#customAmount, input[name="amount"]') as HTMLInputElement | null;
    const recurringChk = formRoot.querySelector('#recurring, input[name="rr_recurring"]') as HTMLInputElement | null;
    const coverChk = formRoot.querySelector('#coverprocessing, input[name="coverprocessing"]') as HTMLInputElement | null;
    const updateDonationSummary = () => {
      const base = parseFloat(customInput?.value || '0') || 0;
      const feeFactor = coverChk?.checked ? 1.03 : 1;
      const total = (base * feeFactor).toFixed(2);
      const hintOff = formRoot.querySelector('.mwPayment-hint.recurring.off') as HTMLElement | null;
      const hintOn = formRoot.querySelector('.mwPayment-hint.recurring.on') as HTMLElement | null;
      formRoot.querySelectorAll('.mwPayment-value.total, .mwPayment-value.amount').forEach((el) => {
        el.textContent = total;
      });
      if (base > 0) {
        if (recurringChk?.checked) {
          if (hintOff) hintOff.style.display = 'none';
          if (hintOn) hintOn.style.display = 'block';
        } else {
          if (hintOff) hintOff.style.display = 'block';
          if (hintOn) hintOn.style.display = 'none';
        }
      }
    };
    amountBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        amountBtns.forEach((b) => b.classList.remove('active', 'selected'));
        btn.classList.add('active', 'selected');
        const val = btn.getAttribute('data-value') || '';
        if (customInput) {
          if (val === 'other') {
            customInput.value = '';
            customInput.focus();
          } else {
            customInput.value = val;
          }
        }
        updateDonationSummary();
      });
    });
    customInput?.addEventListener('input', updateDonationSummary);
    recurringChk?.addEventListener('change', updateDonationSummary);
    coverChk?.addEventListener('change', updateDonationSummary);
  });

  // 9. Testimonial & Photo Carousels
  // 9. Native Slick Carousels (.carouselFour, .carouselTwo, .carouselOne, .logoCarouselOne)
  const w = window as unknown as {
    jQuery?: ((sel: unknown) => { slick: (opts: unknown) => void; length: number });
  };
  const $ = w.jQuery;
  if ($ && typeof ($ as unknown as { fn?: { slick?: unknown } }).fn?.slick === 'function') {
    const SVG_ARROWS: Record<string, string> = {
      'arrow-left-1':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M24 31L9 16 24 1" fill="none" stroke="#666"/></svg>',
      'arrow-right-1':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M8 31l15-15L8 1" fill="none" stroke="#666"/></svg>',
      'arrow-left-6':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14.5" fill="none" stroke="#000"/><path d="M16.854 10.56l-4.51 4.509 4.51 4.509" fill="none" stroke="#000"/></svg>',
      'arrow-right-6':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14.5" fill="none" stroke="#000"/><path d="M13.146 19.44l4.51-4.509-4.51-4.509" fill="none" stroke="#000"/></svg>',
    };
    const mkBtn = (cls: string, label: string, key: string) =>
      `<button class="${cls}" aria-label="${label}" type="button">${SVG_ARROWS[key]}</button>`;

    document.querySelectorAll('.carouselFour .carouselWrap:not(.slick-initialized)').forEach((el) => {
      $(el).slick({
        prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-1'),
        nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-1'),
        dots: true,
        arrows: true,
        autoplay: true,
        infinite: true,
        accessibility: false,
        speed: 360,
        autoplaySpeed: 6000,
        centerMode: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        centerPadding: '0',
        responsive: [
          { breakpoint: 991, settings: { slidesToShow: 1, centerPadding: '25%' } },
          { breakpoint: 575, settings: { centerMode: false, slidesToShow: 1 } },
        ],
      });
    });

    document.querySelectorAll('.carouselTwo .carouselWrap:not(.slick-initialized)').forEach((el) => {
      $(el).slick({
        prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-1'),
        nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-1'),
        dots: true,
        arrows: true,
        autoplay: true,
        infinite: true,
        accessibility: false,
        speed: 1000,
        autoplaySpeed: 6000,
        centerMode: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerPadding: '25.6%',
        responsive: [
          { breakpoint: 991, settings: { centerPadding: '100px' } },
          { breakpoint: 575, settings: { centerPadding: '46px' } },
        ],
      });
    });

    document
      .querySelectorAll(
        '.carouselOne:not(.studentCarousel) .carouselWrap:not(.slick-initialized), .carouselThree .carouselWrap:not(.slick-initialized), .carouselFive .carouselWrap:not(.slick-initialized)'
      )
      .forEach((el) => {
        $(el).slick({
          prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-1'),
          nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-1'),
          dots: true,
          arrows: true,
          autoplay: true,
          infinite: true,
          accessibility: false,
          speed: 1000,
          autoplaySpeed: 6000,
          slidesToShow: 3,
          slidesToScroll: 3,
          responsive: [
            { breakpoint: 991, settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 575, settings: { slidesToShow: 1, slidesToScroll: 1 } },
          ],
        });
      });

    document.querySelectorAll('.logoCarousel .logoCarouselWrap:not(.slick-initialized)').forEach((el) => {
      $(el).slick({
        prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-6'),
        nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-6'),
        dots: false,
        arrows: true,
        autoplay: true,
        infinite: true,
        accessibility: false,
        speed: 1000,
        autoplaySpeed: 6000,
        slidesToShow: 6,
        slidesToScroll: 1,
        responsive: [
          { breakpoint: 991, settings: { slidesToShow: 4, slidesToScroll: 1 } },
          { breakpoint: 767, settings: { slidesToShow: 3, slidesToScroll: 1 } },
          { breakpoint: 575, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ],
      });
    });
  }

  // Homepage Testimonial Carousel ([data-carousel])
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

  // 12. Authentic AOS, ScrollMagic + GSAP Stacking Cards (.imgCardGallery), .two reveal & Smooth Anchor Scroll
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const winAnim = window as unknown as {
    AOS?: { init: (opts?: Record<string, unknown>) => void };
    ScrollMagic?: {
      Controller: new () => unknown;
      Scene: new (opts: Record<string, unknown>) => {
        setTween: (el: unknown, vars: Record<string, unknown>) => { addTo: (c: unknown) => { offset: (n: number) => { duration: (d: number) => void } } };
      };
    };
    gsap?: unknown;
    jQuery?: unknown;
  };

  if (winAnim.AOS && !prefersReducedMotion) {
    winAnim.AOS.init({ duration: 700, once: false, offset: 80 });
  } else {
    document.querySelectorAll('[data-aos]').forEach((el) => el.classList.add('aos-animate'));
  }

  // Exact live ScrollMagic + GSAP stacking card gallery (e.g. /about-bfc)
  if (!prefersReducedMotion && winAnim.ScrollMagic && winAnim.gsap && typeof winAnim.jQuery === 'function') {
    const $jq = winAnim.jQuery as (sel: unknown, ctx?: unknown) => {
      length: number;
      [idx: number]: HTMLElement;
      addClass: (c: string) => void;
      each: (fn: (idx: number, el: HTMLElement) => void) => void;
      not: (s: unknown) => { css: (props: Record<string, unknown>) => void };
      css: (props: Record<string, unknown>) => void;
      offset: () => { top: number };
      height: () => number;
    };
    const smController = new winAnim.ScrollMagic.Controller();
    const pushBackDistance = 40;

    document.querySelectorAll('.imgCardGallery').forEach((galleryEl) => {
      const $items = $jq('.imgCardGalleryItem', galleryEl);
      if ($items.length < 2) return;
      const lastIndex = $items.length - 1;
      const $firstItem = $jq($items[0]);
      const $lastItem = $jq($items[lastIndex]);
      $firstItem.addClass('first-item');
      $lastItem.addClass('last-item');

      const getHeaderOffset = () => ($jq('.headerWrap').height() || 115) + pushBackDistance;

      const setSticky = () => {
        $items.not($lastItem).css({
          position: 'sticky',
          top: `${getHeaderOffset()}px`,
        });
      };

      const scenes: Array<{
        current: HTMLElement;
        getOffset: () => number;
        getDuration: () => number;
        pushBack?: { offset: (n: number) => { duration: (d: number) => void } };
        pushHidden?: { offset: (n: number) => { duration: (d: number) => void } };
        lastScene?: { offset: (n: number) => { duration: (d: number) => void } };
      }> = [];

      $items.each((index, currentEl) => {
        const $current = $jq(currentEl);
        const $prev = index > 0 ? $jq($items[index - 1]) : null;
        const $prevWrap = $prev ? $jq('.imgCardGalleryItemWrap', $prev) : null;
        const $prevPrev = index > 1 ? $jq($items[index - 2]) : null;
        const $prevPrevWrap = $prevPrev ? $jq('.imgCardGalleryItemWrap', $prevPrev) : null;

        const getOffset = () => {
          if (!$prev) return 0;
          const b = $prev.height();
          const c = $current.offset().top;
          return c - b - getHeaderOffset();
        };
        const getDuration = () => Math.max(1, $current.height());

        let pushBack: { offset: (n: number) => { duration: (d: number) => void } } | undefined;
        let pushHidden: { offset: (n: number) => { duration: (d: number) => void } } | undefined;
        let lastScene: { offset: (n: number) => { duration: (d: number) => void } } | undefined;

        if (index !== lastIndex && $prev && $prevWrap && $prevWrap.length) {
          pushBack = new winAnim.ScrollMagic!.Scene({
            triggerHook: 0,
            offset: getOffset(),
            duration: getDuration(),
            reverse: true,
          })
            .setTween($prevWrap, { opacity: 0.5, scale: 0.95, y: -pushBackDistance })
            .addTo(smController);
        }

        if ($prevPrev && $prevPrevWrap && $prevPrevWrap.length) {
          pushHidden = new winAnim.ScrollMagic!.Scene({
            triggerHook: 0,
            offset: getOffset(),
            duration: getDuration() / 3,
            reverse: true,
          })
            .setTween($prevPrevWrap, { opacity: 0 })
            .addTo(smController);
        }

        if (index === lastIndex && $prev && $prevWrap && $prevWrap.length) {
          lastScene = new winAnim.ScrollMagic!.Scene({
            triggerHook: 0,
            offset: getOffset() + getDuration() / 3,
            duration: getDuration() / 2,
            reverse: true,
          })
            .setTween($prevWrap, { opacity: 0, scale: 0.95, y: -pushBackDistance })
            .addTo(smController);
        }

        scenes.push({ current: currentEl, getOffset, getDuration, pushBack, pushHidden, lastScene });
      });

      setSticky();

      let resizeTimer: number | null = null;
      window.addEventListener('resize', () => {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          scenes.forEach((s) => {
            s.current.style.position = '';
            s.current.style.top = '';
          });
          scenes.forEach((s) => {
            s.pushBack?.offset(s.getOffset()).duration(s.getDuration());
            s.pushHidden?.offset(s.getOffset()).duration(s.getDuration() / 3);
            s.lastScene?.offset(s.getOffset() + s.getDuration() / 2.5).duration(s.getDuration() / 2.5);
          });
          setSticky();
        }, 250);
      });
    });
  }

  // .two scroll active class (matches script.js illyal)
  const checkTwoReveals = () => {
    document.querySelectorAll('.two').forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 150) el.classList.add('active');
      else el.classList.remove('active');
    });
  };
  window.addEventListener('scroll', checkTwoReveals, { passive: true });
  checkTwoReveals();

  // Smooth #anchor scroll with fixed header offset (matches script.js scrollToAnchor)
  const scrollToHashId = (id: string) => {
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const headerOffset = window.innerWidth < 1300 ? 80 : 142;
    const y = target.getBoundingClientRect().top + window.scrollY - headerOffset - 50;
    window.scrollTo({ top: Math.max(0, y), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };
  if (window.location.hash && window.location.hash.length > 1) {
    window.setTimeout(() => scrollToHashId(window.location.hash.slice(1)), 120);
  }
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      if (href === '#' || href.startsWith('#!')) return;
      try {
        const u = new URL(link.href, window.location.origin);
        if (u.pathname === window.location.pathname && u.origin === window.location.origin && u.hash.length > 1) {
          const targetId = u.hash.slice(1);
          if (document.getElementById(targetId)) {
            e.preventDefault();
            scrollToHashId(targetId);
          }
        }
      } catch {}
    });
  });

  // 13. Timed Promotional Popups (.popupAdv — e.g. /alumni newsletter & /performing-visual-arts scholarship)
  const popupAdvEl = document.querySelector('.popupAdv') as HTMLElement | null;
  const closeAdvPopups: Array<() => void> = [];
  if (popupAdvEl) {
    const slugKey = (window.location.pathname.replace(/\/+$/, '') || 'home').replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const cookieName = `bfc_popup_${slugKey}`;
    const delaySec = parseInt(document.querySelector('.popupAdvEdTime .Container')?.textContent?.trim() || '', 10);
    const delayMs = Number.isFinite(delaySec) && delaySec >= 0 ? delaySec * 1000 : 3000;
    const expiryDays = parseInt(document.querySelector('.popupAdvEdCookies .Container')?.textContent?.trim() || '', 10);
    const persistDays = Number.isFinite(expiryDays) && expiryDays > 0 ? expiryDays : 7;

    const getPopupCookie = (name: string) => {
      const prefix = `${name}=`;
      for (const raw of document.cookie.split(';')) {
        const c = raw.trim();
        if (c.startsWith(prefix)) return c.slice(prefix.length);
      }
      return '';
    };
    const setPopupCookie = (name: string, val: string, days: number) => {
      const d = new Date();
      d.setTime(d.getTime() + days * 86400000);
      document.cookie = `${name}=${val};expires=${d.toUTCString()};path=/`;
    };
    const openAdvPopup = () => {
      document.body.classList.add('popupAdv-active');
      popupAdvEl.style.display = 'block';
      window.requestAnimationFrame(() => popupAdvEl.classList.add('active'));
    };
    const closeAdvPopup = () => {
      document.body.classList.remove('popupAdv-active');
      popupAdvEl.classList.remove('active');
      window.setTimeout(() => {
        if (!popupAdvEl.classList.contains('active')) popupAdvEl.style.display = 'none';
      }, 240);
      setPopupCookie(cookieName, 'closed', persistDays);
    };
    closeAdvPopups.push(closeAdvPopup);

    popupAdvEl.querySelectorAll('.popupAdvClose, .popupAdvOverlay').forEach((closer) => {
      closer.addEventListener('click', (e) => {
        e.preventDefault();
        closeAdvPopup();
      });
    });
    document.querySelectorAll('.popupAdvEdBtn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openAdvPopup();
      });
    });
    document.querySelectorAll('.popupAdvEdReset').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/`;
      });
    });

    if (getPopupCookie(cookieName) !== 'closed') {
      window.setTimeout(openAdvPopup, delayMs);
    }
  }

  // 14. Global Escape & Keyboard activation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideMegaMenus();
      closeVideoModal();
      closeThankYouModal();
      closeLbModal();
      closeMobileMenu();
      closeAdvPopups.forEach((fn) => fn());
    }
  });
}
