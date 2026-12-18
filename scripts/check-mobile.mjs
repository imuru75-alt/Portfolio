// Проверка мобильного поведения на 375px (puppeteer-core + установленный Edge).
// Запуск: node scripts/check-mobile.mjs [url]
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const url = process.argv[2] ?? 'http://localhost:4199';

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--user-data-dir=D:\\dev\\.edge-headless'],
});

const page = await browser.newPage();
await page.setViewport({ width: 375, height: 667, isMobile: true, hasTouch: true });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 2500));

const results = [];
const check = (name, ok, detail = '') => {
  results.push(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` (${detail})` : ''}`);
};

const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
check('нет горизонтального скролла при overflow-x:visible', scrollWidth <= 375, `scrollWidth=${scrollWidth}`);

const rainMobile = await page.evaluate(() => document.querySelectorAll('.rain-drop').length);
check('дождь отключён на мобильном', rainMobile === 0, `drops=${rainMobile}`);

const burger = await page.$('button[aria-controls="mobile-nav"]');
check('бургер виден на 375px', burger !== null);

await burger.click();
await new Promise((r) => setTimeout(r, 300));
let state = await page.evaluate(() => ({
  expanded: document.querySelector('button[aria-controls="mobile-nav"]').getAttribute('aria-expanded'),
  menu: !!document.getElementById('mobile-nav'),
  bodyOverflow: document.body.style.overflow,
}));
check('меню открыто, aria-expanded=true, скролл body заблокирован',
  state.expanded === 'true' && state.menu && state.bodyOverflow === 'hidden', JSON.stringify(state));

await page.keyboard.press('Escape');
await new Promise((r) => setTimeout(r, 300));
state = await page.evaluate(() => ({
  menu: !!document.getElementById('mobile-nav'),
  bodyOverflow: document.body.style.overflow,
}));
check('Esc закрывает меню и снимает блокировку', !state.menu && state.bodyOverflow !== 'hidden', JSON.stringify(state));

await burger.click();
await new Promise((r) => setTimeout(r, 300));
await page.mouse.click(10, 500);
await new Promise((r) => setTimeout(r, 300));
state = await page.evaluate(() => ({ menu: !!document.getElementById('mobile-nav') }));
check('клик вне закрывает меню', !state.menu);

await burger.click();
await new Promise((r) => setTimeout(r, 300));
await page.click('#mobile-nav .mobile-nav-link:nth-child(2)');
await new Promise((r) => setTimeout(r, 800));
state = await page.evaluate(() => ({ menu: !!document.getElementById('mobile-nav'), y: window.scrollY }));
check('клик по пункту закрывает меню и скроллит', !state.menu && state.y > 0, JSON.stringify(state));

await page.screenshot({ path: 'mobile-check.png' });

// reduced-motion: руны сразу текстом, дождя нет
const rmPage = await browser.newPage();
await rmPage.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await rmPage.setViewport({ width: 375, height: 667, isMobile: true, hasTouch: true });
await rmPage.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 1200));
const rm = await rmPage.evaluate(() => ({
  heroTitle: Array.from(document.querySelectorAll('.hero-title span[aria-hidden="true"]')).map((s) => s.textContent).join(' '),
  rainDrops: document.querySelectorAll('.rain-drop').length,
}));
check('reduced-motion: сразу текст без рун', rm.heroTitle.includes('Адилет') && !/[ᚠ-ᛟ]/.test(rm.heroTitle), rm.heroTitle);
check('дождь отключён на мобильном', rm.rainDrops === 0, `drops=${rm.rainDrops}`);

console.log(results.join('\n'));
await browser.close();
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);