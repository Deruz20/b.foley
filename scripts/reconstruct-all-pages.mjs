import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as cheerio from '/home/hassan-hatim/.npm-global/lib/node_modules/cheerio/dist/esm/index.js';
import sharp from 'sharp';

const WORKSPACE = process.cwd();
const CACHE_PATH = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/ref_full_dom_cache.json';
const SUBPAGES_PATH = path.join(WORKSPACE, 'src/data/subpages.json');
const REF_ORIGIN = 'https://www.bishopfoley.org';

const IMG_CACHE_DIR = path.join(WORKSPACE, 'public/images/cache');
const IMG_EXT_DIR = path.join(WORKSPACE, 'public/images/ext');
const IMG_RES_DIR = path.join(WORKSPACE, 'public/images/res');
const FILES_DIR = path.join(WORKSPACE, 'public/files');

fs.mkdirSync(IMG_CACHE_DIR, { recursive: true });
fs.mkdirSync(IMG_EXT_DIR, { recursive: true });
fs.mkdirSync(IMG_RES_DIR, { recursive: true });
fs.mkdirSync(FILES_DIR, { recursive: true });

// Routes with dedicated src/pages/*.astro files
const RESERVED_CUSTOM_ROUTES = new Set([
  '/',
  '/calendar',
  '/athletics-calendar',
  '/contact-us',
  '/search',
  '/support',
  '/admissions-portal',
]);

// Alias targets for legacy/upstream-404 navigation links
const ROUTE_ALIASES = {
  '/emergency-preparedness': '/safety-and-preparedness',
  '/alumni-actions': '/alumni',
  '/apps/departments/index.jsp': '/academics-departments',
  '/apps/pages/athletics': '/athletics',
  '/boys-bowling': '/bowling',
  '/competitive-cheer': '/cheer',
};

// Pre-index existing local images by basename
const existingByBase = new Map();
for (const sub of ['', 'cache', 'pages', 'home', 'megamenu', 'ext', 'res']) {
  const dir = sub ? path.join(WORKSPACE, 'public/images', sub) : path.join(WORKSPACE, 'public/images');
  if (!fs.existsSync(dir)) continue;
  for (const fname of fs.readdirSync(dir)) {
    const full = path.join(dir, fname);
    if (fs.statSync(full).isFile()) {
      const webPath = sub ? `/images/${sub}/${fname}` : `/images/${fname}`;
      if (!existingByBase.has(fname.toLowerCase())) {
        existingByBase.set(fname.toLowerCase(), webPath);
      }
    }
  }
}

const existingFilesByBase = new Map();
if (fs.existsSync(FILES_DIR)) {
  for (const fname of fs.readdirSync(FILES_DIR)) {
    existingFilesByBase.set(fname.toLowerCase(), `/files/${fname}`);
  }
}

function resolveRemoteUrl(raw) {
  if (!raw || raw.startsWith('data:') || raw.startsWith('javascript:') || raw.startsWith('#')) return null;
  try {
    if (raw.startsWith('//')) return `https:${raw}`;
    return new URL(raw, REF_ORIGIN).href;
  } catch {
    return null;
  }
}

function safeFilename(urlStr, fallbackExt = '.jpg') {
  const u = new URL(urlStr);
  let base = path.basename(u.pathname) || 'asset';
  base = decodeURIComponent(base).replace(/[^a-zA-Z0-9._-]+/g, '_');
  if (!path.extname(base)) base += fallbackExt;
  return base;
}

