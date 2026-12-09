import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import * as cheerio from '/home/hassan-hatim/.npm-global/lib/node_modules/cheerio/dist/esm/index.js';
import { chromium } from '/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';

const WORKSPACE = process.cwd();
const REF_DIR = path.resolve(WORKSPACE, '../bishop_foley');
const SCRATCH_DIR = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch';
const PROOF_DIR = path.resolve(WORKSPACE, 'artifacts/phase1.5-proof');
const MATRIX_PATH = path.resolve(WORKSPACE, 'artifacts/FULL_DOM_DIFF_MATRIX.md');
const LEDGER_PATH = path.resolve(WORKSPACE, 'artifacts/PARITY_DEFECT_LEDGER.md');
const CACHE_PATH = path.join(SCRATCH_DIR, 'ref_full_dom_cache.json');
const LOCAL_BASE = 'http://127.0.0.1:4399';

fs.mkdirSync(SCRATCH_DIR, { recursive: true });
fs.mkdirSync(PROOF_DIR, { recursive: true });

function normalizeRouteKey(rawUrl, baseOrigin = 'https://www.bishopfoley.org') {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (
    !trimmed ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('javascript:')
  ) {
    return null;
  }
  try {
    const parsed = new URL(trimmed, baseOrigin);
    if (!parsed.hostname.includes('bishopfoley.org')) return null;
    if (parsed.pathname.startsWith('/get/files')) return null;
    if (/\.(pdf|png|jpe?g|gif|svg|webp|webm|mp4|css|js|ico|docx?|xlsx?)$/i.test(parsed.pathname)) {
      return null;
    }
    let cleanPath = parsed.pathname.replace(/\/+$/, '') || '/';
    // Strip trailing .html if came from saved snapshot relative links
    cleanPath = cleanPath.replace(/\.html?$/i, '') || '/';
    return {
      rawPath: cleanPath,
      lowerPath: cleanPath.toLowerCase(),
    };
  } catch {
    return null;
  }
}

