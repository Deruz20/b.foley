import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from '/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';

const WORKSPACE = process.cwd();
const PROOF_DIR = path.resolve(WORKSPACE, 'artifacts/phase1.5-proof');
const SCRATCH_RESULTS = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/verify_parity_results.json';
const LOCAL_BASE = 'http://127.0.0.1:4399';

fs.mkdirSync(PROOF_DIR, { recursive: true });

async function startPreviewServer() {
  const proc = spawn('node', ['./node_modules/astro/bin/astro.mjs', 'preview', '--port', '4399', '--host', '127.0.0.1', '--ignore-lock'], {
    cwd: WORKSPACE,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Preview timeout')), 15000);
    const poll = async () => {
      try {
        const res = await fetch(`${LOCAL_BASE}/`);
        if (res.ok) {
          clearTimeout(timer);
          resolve();
          return;
        }
      } catch {}
      setTimeout(poll, 250);
    };
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Preview exited ${code}`));
    });
    poll();
  });
  return proc;
}

function rectsOverlap(a, b) {
  if (!a || !b) return false;
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

async function main() {
  const proc = await startPreviewServer();
  const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/google-chrome' });
  const failures = [];
  const report = {
    viewports: {},
    megaMenus: {},
    interactions: {},
    interiorChecks: [],
    consoleErrors: [],
    pageErrors: [],
  };

  try {
    // 1. Desktop Viewports: 1280x800, 1366x768, 1440x900 on Homepage
    for (const [vw, vh] of [[1280, 800], [1366, 768], [1440, 900]]) {
      const page = await browser.newPage({ viewport: { width: vw, height: vh } });
      const errs = [];
      page.on('pageerror', (e) => errs.push(`pageerror@${vw}: ${e.message}`));
      page.on('console', (m) => {
        if (m.type() === 'error') errs.push(`console@${vw}: ${m.text()}`);
      });

      await page.goto(`${LOCAL_BASE}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(800);

      const layout = await page.evaluate(() => {
        const iw = window.innerWidth;
        const sw = document.documentElement.scrollWidth;
        const btns = Array.from(document.querySelectorAll('.headerBtns a'));
        const applyBtn = btns.find((a) => a.textContent?.toUpperCase().includes('APPLY'));
        const eventsBtn = btns.find((a) => a.textContent?.toUpperCase().includes('EVENTS'));
        const accBtn = document.getElementById('accessibilityBtn');
        const menuLinks = Array.from(document.querySelectorAll('.headerMenu a')).map((a) => ({
          text: a.textContent?.trim(),
          href: a.getAttribute('href'),
          rect: a.getBoundingClientRect().toJSON(),
        }));
        const heroP = document.querySelector('.videoBannerParagraph');
        const leawoodLoaded = Array.from(document.fonts).some(
          (f) => f.family.includes('ITC Leawood') && f.status === 'loaded'
        );
        const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
          src: img.getAttribute('src'),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }));
        return {
          iw,
          sw,
          applyRect: applyBtn?.getBoundingClientRect().toJSON(),
          eventsRect: eventsBtn?.getBoundingClientRect().toJSON(),
          accRect: accBtn?.getBoundingClientRect().toJSON(),
          menuLinks,
          heroPCss: heroP ? { fontFamily: getComputedStyle(heroP).fontFamily, fontSize: getComputedStyle(heroP).fontSize } : null,
          leawoodLoaded,
          brokenImgs: imgs.filter((i) => !i.complete || i.naturalWidth === 0),
        };
      });

      if (layout.sw > layout.iw) {
        failures.push(`Horizontal overflow at ${vw}x${vh}: scrollWidth ${layout.sw} > innerWidth ${layout.iw}`);
      }
      if (!layout.eventsRect || layout.eventsRect.width < 50 || layout.eventsRect.right > layout.iw - 12) {
        failures.push(`EVENTS & SUPPORT US clipped or missing at ${vw}x${vh}: right=${layout.eventsRect?.right} vs limit ${layout.iw - 12}`);
      }
      if (!layout.applyRect || layout.applyRect.width < 50 || layout.applyRect.right > layout.iw - 12) {
        failures.push(`APPLY NOW clipped or missing at ${vw}x${vh}: right=${layout.applyRect?.right}`);
      }
      if (rectsOverlap(layout.accRect, layout.eventsRect) || rectsOverlap(layout.accRect, layout.applyRect)) {
        failures.push(`Accessibility button overlaps header CTAs at ${vw}x${vh}`);
      }
      if (!layout.leawoodLoaded) {
        failures.push(`ITC Leawood W03 Bold font not loaded at ${vw}x${vh}`);
      }
      if (layout.brokenImgs.length > 0) {
        failures.push(`Broken hero/home imgs at ${vw}: ${JSON.stringify(layout.brokenImgs)}`);
      }

      if (vw === 1280) {
        await page.screenshot({ path: path.join(PROOF_DIR, 'home_top_1280x800.png') });
      }

      // Test hovering ALL 7 MegaMenus + Current Families at this desktop viewport
      await page.hover('.utilityBarDropDown > ul > li > a');
      await page.waitForTimeout(200);
      const cfOpen = await page.evaluate(() => {
        const dd = document.querySelector('.utilDD');
        const links = dd ? dd.querySelectorAll('a').length : 0;
        return { display: dd ? getComputedStyle(dd).display : 'none', links };
      });
      if (cfOpen.display === 'none' || cfOpen.links < 15) {
        failures.push(`Current Families dropdown failed at ${vw}: display=${cfOpen.display}, links=${cfOpen.links}`);
      }
      await page.mouse.move(10, 10);

      const triggers = [
        ['mmaa', 'mma', 'About BFC'],
        ['mmbb', 'mmb', 'Admissions'],
        ['mmcc', 'mmc', 'Academics'],
        ['mmdd', 'mmd', 'Student Life'],
        ['mmee', 'mme', 'Athletics'],
        ['mmff', 'mmf', 'Faith'],
        ['mmhh', 'mmh', 'Alumni'],
      ];
      report.megaMenus[`${vw}`] = {};
      for (const [trigCls, panelCls, label] of triggers) {
        await page.hover(`.headerMenu .${trigCls}`);
        await page.waitForTimeout(180);
        const mm = await page.evaluate((pCls) => {
          const wrap = document.querySelector('.megaMenu');
          const panel = wrap?.querySelector(`.${pCls}`);
          const img = panel?.querySelector('.mmContentImage img');
          const rect = wrap?.getBoundingClientRect().toJSON();
          return {
            wrapDisplay: wrap ? getComputedStyle(wrap).display : 'none',
            panelDisplay: panel ? getComputedStyle(panel).display : 'none',
            rect,
            imgComplete: img ? img.complete && img.naturalWidth > 0 : false,
            imgSrc: img?.getAttribute('src'),
            linkCount: panel?.querySelectorAll('.mmMenuWrap a').length || 0,
          };
        }, panelCls);
        report.megaMenus[`${vw}`][label] = mm;
        if (mm.wrapDisplay !== 'block' || mm.panelDisplay !== 'block' || !mm.rect || mm.rect.width < 500 || mm.rect.right > vw || !mm.imgComplete) {
          failures.push(`MegaMenu "${label}" broken at ${vw}: ${JSON.stringify(mm)}`);
        }
        if (vw === 1366 && label === 'Admissions') {
          await page.screenshot({ path: path.join(PROOF_DIR, 'home_megamenu_admissions_1366x768.png') });
        }
        if (vw === 1440 && label === 'Athletics') {
          await page.screenshot({ path: path.join(PROOF_DIR, 'home_megamenu_athletics_1440x900.png') });
        }
      }

      // Scroll sticky state + MegaMenu screenshot at 1280x800
      if (vw === 1280) {
        await page.evaluate(() => window.scrollTo(0, 380));
        await page.waitForTimeout(250);
        await page.hover('.headerMenu .mmbb');
        await page.waitForTimeout(200);
        const stuckOk = await page.evaluate(() => {
          const h = document.querySelector('.headerTwo');
          const mm = document.querySelector('.megaMenu');
          const ev = Array.from(document.querySelectorAll('.headerBtns a')).find((a) => a.textContent?.toUpperCase().includes('EVENTS'));
          return {
            hasStuck: h?.classList.contains('stuck'),
            mmVisible: mm ? getComputedStyle(mm).display === 'block' : false,
            eventsRight: ev?.getBoundingClientRect().right,
          };
        });
        if (!stuckOk.hasStuck || !stuckOk.mmVisible || (stuckOk.eventsRight ?? 9999) > vw - 12) {
          failures.push(`Scrolled sticky header/megamenu failed at 1280: ${JSON.stringify(stuckOk)}`);
        }
        await page.screenshot({ path: path.join(PROOF_DIR, 'home_scrolled_megamenu_1280x800.png') });
      }

      // Interactions on 1366x768 homepage
      if (vw === 1366) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.click('[data-tab="Athletics"]');
        await page.waitForTimeout(150);
        const tabActive = await page.evaluate(() => document.querySelector('.tabcontentWrap > div[data-tab="Athletics"]')?.classList.contains('active'));
        await page.click('.videoBannerWrap .video-popup');
        await page.waitForTimeout(200);
        const modalOpen = await page.evaluate(() => document.getElementById('bfcVideoModal')?.style.display);
        await page.keyboard.press('Escape');
        report.interactions = { statsTabActive: tabActive, videoModalOpened: modalOpen };
        if (!tabActive || modalOpen !== 'flex') {
          failures.push(`Homepage interactive widget failure: ${JSON.stringify(report.interactions)}`);
        }
      }

      report.viewports[`${vw}x${vh}`] = { layout, errs };
      report.consoleErrors.push(...errs);
      await page.close();
    }

    // 2. Mobile 390x844 Check + Mobile Drawer
    {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const errs = [];
      page.on('pageerror', (e) => errs.push(`mobile pageerror: ${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') errs.push(`mobile console: ${m.text()}`); });
      await page.goto(`${LOCAL_BASE}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(600);
      const mob = await page.evaluate(() => ({
        iw: window.innerWidth,
        sw: document.documentElement.scrollWidth,
        burgerVisible: getComputedStyle(document.querySelector('.headerMobileMenu')).display !== 'none',
      }));
      if (mob.sw > mob.iw || !mob.burgerVisible) {
        failures.push(`Mobile home issue: ${JSON.stringify(mob)}`);
      }
      await page.screenshot({ path: path.join(PROOF_DIR, 'home_mobile_390x844.png') });
      await page.click('.headerMobileMenu .burgerOne');
      await page.waitForTimeout(300);
      const drawerActive = await page.evaluate(() => document.querySelector('.mobileMenuOne')?.classList.contains('active'));
      if (!drawerActive) failures.push('Mobile drawer did not open');
      await page.close();
    }

    // 3. Key Interior Routes Playwright Verification + Screenshots
    const interiorTargets = [
      ['/contact-us', 'contact_us_with_map_1366x768.png', async (page) => {
        const ifrLoc = page.locator('iframe[src*="google.com/maps/embed"]');
        await ifrLoc.scrollIntoViewIfNeeded();
        await page.waitForTimeout(3800);
        const res = await page.evaluate(() => {
          const ifr = document.querySelector('iframe[src*="google.com/maps/embed"]');
          const rect = ifr?.getBoundingClientRect();
          return { hasMap: !!ifr, w: rect?.width || 0, h: rect?.height || 0, left: rect?.left || 0 };
        });
        if (!res.hasMap || res.w < 300 || res.h < 400 || res.left < 300) failures.push(`/contact-us map missing/wrapped/collapsed: ${JSON.stringify(res)}`);
        return res;
      }],
      ['/staff-directory', 'staff_directory_1366x768.png', async (page) => {
        const count = await page.evaluate(() => document.querySelectorAll('[style*="background-image"]').length);
        if (count < 20) failures.push(`/staff-directory low portrait count: ${count}`);
        return { portraitBgs: count };
      }],
      ['/football', 'football_sidebar_video_1366x768.png', async (page) => {
        const res = await page.evaluate(() => ({
          sideLinks: document.querySelectorAll('.sidebar a, .leftMenu a').length,
          iframes: document.querySelectorAll('iframe[src*="youtube"]').length,
        }));
        if (res.sideLinks < 10 || res.iframes < 2) failures.push(`/football missing sidebar/video: ${JSON.stringify(res)}`);
        return res;
      }],
      ['/academic-success', 'academic_success_accordions_1366x768.png', async (page) => {
        const acc = page.locator('#mainArea .accordionBtn').nth(1);
        await acc.scrollIntoViewIfNeeded();
        await acc.click();
        await page.waitForTimeout(150);
        const openCount = await page.evaluate(() => document.querySelectorAll('#mainArea .accordion.active').length);
        if (openCount < 1) failures.push('/academic-success accordion did not activate');
        return { activeAccordions: openCount };
      }],
      ['/donate', 'donate_form_1366x768.png', async (page) => {
        const inputs = await page.evaluate(() => document.querySelectorAll('main form input, main form select').length);
        if (inputs < 5) failures.push(`/donate form inputs low: ${inputs}`);
        return { formInputs: inputs };
      }],
      ['/affording-bfc', null, async (page) => {
        const s = await page.evaluate(() => ({ side: document.querySelectorAll('.sidebar a, .leftMenu a').length, pdfs: document.querySelectorAll('a[href*=".pdf"]').length }));
        if (s.side < 10 || s.pdfs < 5) failures.push(`/affording-bfc low sidebar/pdfs: ${JSON.stringify(s)}`);
        return s;
      }],
      ['/safety-and-preparedness', null, async (page) => {
        const s = await page.evaluate(() => ({ side: document.querySelectorAll('.sidebar a, .leftMenu a').length, pdfs: document.querySelectorAll('a[href*=".pdf"]').length }));
        if (s.side < 5 || s.pdfs < 5) failures.push(`/safety-and-preparedness missing sidebar/pdfs: ${JSON.stringify(s)}`);
        return s;
      }],
      ['/championships-and-honors', null, async (page) => {
        const s = await page.evaluate(() => ({ acc: document.querySelectorAll('.accordion').length, side: document.querySelectorAll('.sidebar a, .leftMenu a').length }));
        if (s.acc < 20 || s.side < 10) failures.push(`/championships-and-honors missing accordions/sidebar: ${JSON.stringify(s)}`);
        return s;
      }],
      ['/calendar', null, async (page) => {
        const c = await page.evaluate(() => document.querySelectorAll('.bfc-calendar-box').length);
        if (c < 2) failures.push(`/calendar missing widgets: ${c}`);
        return { calendars: c };
      }],
      ['/athletics-calendar', null, async (page) => {
        const c = await page.evaluate(() => document.querySelectorAll('.bfc-calendar-box').length);
        if (c < 1) failures.push(`/athletics-calendar missing widget: ${c}`);
        return { calendars: c };
      }],
      ['/baseball', null, null],
      ['/wrestling', null, null],
      ['/search', null, null],
      ['/support', null, null],
      ['/admissions-portal', null, null],
      ['/2025-around-the-world-annual-auction', null, null],
    ];

    for (const [route, shotName, customFn] of interiorTargets) {
      const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
      const errs = [];
      page.on('pageerror', (e) => errs.push(`pageerror@${route}: ${e.message}`));
      page.on('console', (m) => { if (m.type() === 'error') errs.push(`console@${route}: ${m.text()}`); });

      const resp = await page.goto(`${LOCAL_BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(700);
      const status = resp?.status() || 0;
      const metrics = await page.evaluate(() => ({
        iw: window.innerWidth,
        sw: document.documentElement.scrollWidth,
        brokenImgs: Array.from(document.querySelectorAll('img')).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      }));
      let extra = {};
      if (customFn) extra = await customFn(page);
      if (shotName) {
        if (route !== '/contact-us') {
          await page.evaluate(() => window.scrollTo(0, 520));
          await page.waitForTimeout(300);
        }
        await page.screenshot({ path: path.join(PROOF_DIR, shotName) });
      }
      if (status !== 200) failures.push(`Route ${route} returned HTTP ${status}`);
      if (metrics.sw > metrics.iw) failures.push(`Overflow on ${route}: ${metrics.sw} > ${metrics.iw}`);
      if (metrics.brokenImgs.length > 0) failures.push(`Broken imgs on ${route}: ${metrics.brokenImgs.join(', ')}`);
      if (errs.length > 0) {
        // Ignore harmless external third-party XHR inside embeds if not first-party
        const firstPartyErrs = errs.filter((e) => !e.includes('doubleclick') && !e.includes('googleads'));
        report.consoleErrors.push(...firstPartyErrs);
      }
      report.interiorChecks.push({ route, status, ...metrics, ...extra, errsCount: errs.length });
      await page.close();
    }
  } finally {
    await browser.close();
    proc.kill('SIGTERM');
  }

  if (report.consoleErrors.length > 0 || report.pageErrors.length > 0) {
    failures.push(`Console/page errors detected: ${report.consoleErrors.slice(0, 5).join(' | ')}`);
  }
  fs.writeFileSync(SCRATCH_RESULTS, JSON.stringify({ failures, report }, null, 2));
  console.log(`Verification finished. Failures: ${failures.length}, Console errors recorded: ${report.consoleErrors.length}`);
  if (failures.length > 0) {
    console.error('FAILURES:\n - ' + failures.join('\n - '));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