function getLocalImgTarget(rawUrl) {
  const absUrl = resolveRemoteUrl(rawUrl);
  if (!absUrl) return null;
  const u = new URL(absUrl);
  const rawBase = path.basename(u.pathname);
  if (rawBase && existingByBase.has(rawBase.toLowerCase())) {
    return { absUrl, webPath: existingByBase.get(rawBase.toLowerCase()), alreadyExists: true };
  }
  let base = safeFilename(absUrl, '.jpg');
  if (existingByBase.has(base.toLowerCase())) {
    return { absUrl, webPath: existingByBase.get(base.toLowerCase()), alreadyExists: true };
  }
  if (!u.hostname.includes('bishopfoley.org')) {
    const hash = crypto.createHash('md5').update(absUrl).digest('hex').slice(0, 8);
    const fname = `${hash}_${base}`;
    return {
      absUrl,
      diskPath: path.join(IMG_EXT_DIR, fname),
      webPath: `/images/ext/${fname}`,
      alreadyExists: fs.existsSync(path.join(IMG_EXT_DIR, fname)),
      isThumb: false,
    };
  }
  if (u.pathname.startsWith('/res/')) {
    return {
      absUrl,
      diskPath: path.join(IMG_RES_DIR, base),
      webPath: `/images/res/${base}`,
      alreadyExists: fs.existsSync(path.join(IMG_RES_DIR, base)),
      isThumb: false,
    };
  }
  // Put galleries/cache into public/images/cache
  const diskPath = path.join(IMG_CACHE_DIR, base);
  return {
    absUrl,
    diskPath,
    webPath: `/images/cache/${base}`,
    alreadyExists: fs.existsSync(diskPath),
    isThumb: u.pathname.includes('/_cache/'),
  };
}

function getLocalDocTarget(rawUrl) {
  const absUrl = resolveRemoteUrl(rawUrl);
  if (!absUrl) return null;
  const u = new URL(absUrl);
  if (!u.hostname.includes('bishopfoley.org')) return null; // external doc stays external
  let base = safeFilename(absUrl, '.pdf');
  const diskPath = path.join(FILES_DIR, base);
  return {
    absUrl,
    diskPath,
    webPath: `/files/${base}`,
    alreadyExists: fs.existsSync(diskPath) && fs.statSync(diskPath).size > 0,
  };
}

async function downloadBinary(urlStr, timeoutMs = 15000) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(urlStr, {
      signal: controller.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 Chrome/126.0.0.0' },
    });
    if (!res.ok) return { ok: false, status: res.status };
    const ct = res.headers.get('content-type') || '';
    const buf = Buffer.from(await res.arrayBuffer());
    return { ok: true, status: res.status, ct, buf };
  } catch (err) {
    return { ok: false, status: 0, err: String(err) };
  } finally {
    clearTimeout(t);
  }
}

