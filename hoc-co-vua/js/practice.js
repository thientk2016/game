// Phòng luyện: chiến thuật, ôn lại, quân treo, tọa độ, đường mã, khai cuộc, ván mẫu.
import { Chess } from '../vendor/chess.js';
import { Board, sound } from './board.js';
import { $, $$, esc, wait, pick, shuffle, san, uci, clamp, today, NAME, lname } from './util.js';
import { db, me, save, log, srsAdd, srsHit, srsDue } from './store.js';
import { puzzles, THEMES } from './content.js';
import { analyse } from './engine.js';
import { hanging, drop, lineSan } from './explain.js';
import { md } from './steps.js';
import OPEN, { GROUPS } from '../data/openings.js';
import GAMES from '../data/games.js';
const vi = () => db().set.vi;
const frame = (root, title, back = 'luyen') => { root.innerHTML = `<a class="back" href="#${back}">‹ <span>Quay lại</span><b>${esc(title)}</b></a><div class="stage"><div><div id="bd"></div></div><div class="side"><h2>${esc(title)}</h2><div class="say side" id="say" aria-live="polite"></div><div id="act" class="side"></div></div></div>`; return [$('#say', root), $('#act', root)]; };
const mk = (root, fen, o = {}) => { const el = document.createElement('div'); el.id = 'bd'; if (o.can || o.onSquare) el.classList.add('play'); $('#bd', root).replaceWith(el); return new Board(el, { fen, ...o }); };
const note = (k, t) => `<div class="note ${k}">${md(t)}</div>`;

