// Kiểm tra giao diện bằng trình duyệt thật. Cần chạy tools/serve.mjs trước. node tools/e2e.cjs [thư mục ảnh]
const { chromium } = require('playwright'); const out = process.argv[2]; const U = 'http://localhost:8080/hoc-co-vua/';
(async () => {
  const b = await chromium.launch(), errs = []; let fail = 0; const ok = (n, c) => { console.log(c ? '✓' : '✗', n); if (!c) fail++; };
  const mk = async o => { const c = await b.newContext(o), p = await c.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.goto(U); return p; };
  const shot = async (p, n) => { if (out) await p.screenshot({ path: `${out}/${n}.png` }); };
  const go = async (p, h) => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(250); };
  const mv = async (p, a, z) => { await p.click(`#view .sq[data-s=${a}]`); await p.click(`#view .sq[data-s=${z}]`); };
  const wide = p => p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  const desk = async () => {
    const p = await mk({ viewport: { width: 1280, height: 820 } }); await p.waitForSelector('#nm'); await shot(p, 'd-welcome'); await p.fill('#nm', 'Ba <b>'); await p.click('#f .btn.main'); await p.waitForSelector('.plan'); await shot(p, 'd-home');
    ok('tên được thoát ký tự', (await p.textContent('h1')).includes('Ba <b>'));
    await go(p, 'hoc'); await shot(p, 'd-hoc'); await go(p, 'bai-luat-nhap-thanh'); await p.click('#nx'); await mv(p, 'e1', 'd1'); await p.waitForTimeout(900); ok('nước sai được báo', await p.locator('.note.no').count() === 1);
    await mv(p, 'e1', 'g1'); await p.waitForSelector('.note.ok'); ok('nhập thành đúng', true); await shot(p, 'd-bai');
    await go(p, 'bai-chieu-het-hai-xe'); await p.click('#nx'); await mv(p, 'b6', 'b8'); await p.click('#nx'); await mv(p, 'g2', 'g4'); await p.click('#nx'); await mv(p, 'a2', 'a4'); await p.waitForSelector('.sq.last', { timeout: 20000 }); await p.waitForFunction(() => document.querySelectorAll('.sq.last [href^="#b"], .sq.last use[href^="#b"]').length > 0, null, { timeout: 20000 }); ok('máy đáp trong bài đánh', true);
    for (const h of ['luyen', 'khai-cuoc', 'van-mau', 'tan-cuoc', 'tien-do', 'ca-nhan', 'choi']) { await go(p, h); ok('mở ' + h, (await p.textContent('#view')).length > 80); if (['luyen', 'choi', 'tien-do'].includes(h)) await shot(p, 'd-' + h); }
    await p.check('input[name=lv][value="1"]', { force: true }); await p.click('text=Bắt đầu ván mới'); await p.waitForSelector('#mv');
    // tự đánh nhanh một ván rồi xem lại
    let n = 0; for (; n < 14; n++) { const u = await p.evaluate(async () => { const { Chess } = await import('/hoc-co-vua/vendor/chess.js'); const s = JSON.parse(localStorage['covua.v1']); const g = s.people[s.cur].cur; if (!g) return null; const c = new Chess(); g.m.forEach(m => c.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] })); const x = c.moves({ verbose: true }).filter(m => !m.promotion); return x[(g.m.length * 7) % x.length].lan; }); if (!u) break; await mv(p, u.slice(0, 2), u.slice(2, 4)); await p.waitForFunction(k => { const s = JSON.parse(localStorage['covua.v1']), g = s.people[s.cur].cur; return !g || g.m.length >= k; }, 2 * n + 2, { timeout: 20000 }); }
    ok('chơi với máy ' + n + ' lượt', n > 3); await shot(p, 'd-van'); await p.reload(); await p.waitForSelector('#mv'); ok('tải lại vẫn còn ván', (await p.textContent('#mv')).includes('5.'));
    if (await p.locator('#rs').count()) { await p.click('#rs'); await p.click('dialog .main'); } await p.click('text=Xem lại ván này'); await p.waitForSelector('#ev:not([hidden])', { timeout: 60000 }); await shot(p, 'd-xemlai'); ok('phân tích ván', (await p.textContent('#sum')).includes('chính xác')); console.log('  ' + (await p.textContent('#say')).slice(0, 260)); await p.context().close();
  };
  const drills = async () => {
    const p = await mk({ viewport: { width: 1280, height: 820 } }); await p.fill('#nm', 'An'); await p.click('#f .btn.main'); await p.waitForSelector('.plan');
    await go(p, 'bai-tap'); await p.waitForSelector('#gv'); await p.waitForTimeout(900);
    const sol = async () => p.evaluate(async () => (await (await fetch('/hoc-co-vua/data/puzzles.json')).json()));
    const all = await sol(); ok('kho bài ' + all.length, all.length > 100); await shot(p, 'd-baitap'); await p.click('#gv'); await p.waitForSelector('#nx', { timeout: 20000 }); ok('xem lời giải', (await p.textContent('#say')).includes('Lời giải'));
    ok('bài sai vào lịch ôn', await p.evaluate(() => { const s = JSON.parse(localStorage['covua.v1']); return Object.keys(s.people[s.cur].srs).length === 1; }));
    await p.evaluate(() => { const s = JSON.parse(localStorage['covua.v1']), x = s.people[s.cur].srs; for (const k in x) x[k].due = '2020-01-01'; localStorage['covua.v1'] = JSON.stringify(s); }); await p.reload(); await go(p, 'on-lai'); await p.waitForSelector('#ht'); await p.waitForTimeout(900);
    const id = await p.evaluate(() => { const s = JSON.parse(localStorage['covua.v1']); return Object.keys(s.people[s.cur].srs)[0]; }), z = all.find(x => x[0] === id), m = z[2].split(' '); for (let i = 1; i < m.length; i += 2) { await mv(p, m[i].slice(0, 2), m[i].slice(2, 4)); if (m[i][4]) await p.click(`.promo [value=${m[i][4]}]`); await p.waitForTimeout(800); } ok('ôn lại đúng', (await p.textContent('#say')).includes('Chính xác'));
    await go(p, 'quan-treo'); await p.waitForSelector('#gv'); await p.click('#gv'); ok('quân treo', (await p.textContent('#say')).includes('đang treo')); await shot(p, 'd-treo');
    await go(p, 'toa-do'); await p.click('[data-f="0"]'); const t = await p.textContent('.big'); await p.click(`#view .sq[data-s=${t}]`); ok('tọa độ', await p.textContent('#pt') === '1');
    await go(p, 'di-ma'); ok('đường mã', (await p.textContent('#say')).includes('Ít nhất'));
    await go(p, 'kc-bay-legal'); for (const [a, c] of [['e2', 'e4'], ['g1', 'f3'], ['f1', 'c4'], ['b1', 'c3'], ['f3', 'e5'], ['c4', 'f7'], ['c3', 'd5']]) { await p.waitForFunction(() => document.querySelector('.arrows'), null, { timeout: 8000 }); await p.waitForTimeout(120); await mv(p, a, c); await p.waitForTimeout(1050); } await p.waitForTimeout(600); ok('khai cuộc', (await p.textContent('#say')).includes('Hết biến'));
    await go(p, 'vm-opera'); await p.click('[data-g="9"]'); await shot(p, 'd-vanmau'); await p.click('#gs'); await mv(p, 'd2', 'd4'); await p.waitForTimeout(1400); ok('đoán nước', (await p.textContent('#say')).includes('1/1'));
    await go(p, 'kiem-tra'); await p.click('[data-k="0"]'); ok('bài kiểm tra', await p.locator('.note.ok').count() === 1);
    await go(p, 'bai-luat-phong-cap'); await p.click('#nx'); await p.focus('.sq[data-s=e7]'); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('Enter'); await p.click('.promo [value=n]'); await p.waitForSelector('.note.ok'); ok('phong cấp bằng bàn phím', true); await p.context().close();
  };
  const phone = async () => {
    const p = await mk({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, colorScheme: 'dark' }); await p.fill('#nm', 'Minh'); await p.check('input[name=kid][value="1"]', { force: true }); await p.click('#f .btn.main'); await p.waitForSelector('.plan'); await shot(p, 'm-home');
    for (const h of ['home', 'hoc', 'luyen', 'choi', 'tien-do', 'ca-nhan', 'bai-an-toan-doa', 'khai-cuoc', 'kc-y-cham', 'bai-tap', 'vm-reti']) { await go(p, h); await p.waitForTimeout(300); ok('điện thoại không tràn ngang: ' + h, !await wide(p)); if (['hoc', 'bai-an-toan-doa', 'bai-tap', 'choi'].includes(h)) await shot(p, 'm-' + h); }
    await go(p, 'choi'); await p.check('input[name=who][value=two]', { force: true }); await p.check('input[name=tc][value="10"]', { force: true }); await p.check('#tm', { force: true }); await p.click('text=Bắt đầu ván mới'); await p.waitForSelector('#c0'); await p.tap('#view .sq[data-s=g1]'); await p.tap('#view .sq[data-s=e2]'); ok('chạm là đi', await p.locator('.sq.sel[data-s=g1]').count() === 1); await p.tap('#view .sq[data-s=f3]'); await p.waitForTimeout(900); ok('tự xoay bàn', await p.evaluate(() => document.querySelector('.sq').dataset.s === 'h1')); await shot(p, 'm-hai-nguoi'); await p.context().close();
  };
  await Promise.all([desk(), drills(), phone()].map(x => x.catch(e => { fail++; console.log('✗', e.message.slice(0, 600)); }))); if (errs.length) { fail++; console.log('Lỗi trang:', [...new Set(errs)]); } await b.close(); console.log(fail ? fail + ' lỗi' : 'Tất cả đạt'); process.exit(fail ? 1 : 0);
})();
