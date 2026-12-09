import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from '/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';

const WORKSPACE = process.cwd();
const OUT_DIR = path.resolve(WORKSPACE, 'artifacts/visual-audit');
const LEDGER_PATH = path.resolve(WORKSPACE, 'artifacts/VISUAL_AUDIT_LEDGER.md');
const SLICK_CONFIG_PATH = '/home/hassan-hatim/.gemini/antigravity/brain/2d35e613-5e01-4adf-8d89-fd6b542ba3f2/scratch/live_slick_configs.json';

fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES_TO_AUDIT = [
  ['/', '/'],
  ['/academics-departments', '/Academics-departments'],
  ['/about-bfc', '/About-BFC'],
  ['/the-foley-family', '/The-Foley-Family'],
  ['/mission-belief', '/Mission-Belief'],
  ['/board-of-directors', '/Board-of-Directors'],
  ['/staff-directory', '/Staff-directory'],
  ['/visual-guidelines', '/Visual-Guidelines'],
  ['/why-bfc', '/Why-BFC'],
  ['/visit-bfc', '/Visit-BFC'],
  ['/future-ventures', '/Future-Ventures'],
  ['/affording-bfc', '/Affording-BFC'],
  ['/international-students', '/International-students'],
  ['/transfer-students', '/Transfer-Students'],
  ['/hspt', '/HSPT'],
  ['/events-documents', '/Events-Documents'],
  ['/graduation-and-grading', '/Graduation-and-Grading'],
  ['/technology', '/Technology'],
  ['/counseling', '/Counseling'],
  ['/media-center', '/Media-Center'],
  ['/pass', '/PASS'],
  ['/extracurricular-activities', '/Extracurricular-Activities'],
  ['/performing-visual-arts', '/Performing-Visual-Arts'],
  ['/athletics', '/Athletics'],
  ['/football', '/Football'],
  ['/championships-and-honors', '/Championships-and-Honors'],
  ['/foley-faith', '/Foley-Faith'],
  ['/christian-service', '/Christian-Service'],
  ['/catholic-corner', '/Catholic-Corner'],
  ['/alumni', '/Alumni'],
  ['/alumni-spotlights', '/Alumni-Spotlights'],
  ['/club-1965', '/Club-1965'],
  ['/annual-auction', '/Annual-Auction'],
  ['/venturian-society-dinner', '/Venturian-Society-Dinner'],
  ['/donate', '/Donate'],
  ['/contact-us', '/contact-us'],
  ['/photo-albums', '/Photo-Albums'],
  ['/2025-around-the-world-annual-auction', '/2025-Around-the-World-Annual-Auction'],
  ['/grandparents-club', '/Grandparents-Club'],
  ['/esports', '/esports'],
];

