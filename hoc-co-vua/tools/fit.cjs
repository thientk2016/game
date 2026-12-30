// Đo mọi bước học trên khung iPhone: không cuộn trang, chữ không bị cắt, nút luôn trong khung. node tools/fit.cjs [rộng] [cao] [trẻ em 0/1] [thư mục ảnh]
const { chromium } = require('playwright'); const [, , W = 390, H = 664, KID = 1, out] = process.argv;
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0, min = 999, nodes = [];
  const run = async (part, of) => {
    const c = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(9000);
    await p.addInitScript(() => { const s = speechSynthesis; s.getVoices = () => [{ lang: 'vi-VN' }]; const st = window.setTimeout; window.setTimeout = (f, t, ...a) => st(f, Math.min(t || 0, 15), ...a); });
    await p.goto('http://localhost:8080/hoc-co-vua/'); await p.fill('#nm', 'Minh'); if (+KID) await p.check('input[name=kid][value="1"]', { force: true }); await p.click('#f .btn.main'); await p.waitForSelector('.plan');
    const L = await p.evaluate(async () => { const { ALL } = await import('/hoc-co-vua/js/content.js'), T = (await import('/hoc-co-vua/data/test.js')).default; return [...ALL.map(x => [x.hash, x.l.S.map(s => s.t)]), ['kiem-tra', T.map(s => s.t)]]; });
    const look = async w => { n++; const r = await p.evaluate(() => { const e = document.scrollingElement, s = document.querySelector('#say'), B = [...document.querySelectorAll('#act button,#say button')].filter(x => x.offsetParent), bd = document.querySelector('.stage:not(.noboard) .board'); return { page: e.scrollHeight - innerHeight, wide: e.scrollWidth - innerWidth, cut: s.scrollHeight - s.clientHeight, out: B.filter(x => { const q = x.getBoundingClientRect(); return q.bottom > innerHeight + 1 || q.top < 0 || q.right > innerWidth; }).length, bd: bd ? Math.round(bd.offsetWidth) : 999 }; }); min = Math.min(min, r.bd); if (r.bd < 280) nodes.push(w + ':' + r.bd); if (r.page > 1 || r.wide > 0 || r.cut > 2 || r.out) { bad++; console.log('✗', w, JSON.stringify(r)); if (out) await p.screenshot({ path: `${out}/fit-${w.replace(/\W/g, '_')}.png` }); } };
    for (const [h, ts] of L.filter((_, i) => i % of === part)) {
      await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(80);
      for (const [i, t] of ts.entries()) {
        const w = `${h}#${i + 1}${t}`; await look(w); if (t === 'x') { await p.click('#nx'); continue; } if (t === 'p') { await p.click('#sk'); continue; }
        if (t === 'q') await p.click('#act [data-k="0"]'); else if (await p.locator('#gv').count()) await p.click('#gv');
        else { const m = await p.evaluate(async i => { const T = (await import('/hoc-co-vua/data/test.js')).default; return T[i].l[0].split('|')[0]; }, i); await p.click(`.sq[data-s=${m.slice(0, 2)}]`); await p.click(`.sq[data-s=${m.slice(2, 4)}]`); }
        await p.waitForSelector('#nx'); await look(w + '-xong'); await p.click('#nx');
      }
    } await c.close();
  };
  await Promise.all([0, 1, 2, 3].map(i => run(i, 4).catch(e => { bad++; console.log('✗', i, e.message.slice(0, 300)); }))); await b.close(); console.log(`${W}x${H}: ${n} màn hình, ${bad} lỗi, bàn cờ nhỏ nhất ${min}px; dưới 280px:`, nodes.length, nodes.slice(0, 8).join(' ')); process.exit(bad ? 1 : 0);
})();