function extractMetrics($, rootSelector = '#mainArea') {
  let root = $(rootSelector);
  if (!root.length) root = $('main');
  if (!root.length) root = $('body');

  const clone = root.clone();
  clone.find('script, style, noscript').remove();

  const sections = clone.find('.contentArea, .callout, .videoBanner, .pageBanner, section').length;
  const h1 = clone.find('h1').length;
  const h2 = clone.find('h2').length;
  const h3 = clone.find('h3').length;
  const h4 = clone.find('h4').length;
  const headingsList = clone
    .find('h1, h2, h3, h4')
    .map((_, el) => $(el).text().replace(/\s+/g, ' ').trim())
    .get()
    .filter(Boolean)
    .slice(0, 15);

  const pCount = clone.find('p').filter((_, el) => $(el).text().trim().length > 0).length;
  const liCount = clone.find('li').length;
  const textChars = clone.text().replace(/\s+/g, ' ').trim().length;

  const iframeSrcs = clone
    .find('iframe')
    .map((_, el) => $(el).attr('src') || $(el).attr('data-src') || 'inline-iframe')
    .get();

  const videoSrcs = clone
    .find('video, video source')
    .map((_, el) => $(el).attr('src') || $(el).attr('poster') || '')
    .get()
    .filter(Boolean);
  const videoCount = clone.find('video').length;

  const formCount = clone.find('form').length;
  const inputCount = clone.find('input:not([type="hidden"]), textarea, select, button[type="submit"]').length;
  const calendarWidgetCount = clone.find('.bfc-calendar-box, iframe[src*="styledcalendar"]').length;
  const tableCount = clone.find('table:not(.bfc-cal-table)').length;
  const tableRowCount = clone.find('table:not(.bfc-cal-table) tr').length;

  const accordionsTabs = clone.find(
    '.accordionBtn, .accordionHeader, .accordionItem, .tabNav a, .tabNav button, .tabsBtn, .tabsTwo .tab, [role="tab"], details, .mwAccordion, .faqItem, .panel-heading'
  ).length;

  const sidebarLinks = clone.find('.leftMenu a, .sidebar a, .subNav a, .sideMenu a').length;

  const pdfLinks = clone
    .find('a')
    .map((_, el) => $(el).attr('href') || '')
    .get()
    .filter((href) => /\.(pdf|docx?|xlsx?)($|\?)/i.test(href) || /\/get\/files\//i.test(href));

  const imgs = clone.find('img').length;
  const imgSrcs = clone
    .find('img')
    .map((_, el) => $(el).attr('src') || $(el).attr('data-src') || '')
    .get()
    .filter(Boolean);

  const bgImgs = [];
  clone.find('[style*="background"]').each((_, el) => {
    const st = $(el).attr('style') || '';
    for (const m of st.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)\s]+))\s*\)/gi)) {
      const s = (m[1] || m[2] || m[3] || '').trim();
      if (s && !s.startsWith('data:')) bgImgs.push(s);
    }
  });

  // Collect all internal <a href> rendered in full DOM if needed
  const internalHrefs = $('a[href]')
    .map((_, el) => $(el).attr('href') || '')
    .get()
    .filter((h) => h.startsWith('/') && !h.startsWith('//') && !h.startsWith('/files/') && !h.startsWith('/images/') && !h.startsWith('/videos/') && !h.startsWith('/get/files/'));

  return {
    sections,
    h1,
    h2,
    h3,
    h4,
    headingsTotal: h1 + h2 + h3 + h4,
    headingsList,
    pCount,
    liCount,
    textChars,
    iframes: iframeSrcs.length,
    iframeSrcs,
    nonCalIframes: iframeSrcs.filter((s) => !s.includes('styledcalendar.com')).length,
    calendars: calendarWidgetCount,
    videos: videoCount,
    videoSrcs,
    forms: formCount,
    inputs: inputCount,
    tables: tableCount,
    tableRows: tableRowCount,
    accordionsTabs,
    sidebarLinks,
    pdfs: pdfLinks.length,
    pdfLinks,
    imgs,
    imgSrcs,
    bgImgs: bgImgs.length,
    bgImgUrls: bgImgs,
    internalHrefs,
  };
}

function getMainHtml($) {
  let root = $('#mainArea .mwPageArea');
  if (!root.length) root = $('#mainArea');
  if (!root.length) root = $('main');
  const clone = root.clone();
  clone.find('script').remove();
  return clone.html() || '';
}

async function fetchHtml(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      },
    });
    const text = await res.text();
    return { status: res.status, finalUrl: res.url, html: text };
  } catch (err) {
    return { status: 0, finalUrl: url, html: '', error: String(err) };
  } finally {
    clearTimeout(timeout);
  }
}

