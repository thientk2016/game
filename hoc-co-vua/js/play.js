// Chơi với máy, hai người một máy, đồng hồ, và xem lại ván.
import { Chess } from '../vendor/chess.js';
import { Board, sound, svg } from './board.js';
import { $, $$, esc, wait, san, uci, ask, today, clamp, toast } from './util.js';
import { db, me, save, log, srsAdd } from './store.js';
import { LEVELS, botMove, analyse, cpOf, winPct, warm } from './engine.js';
import { why, drop, lineSan } from './explain.js';
import { md } from './steps.js';
const TC = { 0: ['Không đồng hồ', 0, 0], 5: ['5 phút + 3 giây', 300, 3], 10: ['10 phút + 5 giây', 600, 5], 15: ['15 phút + 10 giây', 900, 10], 30: ['30 phút + 30 giây', 1800, 30] };
const vi = () => db().set.vi;
const radio = (n, v, l, on) => `<label><input type="radio" name="${n}" value="${v}" ${on ? 'checked' : ''}>${l}</label>`;
export function setup(root) {
  const p = me(), pr = p.pref || {}, others = Object.values(db().people).filter(x => x.id !== p.id);
  const rec = l => { const g = p.games.filter(x => x.lv === l); return g.length ? `<small>Thắng ${g.filter(x => x.r === 1).length}/${g.length}</small>` : ''; };
  root.innerHTML = `<h1>Chơi một ván</h1>${p.cur ? '<p><a class="btn sun" href="#van">Chơi tiếp ván đang dở</a></p>' : ''}
  <form id="f"><fieldset><legend>Đối thủ</legend><div class="pickers">${radio('who', 'bot', 'Máy', pr.who !== 'two')}${radio('who', 'two', 'Hai người, chung máy này', pr.who === 'two')}</div></fieldset>
  <fieldset id="fl"><legend>Trình độ của máy</legend><div class="pickers lvls">${LEVELS.map((l, i) => radio('lv', i + 1, `<b>${i + 1}. ${l.n}</b><small>${l.d}</small>${rec(i + 1)}`, i + 1 === p.level)).join('')}</div></fieldset>
  <fieldset id="fo"><legend>Người ngồi đối diện</legend><input type="text" id="opp" maxlength="24" list="ppl" value="${esc(pr.opp || others[0]?.name || 'Khách')}" aria-label="Tên người ngồi đối diện"><datalist id="ppl">${others.map(o => `<option value="${esc(o.name)}">`).join('')}</datalist></fieldset>
  <fieldset><legend>Bạn cầm quân</legend><div class="pickers">${radio('col', 'w', `<span class="pc">${svg('wk')}</span>Trắng`, (pr.col || 'w') === 'w')}${radio('col', 'b', `<span class="pc">${svg('bk')}</span>Đen`, pr.col === 'b')}${radio('col', 'r', 'Ngẫu nhiên', pr.col === 'r')}</div></fieldset>
  <fieldset><legend>Đồng hồ</legend><div class="pickers">${Object.entries(TC).map(([k, t]) => radio('tc', k, t[0], +k === (pr.tc || 0))).join('')}</div></fieldset>
  <fieldset><legend>Cách chơi</legend><label class="chk"><input type="checkbox" id="tm" ${pr.tm ? 'checked' : ''}><span>Chạm quân nào đi quân đó (luật thi đấu)</span></label><label class="chk"><input type="checkbox" id="st" ${pr.st ? 'checked' : ''}><span>Không gợi ý, không đi lại</span></label><label class="chk" id="ffl"><input type="checkbox" id="fl2" ${pr.fl2 !== false ? 'checked' : ''}><span>Tự xoay bàn cờ theo lượt khi chơi hai người</span></label></fieldset>
  <button class="btn main">Bắt đầu ván mới</button></form>`;
  const f = $('#f', root), sync = () => { const b = f.who.value === 'bot'; $('#fl', f).hidden = !b; $('#fo', f).hidden = b; $('#ffl', f).hidden = b; }; f.onchange = sync; sync(); warm();
  f.onsubmit = async e => {
    e.preventDefault(); if (p.cur && !await ask('Bỏ ván đang dở?', 'Ván cũ sẽ không được lưu.', 'Chơi ván mới', 'Giữ ván cũ')) return;
    const x = { who: f.who.value, opp: $('#opp', f).value.trim() || 'Khách', col: f.col.value, tc: +f.tc.value, tm: $('#tm', f).checked, st: $('#st', f).checked, fl2: $('#fl2', f).checked };
    p.pref = x; if (x.who === 'bot') p.level = +f.lv.value; const t = TC[x.tc];
    p.cur = { ...x, me: x.col === 'r' ? (Math.random() < .5 ? 'w' : 'b') : x.col, lv: x.who === 'bot' ? p.level : 0, m: [], ck: [t[1] * 1000, t[1] * 1000], inc: t[2] * 1000, help: 0 }; save(); location.hash = 'van';
  };
}
export function match(root) {
  const p = me(), g = p.cur; if (!g) return setup(root); let dead = false, busy = false, over = false, timer, last = Date.now(); const bot = !!g.lv, foe = g.me === 'w' ? 'b' : 'w', nameF = bot ? `Máy cấp ${g.lv}: ${LEVELS[g.lv - 1].n}` : g.opp;
  root.innerHTML = `<a class="back" href="#choi">‹ <span>Thoát, ván được lưu lại</span><b>Thoát, ván được lưu lại</b></a><div class="stage match"><div><div class="clock" id="c1"></div><div id="bd" class="play"></div><div class="clock" id="c0"></div></div><div class="side"><div id="msg" aria-live="polite"></div><div class="moves" id="mv"></div><div class="row" id="act"></div></div></div>`;
  const msg = $('#msg', root), bd = new Board($('#bd', root), { flip: g.me === 'b', touch: g.tm, can: c => !busy && !over && (!bot || c === g.me), onMove: m => moved(m) });
  for (const u of g.m) { bd.c.move(uci(u)); } if (g.m.length) { const u = g.m.at(-1); bd.last = [u.slice(0, 2), u.slice(2, 4)]; }
  const fmt = ms => { const s = Math.max(0, ms) / 1000; return s < 20 ? s.toFixed(1) : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; };
  const flipIf = () => { if (!bot && g.fl2) bd.flip = bd.c.turn() === 'b'; };
  function clocks() {
    const b = bd.flip ? 'b' : 'w', put = (id, col) => { const e = $(id, root), i = col === 'w' ? 0 : 1, run = !over && bd.c.turn() === col; e.className = 'clock' + (run ? ' run' : '') + (g.tc && g.ck[i] < 30000 ? ' low' : ''); e.innerHTML = `<span>${esc(col === g.me ? p.name : nameF)} · ${col === 'w' ? 'Trắng' : 'Đen'}</span>${g.tc ? `<b>${fmt(g.ck[i])}</b>` : ''}`; };
    put('#c0', b); put('#c1', b === 'w' ? 'b' : 'w');
  }
  function list() {
    const h = bd.c.history(); let s = ''; for (let i = 0; i < h.length; i += 2) s += `<span>${i / 2 + 1}.</span><span>${esc(san(h[i], vi()))}</span><span>${h[i + 1] ? esc(san(h[i + 1], vi())) : ''}</span>`;
    const e = $('#mv', root); e.innerHTML = s || '<span></span><span style="grid-column:span 2">Chưa có nước nào</span>'; e.scrollTop = 1e6;
  }
  function tools() {
    const a = $('#act', root); if (over) return; a.innerHTML = (g.st ? '' : `<button class="btn" id="ht">Gợi ý</button><button class="btn" id="un">Đi lại</button>`) + `<button class="btn" id="dr">${bot ? 'Đề nghị hòa' : 'Hai bên đồng ý hòa'}</button><button class="btn" id="rs">Xin thua</button>`;
    if (!g.st) {
      $('#ht', a).onclick = async () => { if (busy || over) return; const f = bd.c.fen(); msg.innerHTML = '<div class="note">Đang nghĩ…</div>'; try { const x = await analyse(f, { depth: 13, ms: 1200 }); if (dead || bd.c.fen() !== f) return; g.help++; bd.show({ arrows: [[x.best.slice(0, 2), x.best.slice(2, 4), 'g']] }); msg.innerHTML = `<div class="note">${md(`Thử ${lineSan(f, [x.best], vi(), 1)}. Tự hỏi: vì sao nước này tốt?`)}</div>`; } catch (e) { msg.innerHTML = `<div class="note no">${esc(e.message)}</div>`; } };
      $('#un', a).onclick = () => { if (busy || over) return; const n = bot ? 2 : 1; if (g.m.length < n) return; for (let i = 0; i < n; i++) { bd.c.undo(); g.m.pop(); } g.help++; bd.last = null; bd.sel = null; bd.locked = null; flipIf(); bd.show(); msg.innerHTML = ''; list(); clocks(); save(); };
    }
    $('#rs', a).onclick = async () => { if (over) return; if (await ask('Xin thua ván này?', bot ? 'Nếu còn quân, thử tìm cách cứu hòa trước đã.' : 'Bên đang tới lượt sẽ nhận thua.', 'Xin thua', 'Chơi tiếp') && !over && !dead) end((bot ? g.me : bd.c.turn()) === g.me ? -1 : 1, 'xin thua'); };
    $('#dr', a).onclick = async () => {
      if (over || busy) return; if (!bot) { if (await ask('Hòa ván này?', 'Cả hai người cùng đồng ý?', 'Đồng ý hòa', 'Chơi tiếp') && !over && !dead) end(0, 'hai bên đồng ý hòa'); return; }
      if (bd.c.turn() !== g.me) return; const f = bd.c.fen(); try { const x = await analyse(f, { depth: 12, ms: 800 }); if (dead || over || bd.c.fen() !== f) return; if (g.m.length >= 40 && Math.abs(cpOf(x[0])) < 60 || cpOf(x[0]) > 300) end(0, 'máy đồng ý hòa'); else toast(g.m.length < 40 ? 'Máy chưa muốn hòa, ván còn sớm.' : 'Máy từ chối hòa.'); } catch (e) { toast(e.message); }
    };
  }
  function moved(m) {
    if (over || dead) return; const i = m.color === 'w' ? 0 : 1; if (g.tc) { tick(); if (over) return; g.ck[i] += g.inc; } g.m.push(m.lan); save(); bd.arrows = []; msg.innerHTML = ''; list(); clocks(); if (check()) return;
    if (!bot) { if (g.fl2) setTimeout(() => { if (!dead && !over) { flipIf(); bd.draw(); clocks(); } }, 550); return; } if (bd.c.turn() === foe) reply();
  }
  async function reply() {
    busy = true; const t = Date.now(); try { const u = await botMove(bd.c, g.lv); if (dead || over) return; await wait(Math.max(0, 550 - (Date.now() - t))); if (dead || over) return; busy = false; moved(bd.play(u)); }
    catch (e) { busy = false; if (dead) return; msg.innerHTML = `<div class="note no">${md('Máy cờ gặp lỗi: ' + e.message)}<button class="btn" id="again">Thử lại</button></div>`; $('#again', msg).onclick = reply; }
  }
  function check() {
    const c = bd.c; if (c.isCheckmate()) return end(c.turn() === g.me ? -1 : 1, 'chiếu hết'), true;
    if (c.isStalemate()) return end(0, 'hết nước đi (pat)'), true; if (c.isInsufficientMaterial()) return end(0, 'không đủ quân chiếu hết'), true;
    if (c.isThreefoldRepetition()) return end(0, 'lặp lại thế cờ ba lần'), true; if (c.isDrawByFiftyMoves()) return end(0, 'luật 50 nước'), true; return false;
  }
  function tick() {
    const n = Date.now(), d = n - last; last = n; if (over || !g.tc || !g.m.length) return; const t = bd.c.turn(), i = t === 'w' ? 0 : 1; g.ck[i] -= Math.min(d, 60000);
    if (g.ck[i] <= 0) { g.ck[i] = 0; const lone = bd.c.board().flat().filter(x => x && x.color !== t).length === 1; end(lone ? 0 : t === g.me ? -1 : 1, lone ? 'hết giờ nhưng đối phương chỉ còn vua' : 'hết giờ'); }
  }
  function end(r, how) {
    if (over) return; over = true; clearInterval(timer); sound(r >= 0 ? 'good' : 'bad'); const rec = { d: today(), t: Date.now(), r, how, me: g.me, foe: nameF, lv: g.lv, m: g.m, help: g.help };
    p.games.unshift(rec); p.games = p.games.slice(0, 60); p.cur = null; log('game'); save(); clocks(); const rate = p.games.filter(x => x.lv === g.lv).slice(0, 3), up = bot && r === 1 && g.lv < 10 && rate.filter(x => x.r === 1 && !x.help).length >= 2, dn = bot && r === -1 && g.lv > 1 && rate.length === 3 && rate.every(x => x.r === -1);
    if (up) p.level = g.lv + 1; if (dn) p.level = g.lv - 1; save();
    const head = r === 0 ? 'Hòa' : bot ? (r === 1 ? 'Bạn thắng!' : 'Bạn thua ván này') : (r === 1 ? p.name : g.opp) + ' thắng!';
    msg.innerHTML = `<div class="note ${r < 0 && bot ? 'no' : 'ok'}"><h2>${esc(head)}</h2><p>Kết thúc: ${how}.</p>${up ? `<p>Bạn đã thắng hai ván ở cấp ${g.lv} mà không cần gợi ý. Ván sau thử cấp ${g.lv + 1} nhé.</p>` : dn ? `<p>Ván sau hãy thử cấp ${g.lv - 1} để lấy lại cảm giác.</p>` : ''}</div>`;
    $('#act', root).innerHTML = `${g.m.length > 3 ? '<a class="btn main" href="#xem-lai-0">Xem lại ván này</a>' : ''}<a class="btn" href="#choi">Ván mới</a>`;
  }
  flipIf(); bd.draw(); list(); clocks(); tools(); warm(); timer = setInterval(() => { tick(); if (!over && g.tc) { clocks(); if (Date.now() % 5000 < 250) save(); } }, 250);
  if (!check() && bot && bd.c.turn() === foe) reply();
  return () => { dead = true; clearInterval(timer); save(); };
}
export function review(root, n) {
  const p = me(), g = p.games[n]; if (!g) { location.hash = 'tien-do'; return; } let dead = false, i = g.m.length, two = !g.lv; const c = new Chess(), st = [{ fen: c.fen() }]; for (const u of g.m) { const m = c.move(uci(u)); st.push({ fen: c.fen(), san: m.san, u, last: [m.from, m.to], col: m.color, end: c.isCheckmate() ? 'mate' : c.isDraw() ? 'draw' : '' }); }
  root.innerHTML = `<a class="back" href="#tien-do">‹ <span>Quay lại</span><b>Xem lại: ${esc(g.foe)}</b></a><div class="stage rev"><div><div id="bd"></div></div><div class="side"><h2>Xem lại: ${esc(g.foe)}</h2><div id="sum"></div><canvas class="eval" id="ev" hidden aria-label="Biểu đồ thế cờ theo từng nước"></canvas><div id="say" class="say" aria-live="polite"></div><div class="row nav"><button class="btn" data-g="-99" aria-label="Về đầu">«</button><button class="btn" data-g="-1">‹ Lùi</button><button class="btn main" data-g="1">Tiến ›</button><button class="btn" data-g="99" aria-label="Tới cuối">»</button></div><div class="row"><button class="btn sun" id="nb" hidden>Lỗi tiếp theo</button></div><div class="moves" id="mv"></div></div></div>`;
  const bd = new Board($('#bd', root), { flip: g.me === 'b' }), ev = $('#ev', root), KIND = ['', 'Chưa chính xác', 'Sai lầm', 'Lỗi nặng'], isMine = s => two || s.col === g.me;
  const draw = () => {
    const s = st[i]; bd.set(s.fen, s.last || null); const a = st[i - 1]?.a; bd.show({ arrows: s.q && a ? [[a[0].pv[0].slice(0, 2), a[0].pv[0].slice(2, 4), 'g']] : [] });
    $('#say', root).innerHTML = i === 0 ? '<p>Thế ban đầu.</p>' : `<p><b>${Math.ceil(i / 2)}${s.col === 'w' ? '.' : '...'} ${esc(san(s.san, vi()))}</b>${s.q ? ` <span class="tag no">${KIND[s.q]}</span>` : s.top ? ' <span class="tag ok">Nước tốt nhất</span>' : ''}</p>${s.txt ? md(s.txt) : ''}`;
    let h = ''; for (let k = 1; k < st.length; k++) { if (k % 2) h += `<span>${(k + 1) / 2}.</span>`; h += `<button data-i="${k}" class="${k === i ? 'on ' : ''}${st[k].q === 3 ? 'q2' : st[k].q === 2 ? 'q1' : ''}">${esc(san(st[k].san, vi()))}${['', '', '?', '??'][st[k].q || 0]}</button>`; } const mv = $('#mv', root); mv.innerHTML = h; const on = $('.on', mv); if (on) mv.scrollTop = on.offsetTop - mv.offsetTop - 90; graph();
  };
  const graph = () => {
    if (ev.hidden) return; const w = ev.clientWidth, h = 120, r = devicePixelRatio || 1; ev.width = w * r; ev.height = h * r; const x = ev.getContext('2d'); x.scale(r, r); const X = k => k / (st.length - 1) * w, Y = v => h - v / 100 * h;
    x.fillStyle = '#5a1f33'; x.fillRect(0, 0, w, h); x.fillStyle = '#f3dcb6'; x.beginPath(); x.moveTo(0, h); st.forEach((s, k) => x.lineTo(X(k), Y(s.w ?? 50))); x.lineTo(w, h); x.fill(); x.fillStyle = '#e8604c'; st.forEach((s, k) => { if (s.q > 1 && isMine(s)) { x.beginPath(); x.arc(X(k), clamp(Y(s.w), 5, h - 5), 4.5, 0, 7); x.fill(); } }); x.fillStyle = '#0b6b66'; x.fillRect(X(i) - 1, 0, 2.5, h);
  };
  const go = k => { i = clamp(k, 0, st.length - 1); draw(); };
  $$('[data-g]', root).forEach(b => b.onclick = () => go(i + +b.dataset.g)); $('#mv', root).onclick = e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); }; ev.onclick = e => go(Math.round(e.offsetX / ev.clientWidth * (st.length - 1)));
  const key = e => { if (e.target.closest?.('.board,input,textarea,dialog')) return; if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); }; addEventListener('keydown', key); const ro = new ResizeObserver(graph); ro.observe(ev);
  $('#nb', root).onclick = () => { const bad = st.map((s, k) => s.q > 1 && isMine(s) ? k : 0).filter(Boolean); go(bad.find(k => k > i) || bad[0]); };
  draw();
  (async () => {
    const sum = $('#sum', root); try {
      for (let k = 0; k < st.length; k++) {
        const s = st[k]; sum.innerHTML = `<p>Máy đang đọc ván cờ: ${Math.round(k / st.length * 100)}%</p><div class="bar"><i style="width:${k / st.length * 100}%"></i></div>`;
        s.a = s.end ? Object.assign([s.end === 'mate' ? { mate: 0, pv: [] } : { cp: 0, pv: [] }]) : await analyse(s.fen, { depth: 13, ms: 1500 }); if (dead) return;
        const cp = s.end === 'mate' ? -10000 : cpOf(s.a[0]), wt = s.fen.split(' ')[1] === 'w'; s.w = winPct(wt ? cp : -cp);
        if (k) { const a = st[k - 1].a[0], b = s.a[0]; s.d = s.end === 'mate' ? 0 : drop(a, b); s.top = a.pv[0] === s.u || s.end === 'mate'; s.q = s.top ? 0 : s.d >= 20 ? 3 : s.d >= 10 ? 2 : s.d >= 5 ? 1 : 0; if (s.q) s.txt = why(st[k - 1].fen, s.u, a, b, vi()); }
      }
      const acc = col => { const v = st.filter(s => s.col === col); return v.length ? Math.round(v.reduce((t, s) => t + clamp(103.1668 * Math.exp(-0.04354 * s.d) - 3.1669, 0, 100), 0) / v.length) : 0; }, cnt = (col, q) => st.filter(s => s.col === col && s.q === q).length, row = (n, col) => `<p><b>${esc(n)}</b>: chính xác <b>${acc(col)}%</b>, ${cnt(col, 3)} lỗi nặng, ${cnt(col, 2)} sai lầm</p>`;
      g.acc = acc(g.me); const mine = st.map((s, k) => ({ s, k })).filter(x => x.s.q === 3 && x.s.col === g.me).sort((a, b) => b.s.d - a.s.d); let added = 0;
      if (!g.done) { for (const { s, k } of mine.slice(0, 3)) { const f = st[k - 1]; srsAdd('me' + g.t.toString(36) + k, { fen: f.fen, sol: [f.a[0].pv[0]], was: s.san, txt: s.txt }); added++; } g.done = 1; log('review'); } save();
      sum.innerHTML = `<div class="note">${row(p.name, g.me)}${row(g.foe, g.me === 'w' ? 'b' : 'w')}${mine[0] ? `<p><b>Bài học của ván:</b> nước ${Math.ceil(mine[0].k / 2)}, ${esc(san(mine[0].s.san, vi()))}. ${added ? `Đã đưa ${added} thế vào phần ôn lại, bắt đầu từ ngày mai.` : ''}</p>` : '<p>Bạn không phạm lỗi nặng nào. Rất tốt!</p>'}</div>`;
      ev.hidden = false; if (st.some(s => s.q > 1 && isMine(s))) $('#nb', root).hidden = false; if (mine[0]) go(mine[0].k); else draw();
    } catch (e) { if (!dead) sum.innerHTML = `<div class="note no">${md('Không phân tích được: ' + e.message)}</div>`; }
  })();
  return () => { dead = true; removeEventListener('keydown', key); ro.disconnect(); };
}