async function startPreviewServer() {
  const proc = spawn('node', ['./node_modules/astro/bin/astro.mjs', 'preview', '--port', '4399', '--host', '127.0.0.1', '--ignore-lock'], {
    cwd: WORKSPACE,
    stdio: 'ignore',
  });
  for (let i = 0; i < 40; i++) {
    try {
      if ((await fetch('http://127.0.0.1:4399/')).ok) return proc;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Preview start timeout');
}

async function measurePage(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1400);
  return await page.evaluate(() => {
    const sw = document.documentElement.scrollWidth;
    const iw = window.innerWidth;
    const sh = document.documentElement.scrollHeight;
    const carousels = Array.from(document.querySelectorAll('.carouselWrap, .logoCarouselWrap')).map((el) => ({
      parentCls: el.closest('[class*="carousel"], [class*="logoCarousel"]')?.className || '',
      isSlick: el.classList.contains('slick-initialized'),
      childCount: el.querySelectorAll('.carouselItem:not(.slick-cloned), .logoCarouselItem:not(.slick-cloned)').length,
      boxHeight: Math.round(el.getBoundingClientRect().height),
    }));
    const galleries = Array.from(document.querySelectorAll('.galleryOne')).map((el) => ({
      items: el.querySelectorAll('.galleryItem').length,
      boxHeight: Math.round(el.getBoundingClientRect().height),
    }));
    const rows = Array.from(document.querySelectorAll('.twoCol.row, .threeCol.row')).map((r) => {
      const rects = Array.from(r.children)
        .map((c) => c.getBoundingClientRect())
        .filter((rc) => rc.height > 10 && rc.width > 10);
      let stacked = false;
      if (rects.length > 1) {
        stacked = rects.some((rc, idx) => idx > 0 && rc.top >= rects[idx - 1].bottom - 4);
      }
      return {
        cls: r.className,
        childCount: rects.length,
        stackedAll: stacked,
      };
    });
    const inlineSlick = Array.from(document.querySelectorAll('script:not([src])'))
      .map((s) => s.textContent || '')
      .filter((t) => t.includes('.slick('))
      .map((t) => t.replace(/\s+/g, ' ').slice(0, 500));
    return {
      iw,
      sw,
      sh,
      overflowX: sw > iw,
      carousels,
      galleries,
      stackedRows: rows.filter((x) => x.stackedAll && x.childCount >= 2).length,
      inlineSlick,
    };
  });
}

async function main() {
  const proc = await startPreviewServer();
  const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/google-chrome' });
  const results = [];
  const slickConfigs = {};

  try {
    const ua = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
    const ctxRef = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: ua });
    const ctxLoc = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: ua });

    for (const [locPath, refPath] of ROUTES_TO_AUDIT) {
      const slug = locPath === '/' ? 'home' : locPath.replace(/^\//, '').replace(/[^a-z0-9-]+/gi, '_');
      const pRef = await ctxRef.newPage();
      const pLoc = await ctxLoc.newPage();

      let refM = null;
      let locM = null;
      try {
        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            refM = await measurePage(pRef, `https://www.bishopfoley.org${refPath}`);
            if (refM.inlineSlick.length > 0) slickConfigs[locPath] = refM.inlineSlick;
            if (refM.sh > 0) break;
          } catch (e) {
            refM = { error: String(e) };
            await new Promise((r) => setTimeout(r, 1200 * attempt));
          }
        }
        try {
          locM = await measurePage(pLoc, `http://127.0.0.1:4399${locPath}`);
        } catch (e) {
          locM = { error: String(e) };
        }

        const ratio = refM?.sh && locM?.sh ? +(locM.sh / refM.sh).toFixed(2) : null;
        const uninitCarousels = locM?.carousels?.filter((c) => !c.isSlick).length || 0;
        const refSlickCount = refM?.carousels?.filter((c) => c.isSlick).length || 0;
        const locSlickCount = locM?.carousels?.filter((c) => c.isSlick).length || 0;
        const isBad =
          !locM?.sh ||
          Boolean(locM?.error) ||
          (ratio !== null && (ratio > 1.35 || ratio < 0.65)) ||
          uninitCarousels > 0 ||
          (refM?.sh ? locSlickCount < refSlickCount : false) ||
          locM?.overflowX ||
          (refM?.sh ? (locM?.stackedRows || 0) > (refM?.stackedRows || 0) : false);

        const keyCapture = new Set([
          '/',
          '/academics-departments',
          '/about-bfc',
          '/athletics',
          '/extracurricular-activities',
          '/foley-faith',
          '/christian-service',
          '/grandparents-club',
          '/esports',
          '/venturian-society-dinner',
          '/transfer-students',
          '/donate',
          '/contact-us',
          '/board-of-directors',
          '/counseling',
        ]);
        if (isBad || keyCapture.has(locPath)) {
          await pRef.screenshot({ path: path.join(OUT_DIR, `ref_${slug}.png`), fullPage: true }).catch(() => {});
          await pLoc.screenshot({ path: path.join(OUT_DIR, `local_${slug}.png`), fullPage: true }).catch(() => {});
        }

        results.push({
          route: locPath,
          refH: refM?.sh || 0,
          locH: locM?.sh || 0,
          ratio,
          refCarousels: refSlickCount,
          locCarouselsInit: locSlickCount,
          locCarouselsUninit: uninitCarousels,
          refStacked: refM?.stackedRows || 0,
          locStacked: locM?.stackedRows || 0,
          overflowX: locM?.overflowX || false,
          isBad,
        });

        console.log(
          `${isBad ? 'BAD' : 'OK '} ${locPath.padEnd(36)} refH=${String(refM?.sh || 0).padStart(5)} locH=${String(locM?.sh || 0).padStart(5)} ratio=${String(ratio).padStart(4)} slick(L/R)=${locSlickCount}/${refSlickCount} uninit=${uninitCarousels} stacked(L/R)=${locM?.stackedRows || 0}/${refM?.stackedRows || 0}`
        );
      } finally {
        await pRef.close().catch(() => {});
        await pLoc.close().catch(() => {});
      }
    }
  } finally {
    await browser.close();
    proc.kill('SIGTERM');
  }

  fs.writeFileSync(SLICK_CONFIG_PATH, JSON.stringify(slickConfigs, null, 2));

  const badList = results.filter((r) => r.isBad);
  const lines = [
    '# Visual Layout & Height-Ratio Audit (Live Reference vs Local)',
    '',
    `- **Audited Representative Routes:** ${results.length}`,
    `- **Visual / Layout / Height Divergences:** ${badList.length}`,
    '',
    '| Route | Ref Height | Local Height | Ratio | Slick (Local / Ref) | Uninit Carousels | Stacked Rows (L/R) | OverflowX | Status |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---|',
    ...results.map(
      (r) =>
        `| \`${r.route}\` | ${r.refH} | ${r.locH} | ${r.ratio ?? '—'} | ${r.locCarouselsInit}/${r.refCarousels} | ${r.locCarouselsUninit} | ${r.locStacked}/${r.refStacked} | ${r.overflowX ? 'YES' : 'no'} | **${r.isBad ? 'DEFECT' : 'OK'}** |`
    ),
  ];
  fs.writeFileSync(LEDGER_PATH, lines.join('\n') + '\n');
  console.log(`\nVisual Audit Complete! Divergent routes: ${badList.length}/${results.length}. Report: ${LEDGER_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