async function startPreviewServer() {
  const proc = spawn('node', ['./node_modules/astro/bin/astro.mjs', 'preview', '--port', '4399', '--host', '127.0.0.1', '--ignore-lock'], {
    cwd: WORKSPACE,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Preview server timeout')), 15000);
    const check = async () => {
      try {
        const res = await fetch(`${LOCAL_BASE}/`);
        if (res.ok) {
          clearTimeout(timer);
          resolve();
          return;
        }
      } catch {}
      setTimeout(check, 250);
    };
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Preview exited prematurely with ${code}`));
    });
    check();
  });
  return proc;
}

async function main() {
  console.log('1. Reading canonical origin and local ../bishop_foley snapshots...');
  const homeSnap = fs.readFileSync(path.join(REF_DIR, 'Home.html'), 'utf8');
  const $homeSnap = cheerio.load(homeSnap);
  const canonicalHome =
    $homeSnap('link[rel="canonical"]').attr('href') ||
    $homeSnap('meta[property="og:url"]').attr('content') ||
    'https://www.bishopfoley.org/';
  const REF_ORIGIN = new URL(canonicalHome).origin;
  console.log(`   Canonical Origin: ${REF_ORIGIN}`);

  const snapshotByLowerPath = new Map();
  const routeMap = new Map(); // lowerPath -> { lowerPath, refPath, sources: Set }

  const registerRoute = (raw, source) => {
    const norm = normalizeRouteKey(raw, REF_ORIGIN);
    if (!norm) return;
    if (!routeMap.has(norm.lowerPath)) {
      routeMap.set(norm.lowerPath, {
        lowerPath: norm.lowerPath,
        refPath: norm.rawPath,
        sources: new Set([source]),
      });
    } else {
      const entry = routeMap.get(norm.lowerPath);
      entry.sources.add(source);
      // Prefer explicit mixed-case or deeper source over generic
      if (entry.refPath === entry.lowerPath && norm.rawPath !== norm.lowerPath) {
        entry.refPath = norm.rawPath;
      }
    }
  };

  for (const file of fs.readdirSync(REF_DIR)) {
    if (!file.endsWith('.html')) continue;
    const html = fs.readFileSync(path.join(REF_DIR, file), 'utf8');
    const savedMatch = html.match(/saved from url=\(\d+\)(https?:\/\/[^\s>]+)/i);
    const $s = cheerio.load(html);
    const canonUrl =
      $s('link[rel="canonical"]').attr('href') ||
      $s('meta[property="og:url"]').attr('content') ||
      savedMatch?.[1];
    if (canonUrl && canonUrl.includes('bishopfoley.org')) {
      const norm = normalizeRouteKey(canonUrl, REF_ORIGIN);
      if (norm) {
        snapshotByLowerPath.set(norm.lowerPath, { file, html, url: canonUrl });
        registerRoute(norm.rawPath, `snapshot:${file}`);
      }
    } else if (file.includes('FACTS')) {
      // External FACTS portal snapshot
      registerRoute('/admissions-portal', `snapshot:${file}`);
    } else if (file.includes('Support')) {
      registerRoute('/support', `snapshot:${file}`);
    }
  }

  console.log(`   Loaded ${snapshotByLowerPath.size} local bishopfoley.org HTML snapshots.`);

  const useCached = process.argv.includes('--cached') && fs.existsSync(CACHE_PATH);
  let liveHomeAudit = { heroPCss: 'cached' };

  if (useCached) {
    console.log('2-3. Using cached 206-route reference DOM from scratch cache (--cached)...');
    const cachedObj = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    for (const [k, v] of Object.entries(cachedObj)) {
      if (!routeMap.has(k)) {
        routeMap.set(k, { lowerPath: k, refPath: v.refPath || k, sources: new Set([v.sourceUsed || 'cache']) });
      }
    }
    const localSubpages = JSON.parse(fs.readFileSync(path.join(WORKSPACE, 'src/data/subpages.json'), 'utf8'));
    for (const slug of Object.keys(localSubpages)) registerRoute(slug, 'local:subpages.json');
    for (const p of ['/calendar', '/athletics-calendar', '/contact-us', '/support', '/admissions-portal', '/search']) {
      registerRoute(p, 'local:custom-page');
    }
  } else {
    // 2. Inspect live homepage with Playwright & capture visual + computed proof
    console.log('2. Inspecting live benchmark with Playwright (hero metrics + nav inventory)...');
    const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/google-chrome' });
    const livePage = await browser.newPage({ viewport: { width: 1366, height: 800 } });
    await livePage.goto(REF_ORIGIN, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
    await livePage.waitForTimeout(1500);
    await livePage.screenshot({ path: path.join(PROOF_DIR, 'live_home_hero_1366.png') });

    liveHomeAudit = await livePage.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a[href]')).map((a) => ({
      href: a.getAttribute('href') || '',
      text: a.textContent?.replace(/\s+/g, ' ').trim() || '',
      inHeader: !!a.closest('#headerArea, header'),
      inFooter: !!a.closest('#footerArea, footer'),
      inMain: !!a.closest('#mainArea, main'),
      inMegaMenu: !!a.closest('.megaMenu'),
      inFamilies: !!a.closest('.utilDD'),
    }));

    const h1 = document.querySelector('.videoBannerTitle, h1');
    const heroP = document.querySelector('.videoBannerParagraph');
    const heroWrap = document.querySelector('.videoBannerWrap');
    const ev = Array.from(document.querySelectorAll('.btnHalfRoundBlack a, .headerBtns a')).find((a) =>
      a.textContent?.toLowerCase().includes('events')
    );
    const app = Array.from(document.querySelectorAll('.btnHalfRoundYellow a, .headerBtns a')).find((a) =>
      a.textContent?.toLowerCase().includes('apply')
    );
    const fonts = Array.from(document.fonts).map((f) => ({
      family: f.family,
      weight: f.weight,
      status: f.status,
    }));

    return {
      anchors,
      viewportWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      applyRect: app?.getBoundingClientRect(),
      eventsRect: ev?.getBoundingClientRect(),
      h1Css: h1
        ? {
            fontFamily: getComputedStyle(h1).fontFamily,
            fontSize: getComputedStyle(h1).fontSize,
            color: getComputedStyle(h1).color,
            textShadow: getComputedStyle(h1).textShadow,
          }
        : null,
      heroPCss: heroP
        ? {
            fontFamily: getComputedStyle(heroP).fontFamily,
            fontSize: getComputedStyle(heroP).fontSize,
            fontWeight: getComputedStyle(heroP).fontWeight,
            color: getComputedStyle(heroP).color,
            webkitTextStroke: getComputedStyle(heroP).webkitTextStroke,
            textShadow: getComputedStyle(heroP).textShadow,
            fontVariant: getComputedStyle(heroP).fontVariant,
            lineHeight: getComputedStyle(heroP).lineHeight,
          }
        : null,
      heroBgCss: heroWrap
        ? {
            backgroundImage: getComputedStyle(heroWrap).backgroundImage,
            opacity: getComputedStyle(heroWrap).opacity,
          }
        : null,
      loadedFonts: fonts.filter((f) => f.status === 'loaded'),
    };
  });

  // Also test hover mega menu on live benchmark and capture Admissions screenshot
  await livePage.evaluate(() => window.scrollTo(0, 350));
  await livePage.waitForTimeout(400);
  await livePage.hover('.headerMenu .mmbb').catch(() => {});
  await livePage.waitForTimeout(500);
  const liveMegaRect = await livePage.evaluate(() => {
    const mm = document.querySelector('.megaMenu .mmb');
    const mmWrap = document.querySelector('.megaMenu');
    return {
      megaDisplay: mmWrap ? getComputedStyle(mmWrap).display : null,
      mmbDisplay: mm ? getComputedStyle(mm).display : null,
      mmbBg: mm?.querySelector('.mmContentWrap') ? getComputedStyle(mm.querySelector('.mmContentWrap')).backgroundColor : null,
      mmMenuBg: mm?.querySelector('.mmMenuWrap') ? getComputedStyle(mm.querySelector('.mmMenuWrap')).backgroundColor : null,
      rect: mmWrap?.getBoundingClientRect(),
    };
  });
  await livePage.screenshot({ path: path.join(PROOF_DIR, 'live_megamenu_1366.png') });
  await livePage.close();
  await browser.close();

  fs.writeFileSync(
    path.join(SCRATCH_DIR, 'live_hero_computed.json'),
    JSON.stringify({ liveHomeAudit: { ...liveHomeAudit, anchors: `[${liveHomeAudit.anchors.length}]` }, liveMegaRect }, null, 2)
  );

  for (const a of liveHomeAudit.anchors) {
    const src = a.inFamilies
      ? 'current-families'
      : a.inMegaMenu
        ? 'mega-menu'
        : a.inHeader
          ? 'header'
          : a.inFooter
            ? 'footer'
            : 'homepage-cta';
    registerRoute(a.href, src);
  }

  // Add all routes from local src/data/subpages.json and navigation.ts so we catch any local extras or mismatches
  const localSubpages = JSON.parse(fs.readFileSync(path.join(WORKSPACE, 'src/data/subpages.json'), 'utf8'));
  for (const slug of Object.keys(localSubpages)) {
    registerRoute(slug, 'local:subpages.json');
  }
  const navTs = fs.readFileSync(path.join(WORKSPACE, 'src/data/navigation.ts'), 'utf8');
  for (const m of navTs.matchAll(/href:\s*'([^']+)'/g)) {
    if (m[1].startsWith('/')) registerRoute(m[1], 'local:navigation.ts');
  }
  for (const p of ['/calendar', '/athletics-calendar', '/contact-us', '/support', '/admissions-portal', '/search']) {
    registerRoute(p, 'local:custom-page');
  }

  console.log(`   Initial Master Inventory: ${routeMap.size} unique routes.`);

  // 3. Fetch EVERY live reference route & recursively discover sidebar/interior links (wave 1 -> wave 2)
  var refCache = {};
  const fetchQueue = Array.from(routeMap.values());
  const visitedLive = new Set();

  async function processLiveBatch(items, discoverLinks = true) {
    const concurrency = 6;
    let idx = 0;
    async function worker() {
      while (idx < items.length) {
        const item = items[idx++];
        if (!item || visitedLive.has(item.lowerPath)) continue;
        visitedLive.add(item.lowerPath);

        const targetUrl = `${REF_ORIGIN}${item.refPath === '/' ? '/' : item.refPath}`;
        let res = await fetchHtml(targetUrl);
        if (res.status >= 400 && item.refPath !== item.lowerPath) {
          res = await fetchHtml(`${REF_ORIGIN}${item.lowerPath}`);
        }

        // Fall back to local snapshot if live returned non-200 or empty
        let htmlUsed = res.html;
        let sourceUsed = `live:${res.status}`;
        if ((res.status !== 200 || !htmlUsed) && snapshotByLowerPath.has(item.lowerPath)) {
          htmlUsed = snapshotByLowerPath.get(item.lowerPath).html;
          sourceUsed = `snapshot:${snapshotByLowerPath.get(item.lowerPath).file}`;
        }

        if (htmlUsed) {
          const $ref = cheerio.load(htmlUsed);
          const metrics = extractMetrics($ref, '#mainArea');
          const title = $ref('title').first().text().trim();
          const bannerTitle = $ref('.pageBannerTitle, .bannerTitle, #pageBanner h1').first().text().trim();
          const bannerDesc = $ref('.pageBannerParagraph, .pageBannerDesc, .bannerDesc').first().text().trim();
          let bannerBg = '';
          const bannerWrap = $ref('.pageBannerWrap, .pageBannerInner, .pageBanner').first();
          if (bannerWrap.length) {
            const st = bannerWrap.attr('style') || '';
            const m = st.match(/url\(['"]?([^'")]+)['"]?\)/i);
            if (m) bannerBg = m[1];
          }

          if (discoverLinks) {
            // Discover interior sidebar links & prominent sub-page CTAs (exclude noise like /Calendar?day=...)
            $ref('#mainArea .leftMenu a[href], #mainArea .sidebar a[href], #mainArea .contentArea a[href], #mainArea .callout a[href]').each(
              (_, el) => {
                const href = $ref(el).attr('href') || '';
                if (href.includes('?') || href.includes('#')) return;
                // Avoid scraping 200 individual old news posts unless linked from sidebar/CTA
                const norm = normalizeRouteKey(href, REF_ORIGIN);
                if (norm && !norm.lowerPath.startsWith('/news/20') && !norm.lowerPath.startsWith('/events/20')) {
                  registerRoute(href, `discovered:${item.lowerPath}`);
                }
              }
            );
          }

          refCache[item.lowerPath] = {
            lowerPath: item.lowerPath,
            refPath: item.refPath,
            status: res.status,
            finalPath: (() => {
              try {
                return new URL(res.finalUrl).pathname;
              } catch {
                return item.refPath;
              }
            })(),
            sourceUsed,
            title,
            bannerTitle,
            bannerDesc,
            bannerBg,
            metrics,
            mainHtml: getMainHtml($ref),
          };
        } else {
          refCache[item.lowerPath] = {
            lowerPath: item.lowerPath,
            refPath: item.refPath,
            status: res.status,
            sourceUsed,
            title: '',
            metrics: null,
            mainHtml: '',
          };
        }
      }
    }
    await Promise.all(Array.from({ length: concurrency }, worker));
  }

  console.log('3. Fetching live reference pages (Wave 1: menus & snapshots)...');
  await processLiveBatch(fetchQueue, true);

  const wave2Items = Array.from(routeMap.values()).filter((x) => !visitedLive.has(x.lowerPath));
  if (wave2Items.length > 0) {
    console.log(`   Fetching newly discovered interior routes (Wave 2: ${wave2Items.length} routes)...`);
    await processLiveBatch(wave2Items, false);
  }

  fs.writeFileSync(CACHE_PATH, JSON.stringify(refCache, null, 2));
  console.log(`   Cached ${Object.keys(refCache).length} reference route DOM payloads to scratch cache.`);
  }
  if (typeof refCache === 'undefined') {
    var refCache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  }

  // 4. Start local Astro preview server and diff EVERY route
  console.log('4. Starting local Astro preview server and comparing DOM structure across all routes...');
  const serverProc = await startPreviewServer();
  const rows = [];
  const defects = [];

  try {
    const allRoutes = Array.from(routeMap.values()).sort((a, b) => a.lowerPath.localeCompare(b.lowerPath));
    const globalLinkStatusCache = new Map();
    for (const entry of allRoutes) {
      const refData = refCache[entry.lowerPath];
      const localRes = await fetchHtml(`${LOCAL_BASE}${entry.lowerPath}`);
      globalLinkStatusCache.set(entry.lowerPath, localRes.status);

      const $loc = localRes.status === 200 ? cheerio.load(localRes.html) : null;
      const locMetrics = $loc ? extractMetrics($loc, '#mainArea') : null;

      // Check local image + bg existence on disk inside dist/ for relative assets
      const missingImgs = [];
      if (locMetrics) {
        for (const src of [...locMetrics.imgSrcs, ...locMetrics.bgImgUrls]) {
          if (src.startsWith('/') && !src.startsWith('//')) {
            const diskPath = path.join(WORKSPACE, 'dist', decodeURIComponent(src.split('?')[0]));
            if (!fs.existsSync(diskPath)) missingImgs.push(src);
          }
        }
      }

      // Check all rendered internal links inside our HTML return 200 OK cleanly
      const brokenRenderedLinks = [];
      if (locMetrics) {
        const checkedPage = new Set();
        for (const rawH of locMetrics.internalHrefs) {
          const base = rawH.split('?')[0].split('#')[0] || '/';
          if (checkedPage.has(base)) continue;
          checkedPage.add(base);
          if (base !== base.toLowerCase()) {
            brokenRenderedLinks.push(`MIXED_CASE_HREF:${rawH}`);
          } else {
            let st = globalLinkStatusCache.get(base);
            if (st === undefined) {
              const linkRes = await fetchHtml(`${LOCAL_BASE}${base}`);
              st = linkRes.status;
              globalLinkStatusCache.set(base, st);
            }
            if (st !== 200) brokenRenderedLinks.push(`${base}->${st}`);
          }
        }
      }

      // Evaluate gaps
      const routeGaps = [];
      if (localRes.status !== 200) {
        routeGaps.push(`MISSING_ROUTE (HTTP ${localRes.status})`);
      }
      if (brokenRenderedLinks.length > 0) {
        routeGaps.push(`BROKEN_RENDERED_LINKS (${brokenRenderedLinks.slice(0, 5).join(', ')})`);
      }

      const rm = refData?.metrics;
      if (rm && locMetrics && refData.status === 200) {
        const refNonCalIframes = (rm.iframeSrcs || []).filter((s) => !s.includes('styledcalendar.com')).length;
        const refHasStyledCal = (rm.iframeSrcs || []).some((s) => s.includes('styledcalendar.com'));
        if (refNonCalIframes > locMetrics.nonCalIframes) {
          routeGaps.push(`MISSING_IFRAME (${locMetrics.nonCalIframes}/${refNonCalIframes})`);
        }
        if (refHasStyledCal && locMetrics.calendars === 0) {
          routeGaps.push(`MISSING_CALENDAR_WIDGET (0/1)`);
        }
        if (rm.videos > locMetrics.videos) {
          routeGaps.push(`MISSING_VIDEO (${locMetrics.videos}/${rm.videos})`);
        }
        if (rm.forms > locMetrics.forms || (rm.inputs > 1 && locMetrics.inputs < rm.inputs)) {
          routeGaps.push(`MISSING_FORM_FIELDS (forms ${locMetrics.forms}/${rm.forms}, inputs ${locMetrics.inputs}/${rm.inputs})`);
        }
        if (rm.tables > locMetrics.tables || (rm.tableRows > 2 && locMetrics.tableRows < rm.tableRows * 0.7)) {
          routeGaps.push(`MISSING_TABLE (${locMetrics.tables}/${rm.tables}, rows ${locMetrics.tableRows}/${rm.tableRows})`);
        }
        if (rm.accordionsTabs > locMetrics.accordionsTabs) {
          routeGaps.push(`MISSING_ACCORDION_TABS (${locMetrics.accordionsTabs}/${rm.accordionsTabs})`);
        }
        if (rm.sidebarLinks > 0 && locMetrics.sidebarLinks === 0) {
          routeGaps.push(`MISSING_SIDEBAR (${locMetrics.sidebarLinks}/${rm.sidebarLinks})`);
        }
        if (rm.pdfs > locMetrics.pdfs) {
          routeGaps.push(`MISSING_PDF_DOCS (${locMetrics.pdfs}/${rm.pdfs})`);
        }
        if (rm.sections > locMetrics.sections + 1) {
          routeGaps.push(`SECTION_COUNT_GAP (${locMetrics.sections}/${rm.sections})`);
        }
        if (rm.textChars > 180 && locMetrics.textChars < rm.textChars * 0.65) {
          routeGaps.push(`TEXT_GAP (${locMetrics.textChars}/${rm.textChars} chars)`);
        }
        if (rm.imgs > locMetrics.imgs + 1) {
          routeGaps.push(`IMAGE_COUNT_GAP (${locMetrics.imgs}/${rm.imgs})`);
        }
      }
      if (missingImgs.length > 0) {
        routeGaps.push(`BROKEN_LOCAL_ASSETS (${missingImgs.length}: ${missingImgs.slice(0, 3).join(', ')})`);
      }

      // Special check: skip complaining about empty ref 404 routes unless local also claims something or menu links there
      const isRefDead = refData && refData.status === 404 && !snapshotByLowerPath.has(entry.lowerPath);
      const statusBadge =
        localRes.status !== 200
          ? 'MISSING'
          : routeGaps.length === 0
            ? 'OK'
            : 'GAP';

      rows.push({
        lowerPath: entry.lowerPath,
        refPath: entry.refPath,
        sources: Array.from(entry.sources).slice(0, 3).join(', '),
        refStatus: refData?.status ?? -1,
        locStatus: localRes.status,
        refMetrics: rm,
        locMetrics,
        gaps: isRefDead ? [`REF_UPSTREAM_404 (local ${localRes.status})`] : routeGaps,
        statusBadge: isRefDead && localRes.status === 200 ? 'UPSTREAM_404_COVERED' : statusBadge,
      });

      if (!isRefDead && routeGaps.length > 0) {
        defects.push({ path: entry.lowerPath, refPath: entry.refPath, gaps: routeGaps, sources: Array.from(entry.sources) });
      }
    }
  } finally {
    serverProc.kill('SIGTERM');
  }

  // 5. Write FULL_DOM_DIFF_MATRIX.md & PARITY_DEFECT_LEDGER.md
  const okCount = rows.filter((r) => r.statusBadge === 'OK' || r.statusBadge === 'UPSTREAM_404_COVERED').length;
  const gapCount = rows.filter((r) => r.statusBadge === 'GAP').length;
  const missingCount = rows.filter((r) => r.statusBadge === 'MISSING').length;

  const matrixLines = [
    '# Full-Site Programmatic DOM Diff Matrix',
    '',
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Reference Origin:** ${REF_ORIGIN} (+ 12 local snapshots in \`../bishop_foley\`)`,
    `- **Total Audited Routes:** ${rows.length}`,
    `- **Full Structural Parity (OK / Covered):** ${okCount}`,
    `- **Routes with Content/Widget Gaps (GAP):** ${gapCount}`,
    `- **Missing Routes (HTTP != 200):** ${missingCount}`,
    '',
    '## Route-by-Route Structural Comparison (Ref vs Local `#mainArea`)',
    '',
    '| Route | Ref Path | Ref Status | Local Status | Status | Sec (L/R) | Head (L/R) | Chars (L/R) | Iframe (L/R) | Form/In (L/R) | Table (L/R) | Acc/Tab (L/R) | Side (L/R) | PDF (L/R) | Img (L/R) | Detected Gaps |',
    '|---|---|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|',
  ];

  for (const r of rows) {
    const rm = r.refMetrics || {};
    const lm = r.locMetrics || {};
    const pair = (a, b) => `${a ?? 0}/${b ?? 0}`;
    matrixLines.push(
      `| \`${r.lowerPath}\` | \`${r.refPath}\` | ${r.refStatus} | ${r.locStatus} | **${r.statusBadge}** | ${pair(lm.sections, rm.sections)} | ${pair(lm.headingsTotal, rm.headingsTotal)} | ${pair(lm.textChars, rm.textChars)} | ${pair(lm.iframes, rm.iframes)} | ${pair(lm.inputs, rm.inputs)} | ${pair(lm.tables, rm.tables)} | ${pair(lm.accordionsTabs, rm.accordionsTabs)} | ${pair(lm.sidebarLinks, rm.sidebarLinks)} | ${pair(lm.pdfs, rm.pdfs)} | ${pair(lm.imgs, rm.imgs)} | ${r.gaps.join('; ') || '—'} |`
    );
  }
  fs.writeFileSync(MATRIX_PATH, matrixLines.join('\n') + '\n');

  const ledgerLines = [
    '# Parity Defect Ledger (Phase 1.5 Audit)',
    '',
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Total Audited Routes:** ${rows.length}`,
    `- **Full Parity (OK / Covered):** ${okCount}`,
    `- **Missing Routes:** ${missingCount}`,
    `- **Remaining Route Defects:** ${defects.length}`,
    '',
    '## Per-Route Content, Map, Form, Table, Accordion & Sidebar Defects',
    '',
    ...(defects.length === 0 ? ['- Zero remaining structural or asset parity defects detected across all routes.'] : []),
  ];

  for (const d of defects) {
    ledgerLines.push(`### \`${d.path}\` (ref: \`${d.refPath}\`)`);
    ledgerLines.push(`- **Discovered from:** ${d.sources.join(', ')}`);
    for (const g of d.gaps) {
      ledgerLines.push(`- [ ] ${g}`);
    }
    ledgerLines.push('');
  }

  fs.writeFileSync(LEDGER_PATH, ledgerLines.join('\n') + '\n');
  console.log(`Done! Audited ${rows.length} routes -> OK/Covered: ${okCount}, GAP: ${gapCount}, MISSING: ${missingCount}`);
  console.log(`Matrix: ${MATRIX_PATH}`);
  console.log(`Ledger: ${LEDGER_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