export function tactics(root, { review = false, theme = '' } = {}) {
  let dead = false, count = 0, good = 0, todo = [];
  const [say, act] = frame(root, review ? 'Ôn lại bài sai' : 'Chiến thuật', review ? 'home' : 'luyen');
  say.innerHTML = '<p>Đang mở kho bài…</p>'; const p = me();
  const choose = all => {
    if (review) { const id = todo.shift(); if (!id) return null; const s = p.srs[id]; return s.fen ? { id, fen: s.fen, moves: [null, ...s.sol], mine: s } : all.find(x => x.id === id) || (delete p.srs[id], choose(all)); }
    const pool = all.filter(x => (!theme || x.th.includes(theme)) && !p.seen[x.id]);
    if (!pool.length) { // đã làm hết: cho làm lại từ đầu chủ đề này
      for (const x of all) if (!theme || x.th.includes(theme)) delete p.seen[x.id]; return pick(all.filter(x => !theme || x.th.includes(theme))); }
    return pick(pool.sort((a, b) => Math.abs(a.rating - p.rating) - Math.abs(b.rating - p.rating)).slice(0, 12));
  };
  (async () => {
    let all; try { all = await puzzles(); } catch (e) { say.innerHTML = note('no', e.message + '. Kiểm tra mạng rồi tải lại trang.'); return; }
    if (dead) return; if (review) todo = srsDue(p); one();
    async function one() {
      const z = choose(all); if (!z) { save(); say.innerHTML = count ? note('ok', `Xong phần ôn hôm nay: đúng ${good}/${count}.`) : '<p>Hôm nay không có bài nào cần ôn. Những bài bạn làm sai sẽ tự quay lại đây.</p>'; act.innerHTML = '<a class="btn main" href="#home">Về trang chính</a>'; return; }
      const start = new Chess(z.fen); let k = 1, failed = false, busy = true;
      const side = z.moves[0] ? (start.turn() === 'w' ? 'b' : 'w') : start.turn();
      const ask = () => `<p>Bạn cầm <b>${side === 'w' ? 'Trắng' : 'Đen'}</b>. ${z.mine ? 'Đây là thế trong ván của chính bạn. Lần trước bạn đi ' + esc(san(z.mine.was, vi())) + '. Tìm nước tốt hơn.' : 'Tìm nước tốt nhất.'}</p>`;
      const bd = mk(root, z.fen, { flip: side === 'b', can: c => c === side && !busy, onMove: mv });
      say.innerHTML = ask(); act.innerHTML = `<div class="row"><button class="btn" id="ht">Gợi ý</button><button class="btn" id="gv">Xem lời giải</button></div>${review ? `<small>Còn ${todo.length} bài sau bài này</small>` : `<small>Điểm chiến thuật của bạn: <b>${Math.round(p.rating)}</b>. Bài này: ${z.rating}</small>`}`;
      $('#ht', act).onclick = () => { fail(false); const h = z.moves[k]; bd.show({ marks: { [h.slice(0, 2)]: 'b' } }); say.innerHTML = ask() + note('', `Quân cần đi là ${lname(bd.c.get(h.slice(0, 2)).type)}. Chỉ là gợi ý, bạn tự tìm ô đến.`); };
      $('#gv', act).onclick = async () => { fail(false); busy = true; act.innerHTML = ''; for (; k < z.moves.length; k++) { bd.play(z.moves[k]); await wait(700); if (dead) return; } end(false); };
      if (z.moves[0]) { await wait(450); if (dead) return; bd.play(z.moves[0]); } busy = false;
      function fail(snd = true) { if (snd) sound('bad'); failed = true; }
      async function mv(m) {
        const want = z.moves[k]; bd.show();
        let ok = m.lan === want || bd.c.isCheckmate();
        if (!ok && z.mine) { busy = true; say.innerHTML = ask() + note('', 'Đang kiểm tra nước này…'); try { const b = await analyse(bd.c.fen(), { depth: 13, ms: 900 }); const a = await analyse(z.fen, { depth: 13, ms: 900 }); if (dead) return; ok = drop(a[0], b[0]) < 5; if (ok) return end(!failed); } catch { /* coi như chưa đúng */ } busy = false; if (dead) return; }
        if (ok) { k++; if (bd.c.isCheckmate() || k >= z.moves.length) return end(!failed); busy = true; say.innerHTML = ask() + note('ok', 'Đúng. Tiếp tục nhé.'); await wait(420); if (dead) return; bd.play(z.moves[k++]); busy = false; return; }
        fail(); busy = true; say.innerHTML = ask() + note('no', 'Chưa phải. Xét lại: có nước chiếu nào, nước ăn nào, nước dọa nào?'); await wait(650); if (dead) return; bd.c.undo(); bd.last = null; bd.draw(); busy = false;
      }
      function end(win) {
        busy = true; count++; if (win) { good++; sound('good'); } bd.o.can = () => false;
        if (review) srsHit(z.id, win);
        else {
          const e = 1 / (1 + 10 ** ((z.rating - p.rating) / 400)), was = p.rating; p.rating = clamp(p.rating + (p.tried < 20 ? 48 : 24) * ((win ? 1 : 0) - e), 200, 2800); p.tried++; if (win) p.solved++; p.seen[z.id] = 1;
          for (const t of z.th) { const a = p.themes[t] ??= [0, 0]; a[1]++; if (win) a[0]++; } if (!win) srsAdd(z.id);
          $('small', act)?.remove(); z.dr = Math.round(p.rating - was);
        }
        log('puz'); const from = z.moves[0] ? (() => { const c = new Chess(z.fen); c.move(uci(z.moves[0])); return c.fen(); })() : z.fen;
        const names = (z.th || []).map(t => THEMES[t]).filter(Boolean).join(', ');
        say.innerHTML = note(win ? 'ok' : 'no', `**${win ? 'Chính xác!' : review ? 'Mai gặp lại bài này.' : 'Bài này sẽ quay lại vào ngày mai.'}** ${names ? 'Đòn: ' + names + '. ' : ''}Lời giải: ${lineSan(from, z.moves.slice(1), vi(), 12)}.${z.mine?.txt ? ' ' + z.mine.txt : ''}`) + (review ? '' : `<p>Điểm: <b>${Math.round(p.rating)}</b> (${z.dr >= 0 ? '+' : ''}${z.dr}). Lần này đúng ${good}/${count}.</p>`);
        act.innerHTML = '<div class="row"><button class="btn main" id="nx">Bài tiếp</button><button class="btn" id="ag">Xem lại thế</button></div>'; $('#nx', act).onclick = one; $('#nx', act).focus({ preventScroll: true }); $('#ag', act).onclick = async () => { const b = mk(root, from, { flip: side === 'b' }); for (const u of z.moves.slice(1)) { await wait(800); if (dead || !b.el.isConnected) return; b.play(u); } };
      }
    }
  })();
  return () => { dead = true; };
}

