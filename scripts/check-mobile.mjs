// Самодостаточная проверка адаптива: сам поднимает vite preview, проверяет
// 375/390/768px и бургер (Esc, клик вне), гасит сервер.
// overflow-x:hidden отключается инъекцией стиля в страницу, src не трогается.
// Запуск: node scripts/check-mobile.mjs
import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 4199;
const url = `http://localhost:${PORT}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const waitForPort = (port, timeoutMs) => new Promise((resolve, reject) => {
  const started = Date.now();
  const tryConnect = () => {
    const socket = net.connect(port, 'localhost');
    socket.once('connect', () => { socket.destroy(); resolve(); });
    socket.once('error', () => {
      socket.destroy();
      if (Date.now() - started > timeoutMs) reject(new Error(`порт ${port} не поднялся за ${timeoutMs} мс`));
      else setTimeout(tryConnect, 300);
    });
  };
  tryConnect();
});

const server = spawn(process.execPath, [
  path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'),
  'preview', '--port', String(PORT), '--strictPort',
], { cwd: root, stdio: 'ignore' });

const results = [];
const check = (name, ok, detail = '') => {
  results.push(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` (${detail})` : ''}`);
};

let browser;
try {
  await waitForPort(PORT, 30000);
  browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', `--user-data-dir=${path.join(root, '..', '.edge-headless')}`],
  });

  for (const width of [375, 390, 768]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 667, isMobile: width < 768, hasTouch: width < 768 });
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.addStyleTag({ content: 'html, body { overflow-x: visible !important; }' });
    await sleep(2000);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    check(`${width}px: нет горизонтального скролла (overflow-x:hidden отключён инъекцией)`, scrollWidth <= width, `scrollWidth=${scrollWidth}`);

    const visibility = await page.evaluate(() => {
      const burger = document.querySelector('button[aria-controls="mobile-nav"]');
      const nav = document.querySelector('.header-nav');
      return {
        burger: burger ? getComputedStyle(burger).display !== 'none' : false,
        nav: nav ? getComputedStyle(nav).display !== 'none' : false,
      };
    });

    if (width < 768) {
      check(`${width}px: бургер виден, десктоп-навигация скрыта`, visibility.burger && !visibility.nav, JSON.stringify(visibility));

      const burger = await page.$('button[aria-controls="mobile-nav"]');
      await burger.click();
      await sleep(300);
      let state = await page.evaluate(() => ({
        expanded: document.querySelector('button[aria-controls="mobile-nav"]').getAttribute('aria-expanded'),
        menu: !!document.getElementById('mobile-nav'),
        bodyOverflow: document.body.style.overflow,
      }));
      check(`${width}px: меню открыто, aria-expanded=true, скролл body заблокирован`,
        state.expanded === 'true' && state.menu && state.bodyOverflow === 'hidden', JSON.stringify(state));

      await page.keyboard.press('Escape');
      await sleep(300);
      state = await page.evaluate(() => ({
        menu: !!document.getElementById('mobile-nav'),
        bodyOverflow: document.body.style.overflow,
      }));
      check(`${width}px: Esc закрывает меню и снимает блокировку`, !state.menu && state.bodyOverflow !== 'hidden', JSON.stringify(state));

      await burger.click();
      await sleep(300);
      await page.mouse.click(10, 500);
      await sleep(300);
      state = await page.evaluate(() => ({ menu: !!document.getElementById('mobile-nav') }));
      check(`${width}px: клик вне закрывает меню`, !state.menu);

      const rain = await page.evaluate(() => document.querySelectorAll('.rain-drop').length);
      check(`${width}px: дождь отключён на мобильном`, rain === 0, `drops=${rain}`);
    } else {
      check('768px: бургер скрыт, десктоп-навигация видна', !visibility.burger && visibility.nav, JSON.stringify(visibility));
    }
    await page.close();
  }

  const rmPage = await browser.newPage();
  await rmPage.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await rmPage.setViewport({ width: 375, height: 667, isMobile: true, hasTouch: true });
  await rmPage.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await sleep(1200);
  const rm = await rmPage.evaluate(() => ({
    heroTitle: Array.from(document.querySelectorAll('.hero-title span[aria-hidden="true"]')).map((s) => s.textContent).join(' '),
  }));
  check('reduced-motion: сразу текст без рун', rm.heroTitle.includes('Адилет') && !/[ᚠ-ᛟ]/.test(rm.heroTitle), rm.heroTitle);
  await rmPage.close();
} finally {
  if (browser) await browser.close();
  server.kill();
}

console.log(results.join('\n'));
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);