async function downloadAllWithPool(items, concurrency, handler) {
  let idx = 0;
  let okCount = 0;
  let failCount = 0;
  async function worker() {
    while (idx < items.length) {
      const item = items[idx++];
      if (!item) continue;
      const ok = await handler(item);
      if (ok) okCount++;
      else failCount++;
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return { okCount, failCount };
}

function rewriteInternalHref(rawHref, pdfUrlMap) {
  if (!rawHref) return rawHref;
  const h = rawHref.trim();
  if (!h || h.startsWith('#') || h.startsWith('mailto:') || h.startsWith('tel:') || h.startsWith('javascript:')) {
    return h;
  }
  // Downloaded PDF or get/files asset
  const abs = resolveRemoteUrl(h);
  if (abs && pdfUrlMap.has(abs)) {
    return pdfUrlMap.get(abs);
  }
  if (/\.pdf($|\?)/i.test(h) || /\/get\/files\//i.test(h)) {
    const docTarget = getLocalDocTarget(h);
    if (docTarget && fs.existsSync(docTarget.diskPath)) return docTarget.webPath;
    return abs || h;
  }

  try {
    const u = new URL(h, REF_ORIGIN);
    const host = u.hostname.toLowerCase();
    // Preserve external domains and bishopfoley subdomains (catalog., tour., give., etc.)
    if (host !== 'bishopfoley.org' && host !== 'www.bishopfoley.org') return h;
    // Map localized perspective videos when legacy /files/galleries/*_foleyfamily.mp4 appears
    if (/oc_foleyfamily\.mp4$/i.test(u.pathname)) return '/videos/OC_Choose.mp4';
    if (/cb_foleyfamily\.mp4$/i.test(u.pathname)) return '/videos/CB_Choose.mp4';
    if (/bb_foleyfamily\.mp4$/i.test(u.pathname)) return '/videos/BB_Choose.mp4';
    // Check if it's an image popup link
    if (/\.(png|jpe?g|gif|webp|svg)$/i.test(u.pathname)) {
      const imgT = getLocalImgTarget(h);
      if (imgT && fs.existsSync(imgT.diskPath || path.join(WORKSPACE, 'public', imgT.webPath))) {
        return imgT.webPath;
      }
      return '/images/cache/fef3945cf89db30cbc9c828ceb25588b.jpg';
    }
    let clean = u.pathname.replace(/\/+$/, '') || '/';
    clean = clean.replace(/\.html?$/i, '') || '/';
    clean = clean.toLowerCase();
    // Resolve legacy query-parameter department routes accurately
    if (clean === '/apps/departments/index.jsp') {
      const showParam = (u.searchParams.get('show') || '').toUpperCase();
      return showParam === 'CLU' ? '/extracurricular-activities' : '/academics-departments';
    }
    if (clean === '/apps/pages/athletics') return '/athletics';
    return `${clean}${u.search}${u.hash}`;
  } catch {
    return h;
  }
}

async function main() {
  console.log('1. Loading 206-route reference DOM cache...');
  const cache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));

  // Scan ALL missing image URLs and ALL PDF/doc URLs across non-reserved routes
  const imgTasks = new Map();
  const pdfTasks = new Map();

  for (const [slug, entry] of Object.entries(cache)) {
    if (RESERVED_CUSTOM_ROUTES.has(slug)) continue;
    if (!entry.mainHtml) continue;
    const $ = cheerio.load(entry.mainHtml);

    $('img').each((_, el) => {
      const s = $(el).attr('src') || $(el).attr('data-src') || '';
      const t = getLocalImgTarget(s);
      if (t && !t.alreadyExists && !imgTasks.has(t.absUrl)) imgTasks.set(t.absUrl, t);
    });

    $('[style*="background"], style').each((_, el) => {
      const raw = ($(el).attr('style') || '') + ' ' + ($(el).is('style') ? $(el).text() : '');
      for (const m of raw.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)\s]+))\s*\)/gi)) {
        const s = (m[1] || m[2] || m[3] || '').trim();
        if (!s || s.startsWith('data:')) continue;
        const t = getLocalImgTarget(s);
        if (t && !t.alreadyExists && !imgTasks.has(t.absUrl)) imgTasks.set(t.absUrl, t);
      }
    });

    $('a[href], embed[src], object[data]').each((_, el) => {
      const href = ($(el).attr('href') || $(el).attr('src') || $(el).attr('data') || '').trim();
      if (/\.(pdf|docx?|xlsx?)($|\?)/i.test(href) || /\/get\/files\/(?!image)/i.test(href)) {
        const d = getLocalDocTarget(href);
        if (d && !d.alreadyExists && !pdfTasks.has(d.absUrl)) pdfTasks.set(d.absUrl, d);
      }
    });
  }

  console.log(`2. Downloading ${imgTasks.size} missing images cleanly (optimizing gallery thumbs via sharp)...`);
  const failedImgUrls = new Set();
  const imgStats = await downloadAllWithPool(Array.from(imgTasks.values()), 16, async (item) => {
    const res = await downloadBinary(item.absUrl, 15000);
    if (!res.ok || !res.buf || res.buf.length === 0 || res.ct.includes('text/html')) {
      failedImgUrls.add(item.absUrl);
      return false;
    }
    try {
      const ext = path.extname(item.diskPath).toLowerCase();
      if ((ext === '.jpg' || ext === '.jpeg') && (item.isThumb || res.buf.length > 180000)) {
        const outBuf = await sharp(res.buf)
          .rotate()
          .resize({ width: item.isThumb ? 720 : 1400, withoutEnlargement: true })
          .jpeg({ quality: item.isThumb ? 78 : 84, mozjpeg: true })
          .toBuffer();
        fs.writeFileSync(item.diskPath, outBuf);
      } else {
        fs.writeFileSync(item.diskPath, res.buf);
      }
      existingByBase.set(path.basename(item.diskPath).toLowerCase(), item.webPath);
      return true;
    } catch {
      fs.writeFileSync(item.diskPath, res.buf);
      existingByBase.set(path.basename(item.diskPath).toLowerCase(), item.webPath);
      return true;
    }
  });
  console.log(`   Images -> ok: ${imgStats.okCount}, failed: ${imgStats.failCount}`);

  console.log(`3. Downloading ${pdfTasks.size} missing documents/PDFs cleanly...`);
  const pdfUrlMap = new Map();
  const pdfStats = await downloadAllWithPool(Array.from(pdfTasks.values()), 8, async (item) => {
    const res = await downloadBinary(item.absUrl, 25000);
    if (!res.ok || !res.buf || res.buf.length === 0 || res.buf.length > 25 * 1024 * 1024) {
      return false;
    }
    if (res.ct.includes('text/html') && res.buf.toString('utf8', 0, 200).includes('<!DOCTYPE')) {
      return false;
    }
    fs.writeFileSync(item.diskPath, res.buf);
    pdfUrlMap.set(item.absUrl, item.webPath);
    return true;
  });
  for (const d of pdfTasks.values()) {
    if (fs.existsSync(d.diskPath)) pdfUrlMap.set(d.absUrl, d.webPath);
  }
  console.log(`   Docs/PDFs -> ok: ${pdfStats.okCount}, skipped/failed: ${pdfStats.failCount}`);

  console.log('4. Sanitizing & reconstructing all interior pages into src/data/subpages.json...');
  const FALLBACK_CAMPUS_IMG = '/images/cache/fef3945cf89db30cbc9c828ceb25588b.jpg';
  const newSubpages = {};

  const allEntries = Object.entries(cache).filter(([slug, e]) => !RESERVED_CUSTOM_ROUTES.has(slug) && e.status === 200);
  // Also populate alias routes whose upstream status was 404
  for (const [aliasSlug, targetSlug] of Object.entries(ROUTE_ALIASES)) {
    if (cache[targetSlug]?.status === 200) {
      allEntries.push([aliasSlug, { ...cache[targetSlug], lowerPath: aliasSlug }]);
    }
  }

  for (const [slug, entry] of allEntries) {
    const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
    if (!cleanSlug) continue;

    let rawHtml = entry.mainHtml || '';
    const $ = cheerio.load(rawHtml, { decodeEntities: false });

    // Remove dead scripts, captcha widgets, popup editor junk, and redundant subfooters if present
    $('script, noscript, .mwCaptcha, .g-recaptcha, #popupEditor').remove();
    $('.subfooter').each((_, el) => {
      $(el).closest('.mwPageBlock').remove();
    });

    // Clean data-aos traps so nothing hides off-scroll
    $('[data-aos]').each((_, el) => {
      $(el).removeAttr('data-aos').removeAttr('data-aos-delay').removeAttr('data-aos-duration').removeAttr('data-aos-offset');
    });

    // Fix empty background-image: url("") in <style> tags to prevent duplicate page requests
    $('style').each((_, el) => {
      let css = $(el).html() || '';
      css = css.replace(/background-image\s*:\s*url\(\s*["']?\s*["']?\s*\)\s*;?/gi, 'background-image: none;');
      css = css.replace(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)\s]+))\s*\)/gi, (full, q1, q2, q3) => {
        const src = (q1 || q2 || q3 || '').trim();
        if (!src || src.startsWith('data:')) return 'none';
        const t = getLocalImgTarget(src);
        if (t && !failedImgUrls.has(t.absUrl) && (t.alreadyExists || (t.diskPath && fs.existsSync(t.diskPath)))) {
          return `url('${t.webPath}')`;
        }
        return `url('${FALLBACK_CAMPUS_IMG}')`;
      });
      $(el).html(css);
    });

    // Rewrite inline style backgrounds
    $('[style*="url("]').each((_, el) => {
      let st = $(el).attr('style') || '';
      st = st.replace(/background-image\s*:\s*url\(\s*["']?\s*["']?\s*\)\s*;?/gi, 'background-image: none;');
      st = st.replace(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)\s]+))\s*\)/gi, (full, q1, q2, q3) => {
        const src = (q1 || q2 || q3 || '').trim();
        if (!src || src.startsWith('data:')) return 'none';
        const t = getLocalImgTarget(src);
        if (t && !failedImgUrls.has(t.absUrl) && (t.alreadyExists || (t.diskPath && fs.existsSync(t.diskPath)))) {
          return `url('${t.webPath}')`;
        }
        return `url('${FALLBACK_CAMPUS_IMG}')`;
      });
      $(el).attr('style', st);
    });

    // Rewrite all <img> elements
    $('img').each((_, el) => {
      const dataSrc = $(el).attr('data-src');
      let src = $(el).attr('src') || '';
      if ((!src || src.startsWith('data:')) && dataSrc) {
        src = dataSrc;
      }
      $(el).removeAttr('data-src');
      const t = getLocalImgTarget(src);
      if (t && !failedImgUrls.has(t.absUrl) && (t.alreadyExists || (t.diskPath && fs.existsSync(t.diskPath)))) {
        $(el).attr('src', t.webPath);
      } else {
        $(el).attr('src', FALLBACK_CAMPUS_IMG);
      }
      if (!$(el).attr('alt')) $(el).attr('alt', entry.bannerTitle || entry.title || 'Bishop Foley Catholic');
    });

    // Normalize internal links, staff email actions, and PDF docs
    $('a[href]').each((_, el) => {
      const orig = $(el).attr('href') || '';
      if (/\/apps\/email\//i.test(orig)) {
        $(el).attr('href', '#contact-staff').addClass('foleyContact-open');
        return;
      }
      const next = rewriteInternalHref(orig, pdfUrlMap);
      $(el).attr('href', next);
      if (next.startsWith('/files/') || /^https?:\/\//i.test(next)) {
        $(el).attr('target', '_blank').attr('rel', 'noopener noreferrer');
      }
      // Gallery popup attribute marker for lightbox
      if ($(el).hasClass('img-popup') || $(el).find('.galleryImg').length > 0) {
        $(el).attr('data-lightbox-img', next);
      }
    });

    // Normalize <embed> and <object> PDF viewers
    $('embed[src], object[data]').each((_, el) => {
      const attr = el.tagName.toLowerCase() === 'object' ? 'data' : 'src';
      const orig = $(el).attr(attr) || '';
      const next = rewriteInternalHref(orig, pdfUrlMap);
      $(el).attr(attr, next);
    });

    // Make Morweb forms genuinely interactive with client handler
    $('form').each((_, el) => {
      $(el).removeAttr('onsubmit');
      if (!$(el).attr('action')?.includes('/search') && !$(el).hasClass('search-form')) {
        $(el).attr('data-bfc-form', 'interior');
      }
      $(el).find('[validations*="required"]').attr('required', 'required');
      $(el).find('.mwFormSubmit input[type="submit"], input[type="submit"].mwFormSubmit').each((__, btn) => {
        const cls = $(btn).attr('class') || '';
        if (!cls.includes('btn')) $(btn).attr('class', `${cls} btn btnYellow btnRounded medium`.trim());
      });
    });

    // Special parity enrichment for /athletics-calendar: replace empty dark StyledCalendar container with clean interactive athletics schedule marker + HTML
    const sanitizedHtml = $('body').html() || $.html();

    const cleanTitle = (entry.bannerTitle || entry.title || cleanSlug)
      .replace(/\s*\|\s*Bishop Foley.*$/i, '')
      .trim();

    newSubpages[cleanSlug] = {
      mode: 'rich-html',
      title: cleanTitle || cleanSlug,
      banner: null,
      sections: [sanitizedHtml],
      hasSubfooter: false,
    };
  }

  fs.writeFileSync(SUBPAGES_PATH, JSON.stringify(newSubpages, null, 2));
  console.log(`Done! Reconstructed ${Object.keys(newSubpages).length} rich interior routes in src/data/subpages.json.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