const best = (k, v) => { const p = me(), old = p.drill[k] || 0; if (v > old) p.drill[k] = v; log('drill'); save(); return v > old ? 'Kỷ lục mới!' : 'Kỷ lục: ' + Math.max(old, v) + '.'; };
export function loose(root) {
  let dead = false, n = 0, pts = 0, sets = []; const [say, act] = frame(root, 'Tìm quân treo'), N = 8;
  say.innerHTML = '<p>Đang chọn thế cờ…</p>';
  puzzles().then(all => {
    if (dead) return; for (const z of shuffle(all)) { const c = new Chess(z.fen), h = [...hanging(c, 'w'), ...hanging(c, 'b')].map(p => p.square); if (h.length && h.length < 4) sets.push([z.fen, h]); if (sets.length >= N) break; } one();
  }).catch(e => { say.innerHTML = note('no', e.message); });
  function one() {
    if (n >= sets.length) { say.innerHTML = note('ok', `Bạn đúng ${pts}/${sets.length} thế. ${best('loose', pts)}`); act.innerHTML = '<button class="btn main" id="nx">Chơi lại</button>'; $('#nx', act).onclick = () => { n = pts = 0; sets = []; loose(root); }; return; }
    const [fen, h] = sets[n], got = {}; let miss = 0; say.innerHTML = `<p>Chạm vào <b>mọi quân đang bị tấn công mà không ai bảo vệ</b>, của cả hai bên.</p><p>Thế ${n + 1}/${sets.length}. Có <b>${h.length}</b> quân.</p>`; act.innerHTML = '<button class="btn" id="gv">Xem đáp án</button>';
    const bd = mk(root, fen, { onSquare: s => { if (got[s] || !bd.c.get(s)) return; if (h.includes(s)) { got[s] = 'g'; sound('move'); } else { got[s] = 'r'; miss++; sound('bad'); } bd.show({ marks: got }); if (h.every(x => got[x] === 'g')) end(); } });
    const end = () => { bd.o.onSquare = () => {}; if (!miss) { pts++; sound('good'); } const c = bd.c, arrows = h.flatMap(s => c.attackers(s, c.get(s).color === 'w' ? 'b' : 'w').map(a => [a, s, 'r'])); h.forEach(s => got[s] = 'g'); bd.show({ marks: got, arrows }); say.innerHTML += note(miss ? 'no' : 'ok', h.map(s => `${NAME[c.get(s).type]} ${s}`).join(', ') + ' đang treo. Mũi tên chỉ quân đang tấn công.'); act.innerHTML = '<button class="btn main" id="nx">Thế tiếp</button>'; $('#nx', act).onclick = () => { n++; one(); }; };
    $('#gv', act).onclick = () => { miss = 1; end(); };
  }
  return () => { dead = true; };
}
export function coords(root) {
  let timer, left, pts, target, bd; const [say, act] = frame(root, 'Tọa độ'), set = db().set, keep = set.coords;
  const E = '8/8/8/8/8/8/8/8 w - - 0 1', idle = t => { set.coords = keep; clearInterval(timer); bd = mk(root, E); say.innerHTML = t; act.innerHTML = '<div class="row"><button class="btn main" data-f="0">Bắt đầu, phía Trắng</button><button class="btn" data-f="1">Phía Đen</button></div>'; $$('[data-f]', act).forEach(b => b.onclick = () => go(b.dataset.f === '1')); };
  const nxt = () => { let t; do t = pick([...'abcdefgh']) + (1 + Math.floor(Math.random() * 8)); while (t === target); target = t; $('.big', say).textContent = t; };
  const go = flip => {
    left = 30; pts = 0; set.coords = false; act.innerHTML = ''; say.innerHTML = '<p class="big"></p><p>Còn <b id="tm">30</b> giây. Đúng: <b id="pt">0</b></p>';
    bd = mk(root, E, { flip, onSquare: s => { const ok = s === target; bd.show({ marks: { [s]: ok ? 'g' : 'r' } }); sound(ok ? 'move' : 'bad'); if (ok) { pts++; $('#pt', say).textContent = pts; nxt(); } } }); nxt();
    timer = setInterval(() => { if (--left <= 0) idle(note('ok', `Bạn tìm đúng ${pts} ô trong 30 giây. ${best('coords', pts)}`)); else $('#tm', say).textContent = left; }, 1000);
  };
  idle('<p>Chạm đúng ô được gọi tên, càng nhiều càng tốt trong 30 giây. Chữ trên bàn cờ sẽ được giấu đi.</p><p class="soft">Trên 15 ô là khá, trên 25 ô là rất thạo.</p>');
  return () => { clearInterval(timer); set.coords = keep; };
}
const KN = s => { const f = s.charCodeAt(0), r = +s[1], o = []; for (const [a, b] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) { const x = f + a, y = r + b; if (x > 96 && x < 105 && y > 0 && y < 9) o.push(String.fromCharCode(x) + y); } return o; };
export function knight(root) {
  let n = 0, pts = 0; const [say, act] = frame(root, 'Đường đi của mã'), N = 8;
  const dist = (a, b) => { let q = [a], d = 0; const seen = new Set(q); while (!q.includes(b)) { q = q.flatMap(KN).filter(s => !seen.has(s) && seen.add(s)); d++; } return d; };
  const rnd = () => pick([...'abcdefgh']) + (1 + Math.floor(Math.random() * 8));
  function one() {
    if (n >= N) { say.innerHTML = note('ok', `Đi tối ưu ${pts}/${N} lần. ${best('knight', pts)}`); act.innerHTML = '<button class="btn main" id="nx">Chơi lại</button>'; $('#nx', act).onclick = () => { n = pts = 0; one(); }; return; }
    let a = rnd(), b; do b = rnd(); while (b === a || dist(a, b) < 2); const D = dist(a, b), path = [a]; let at = a;
    const fen = s => { const g = Array.from({ length: 8 }, () => Array(8).fill('1')); g[8 - s[1]][s.charCodeAt(0) - 97] = 'N'; return g.map(r => r.join('').replace(/1+/g, x => x.length)).join('/') + ' w - - 0 1'; };
    say.innerHTML = `<p>Đưa mã tới ô <b>${b}</b> (ô xanh) bằng ít nước nhất.</p><p>Lượt ${n + 1}/${N}. Ít nhất là <b>${D}</b> nước.</p>`; act.innerHTML = '';
    const draw = () => { bd.set(fen(at)); bd.show({ marks: { [b]: 'g' }, arrows: path.slice(1).map((s, i) => [path[i], s, 'b']) }); };
    const bd = mk(root, fen(a), { onSquare: s => { if (at === b) return; if (!KN(at).includes(s)) { sound('bad'); return; } at = s; path.push(s); sound('move'); draw(); if (at === b) { const ok = path.length - 1 === D; if (ok) { pts++; sound('good'); } say.innerHTML += note(ok ? 'ok' : '', ok ? 'Tối ưu!' : `Tới nơi sau ${path.length - 1} nước. Có đường ngắn hơn, chỉ ${D} nước.`); act.innerHTML = '<button class="btn main" id="nx">Tiếp</button>'; $('#nx', act).onclick = () => { n++; one(); }; } } }); draw();
  }
  one(); return () => {};
}
export function openings(root) {
  const p = me(); root.innerHTML = `<a class="back" href="#luyen">‹ Quay lại</a><h1>Luyện khai cuộc</h1><p>Mỗi biến có hai lượt: <b>học</b> (có giải thích từng nước) rồi <b>tự đi</b> (không nhắc). Chọn một bộ nhỏ và chơi thật thuộc.</p>` + GROUPS.map(g => `<section><h2>${g.n}</h2><ul class="list">${OPEN.filter(o => o.g === g.id).map(o => `<li><a href="#kc-${o.id}"><span><b>${o.n}</b><br><small>${o.d}</small></span><span class="tag ${p.open[o.id] ? 'ok' : ''}">${p.open[o.id] ? `Đã thuộc ${p.open[o.id].n} lần` : 'Chưa học'}</span></a></li>`).join('')}</ul></section>`).join('');
}
export function opening(root, id) {
  const o = OPEN.find(x => x.id === id); if (!o) return openings(root); let dead = false; const [say, act] = frame(root, o.n, 'khai-cuoc'), ms = o.m.split(' '), my = i => (i % 2 === 0) === (o.s === 'w');
  function run(quizMode) {
    let i = 0, miss = 0, bd, busy = false, tries = 0; const hist = [];
    const put = t => { say.innerHTML = `<p class="soft">${esc(o.d)}</p>${t}<p>${hist.map((s, k) => (k % 2 ? '' : `${k / 2 + 1}.&nbsp;`) + esc(san(s, vi()))).join(' ')}</p>`; };
    bd = mk(root, new Chess().fen(), { flip: o.s === 'b', can: c => c === o.s && !busy, onMove: async m => {
      if (m.san === ms[i]) { hist.push(m.san); i++; tries = 0; bd.show(); put(note('ok', o.t[i] || 'Đúng.')); return adv(quizMode ? 350 : 900); }
      miss++; tries++; sound('bad'); busy = true; put(note('no', quizMode && tries > 1 ? `Nước cần nhớ là ${san(ms[i], vi())}. ${o.t[i + 1] || ''}` : 'Không phải nước của biến này. Thử lại.')); await wait(700); if (dead) return; bd.c.undo(); bd.last = null; bd.draw(); busy = false; if (tries > 1) arrow();
    } });
    const arrow = () => { const m = new Chess(bd.c.fen()).move(ms[i]); bd.show({ arrows: [[m.from, m.to, 'g']] }); };
    const adv = async t => {
      busy = true; while (i < ms.length && !my(i)) { await wait(t); if (dead || !bd.el.isConnected) return; hist.push(bd.play(ms[i]).san); i++; }
      if (i >= ms.length) return finish(); busy = false;
      if (!quizMode) { arrow(); put((hist.length > 1 && o.t[i - 1] ? note('ok', o.t[i - 1]) : '') + note('', `Đi **${san(ms[i], vi())}** theo mũi tên. ${o.t[i + 1] || ''}`)); } else if (!hist.length || my(i - 2) === false) put('<p>Tự đi nước tiếp theo.</p>');
    };
    const finish = () => {
      bd.show(); log('open'); if (quizMode && miss <= 1) { const x = me().open[o.id] ??= { n: 0 }; x.n++; x.d = today(); save(); sound('good'); }
      put(note(quizMode && miss > 1 ? 'no' : 'ok', quizMode ? (miss <= 1 ? 'Bạn đã thuộc biến này. Vài hôm nữa quay lại đi thêm lần nữa để nhớ lâu.' : `Sai ${miss} lần. Đi lại lần nữa cho chắc.`) : 'Hết biến. Giờ thử tự đi không nhắc.'));
      act.innerHTML = `<div class="row"><button class="btn main" id="qz">Tự đi, không nhắc</button><button class="btn" id="ln">Học lại</button><a class="btn" href="#khai-cuoc">Biến khác</a></div>`; bind();
    };
    put(quizMode ? '<p>Tự đi các nước của biến này. Sai hai lần sẽ được nhắc.</p>' : ''); adv(500);
  }
  const bind = () => { $('#qz', act).onclick = () => run(true); $('#ln', act).onclick = () => run(false); };
  act.innerHTML = '<div class="row"><button class="btn" id="qz">Tự đi, không nhắc</button><button class="btn" id="ln">Học từ đầu</button></div>'; bind(); run(false);
  return () => { dead = true; };
}
export function games(root) {
  const p = me(); root.innerHTML = `<a class="back" href="#luyen">‹ Quay lại</a><h1>Ván cờ mẫu</h1><p>Xem từng nước có lời bình, hoặc chơi <b>Đoán nước</b>: đặt mình vào vị trí người thắng và tự tìm nước đi của họ.</p><ul class="list">${GAMES.map(g => `<li><a href="#vm-${g.id}"><span><b>${g.n}</b><br><small>${g.p}<br>${g.d}</small></span>${p.guess[g.id] != null ? `<span class="tag ok">Đoán đúng ${p.guess[g.id]}%</span>` : ''}</a></li>`).join('')}</ul>`;
}
export function game(root, id) {
  const g = GAMES.find(x => x.id === id); if (!g) return games(root); let dead = false, i = 0; const [say, act] = frame(root, g.n, 'van-mau'), ms = g.m.split(' '), sts = [];
  { const c = new Chess(); sts.push([c.fen(), null]); for (const m of ms) { const r = c.move(m); sts.push([c.fen(), [r.from, r.to]]); } }
  const noteAt = k => g.t[k] ? note('', g.t[k]) : '';
  function view() {
    const bd = mk(root, sts[i][0], { flip: g.w === 'b' }); bd.set(...sts[i]);
    say.innerHTML = `<p class="soft">${esc(g.p)}</p><p>${i ? `<b>${Math.ceil(i / 2)}${i % 2 ? '.' : '...'} ${esc(san(ms[i - 1], vi()))}</b>` : esc(g.d)}</p>${noteAt(i)}`;
    act.innerHTML = '<div class="row"><button class="btn" data-g="0" aria-label="Về đầu">«</button><button class="btn" data-g="-1">‹ Lùi</button><button class="btn main" data-g="1">Tiến ›</button><button class="btn" data-g="9" aria-label="Tới cuối">»</button></div><button class="btn sun" id="gs">Chơi Đoán nước</button>';
    $$('[data-g]', act).forEach(b => b.onclick = () => { const d = +b.dataset.g; i = d === 0 ? 0 : d === 9 ? ms.length : clamp(i + d, 0, ms.length); view(); $(`[data-g="${d}"]`, act).focus({ preventScroll: true }); }); $('#gs', act).onclick = guess;
  }
  function guess() {
    i = g.from - 1; let ok = 0, n = 0, busy = false, tr = 0; const bd = mk(root, sts[i][0], { flip: g.w === 'b', can: c => c === g.w && !busy, onMove: async m => {
      const right = m.san === ms[i]; if (tr === 0) n++; if (right) { if (tr === 0) ok++; i++; tr = 0; sound('good'); bd.show(); info(note('ok', 'Đúng nước của kỳ thủ. ' + (g.t[i] || ''))); return cont(); }
      tr++; busy = true; bd.c.undo(); await wait(350); if (dead || !bd.el.isConnected) return; bd.last = null; bd.draw();
      if (tr < 2) { info(note('no', 'Kỳ thủ chọn nước khác. Bạn còn một lần thử.')); busy = false; return; }
      bd.play(ms[i]); i++; tr = 0; info(note('no', `Trong ván, nước đi là ${san(ms[i - 1], vi())}. ${g.t[i] || ''}`)); cont();
    } }); bd.set(...sts[i]);
    const info = t => { say.innerHTML = `<p class="soft">${esc(g.p)}</p>${t}<p>Đoán trúng ngay lần đầu: <b>${ok}/${n}</b></p>`; };
    const cont = async () => { busy = true; if (i < ms.length) { await wait(1100); if (dead || !bd.el.isConnected) return; bd.play(ms[i]); i++; } if (i >= ms.length) { const pc = Math.round(ok / Math.max(1, n) * 100), p = me(); p.guess[g.id] = Math.max(p.guess[g.id] || 0, pc); log('master'); save(); say.innerHTML += note('ok', `Hết ván. Bạn đoán trúng ${pc}%. Trên 40% là rất giỏi, vì đây là những nước đi thiên tài.`); return; } busy = false; };
    info(`<p>Bạn cầm <b>${g.w === 'w' ? 'Trắng' : 'Đen'}</b> từ nước ${Math.ceil(g.from / 2)}. Kỳ thủ đã đi gì?</p>`); act.innerHTML = '<div class="row"><button class="btn" id="vw">Xem ván có lời bình</button></div>'; $('#vw', act).onclick = () => { i = 0; view(); };
  }
  view(); return () => { dead = true; };
}
