// Chạy một chuỗi bước học: giải thích, đi quân, trắc nghiệm, chạm ô, đánh với máy.
import { Chess } from '../vendor/chess.js';
import { Board, sound } from './board.js';
import { analyse, cpOf } from './engine.js';
import { $, esc, wait, san } from './util.js';
import { db } from './store.js';
export const md = s => `<p>${esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>`;
let voice; const findVoice = () => voice = self.speechSynthesis?.getVoices().find(v => v.lang.replace('_', '-').startsWith('vi'));
try { findVoice(); speechSynthesis.addEventListener('voiceschanged', findVoice); } catch { /* máy không đọc được */ }
export const canSpeak = () => !!voice;
export function speak(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\*\*/g, '')); u.voice = voice; u.lang = 'vi-VN'; u.rate = .95; speechSynthesis.speak(u); } catch { /* bỏ qua */ } }
export function runSteps(root, steps, { title, back, test, done }) {
  let i = 0, dead = false, wrong = 0; const res = [];
  root.innerHTML = `<a class="back" href="#${back}">‹ <span>Quay lại</span><b>${esc(title)}</b></a><div class="stage"><div><div id="bd"></div></div><div class="side"><h2>${esc(title)}</h2><div class="bar"><i></i></div><div class="say" id="say" aria-live="polite"></div><div id="act" class="side"></div></div></div>`;
  const say = $('#say', root), act = $('#act', root), vi = () => db().set.vi; let bd;
  const fresh = (fen, o = {}) => { const el = document.createElement('div'); el.id = 'bd'; $('#bd', root).replaceWith(el); if (o.can || o.onSquare) el.classList.add('play'); return bd = new Board(el, { fen, flip: fen.split(' ')[1] === 'b', ...o }); };
  const next = () => { i++; i < steps.length ? show() : done(res, wrong); };
  const btns = (extra = '') => { act.innerHTML = `<div class="row">${extra}</div>`; };
  const nextBtn = () => { btns(`<button class="btn main" id="nx">${i === steps.length - 1 ? 'Hoàn thành' : 'Tiếp tục'}</button>`); $('#nx', act).onclick = next; $('#nx', act).focus({ preventScroll: true }); };
  const finish = (ok, txt) => {
    if (dead) return; $('.stage', root).classList.add('done'); res[i] = ok; if (!ok) wrong++; sound(ok ? 'good' : 'bad'); bd.o.can = () => false; bd.o.onSquare = null; bd.sel = null; bd.draw();
    say.insertAdjacentHTML('beforeend', `<div class="note ${ok ? 'ok' : 'no'}"><p><b>${ok ? 'Đúng rồi.' : 'Chưa đúng.'}</b></p>${txt ? md(txt) : ''}</div>`); nextBtn();
  };
  const msg = (t, k = 'no') => { $('#msg', root)?.remove(); say.insertAdjacentHTML('beforeend', `<div id="msg" class="note ${k}">${md(t)}</div>`); };
  function show() {
    const s = steps[i]; $('.bar i', root).style.width = (i / steps.length * 100) + '%'; const fen = s.f || '8/8/8/8/8/8/8/8 w - - 0 1', side = fen.split(' ')[1];
    const label = s.t === 'x' ? '' : `<small>${s.t === 'q' ? 'Câu hỏi' : s.t === 's' ? 'Chạm ô trên bàn cờ' : s.t === 'p' ? 'Đánh với máy' : 'Đi quân trên bàn cờ, bạn cầm ' + (side === 'w' ? 'Trắng' : 'Đen')}</small>`;
    $('.stage', root).classList.remove('done'); say.scrollTop = 0; say.innerHTML = label + md(s.s || s.q);
    if (canSpeak()) { say.insertAdjacentHTML('afterbegin', '<button class="btn" id="rd" aria-label="Đọc cho nghe">Đọc</button>'); $('#rd', say).onclick = () => speak(s.s || s.q); }
    $('.stage', root).classList.toggle('noboard', !s.f);
    ({ x: info, q: quiz, s: squares, m: line, p: fight })[s.t](s, fen, side); scrollTo({ top: 0 });
  }
  function info(s, fen) { fresh(fen, { flip: fen.split(' ')[1] === 'b' && !s.a }).show({ marks: s.k, arrows: s.a }); nextBtn(); }
  function quiz(s, fen) {
    fresh(s.f ? fen : 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', { flip: false });
    act.innerHTML = `<div class="opts">${s.o.map((o, k) => `<button class="btn" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
    act.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; act.onclick = null; const k = +b.dataset.k, old = act.firstElementChild; old.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === s.c) x.classList.add('right'); else if (j === k) x.classList.add('wrong'); }); say.append(old); finish(k === s.c, s.y); };
  }
  function squares(s, fen) {
    const want = typeof s.c === 'string' ? [...new Set(new Chess(fen).moves({ square: s.c.slice(6), verbose: true }).map(m => m.to))] : s.c, got = {}; let miss = 0;
    const left = () => msg(`Còn ${want.filter(q => !got[q]).length} ô.`, '');
    fresh(fen, { flip: false, onSquare: q => {
      if (want.includes(q)) got[q] = 'g'; else if (!got[q]) { miss++; got[q] = 'r'; sound('bad'); }
      bd.show({ marks: { ...got } }); if (want.every(q => got[q] === 'g')) { $('#msg', root)?.remove(); finish(miss < 2, (miss ? `Chạm nhầm ${miss} ô. ` : '') + s.y); } else left();
    } }); left(); btns('<button class="btn" id="gv">Xem đáp án</button>');
    $('#gv', act).onclick = () => { want.forEach(q => got[q] = 'g'); bd.show({ marks: got }); $('#msg', root)?.remove(); finish(false, s.y); };
  }
  function line(s, fen, side) {
    let k = 0, miss = 0;
    const solve = async () => { bd.o.can = () => false; for (; k < s.l.length; k++) { bd.play(s.l[k].split('|')[0]); await wait(650); if (dead) return; } $('#msg', root)?.remove(); finish(false, s.y); };
    fresh(fen, { can: c => c === side, onMove: async m => {
      const exp = s.l[k].split('|'), ix = exp.indexOf(m.lan);
      if (ix >= 0 || bd.c.isCheckmate()) {
        $('#msg', root)?.remove(); k++;
        if (ix !== 0 || k >= s.l.length) return finish(miss < 2, s.y);
        bd.o.can = () => false; await wait(450); if (dead) return; bd.play(s.l[k++]); if (k >= s.l.length) return finish(miss < 2, s.y); bd.o.can = c => c === side; return;
      }
      miss++; sound('bad'); bd.o.can = () => false; const t = s.bad?.[m.lan];
      if (test) return finish(false, `${t || ''} Đáp án: ${sol()}. ${s.y}`);
      msg(t || (miss > 1 && s.h ? 'Gợi ý: ' + s.h : 'Nước này chưa phải nước cần tìm. Thử lại nhé.')); await wait(700); if (dead) return;
      bd.c.undo(); bd.last = null; bd.o.can = c => c === side; bd.draw();
    } });
    const sol = () => { try { bd.c.undo(); const x = new Chess(bd.c.fen()); return san(x.move({ from: s.l[k].slice(0, 2), to: s.l[k].slice(2, 4), promotion: s.l[k].split('|')[0][4] }).san, vi()); } catch { return s.l[k].split('|')[0]; } };
    if (test) return btns(''); btns(`${s.h ? '<button class="btn" id="ht">Gợi ý</button>' : ''}<button class="btn" id="gv">Xem đáp án</button>`);
    if (s.h) $('#ht', act).onclick = () => { miss = Math.max(miss, 1); msg('Gợi ý: ' + s.h, ''); }; $('#gv', act).onclick = solve;
  }
  function fight(s, fen, side) {
    let n = 0, busy = false; const lose = t => { msg(t); sound('bad'); bd.o.can = () => false; };
    const over = () => {
      const c = bd.c; if (c.isCheckmate()) { if (c.turn() === side) lose('Bạn bị chiếu hết. Bấm "Làm lại" để thử lần nữa.'); else finish(true, `Chiếu hết sau ${n} nước.`); return true; }
      if (c.isDraw()) { if (s.goal === 'draw') finish(true, 'Bạn đã giữ được hòa.'); else lose(c.isStalemate() ? 'Đối phương hết nước đi mà không bị chiếu: hòa mất rồi! Trước mỗi nước không chiếu, hãy kiểm tra họ còn ô nào.' : c.isInsufficientMaterial() ? 'Không còn đủ quân để thắng: hòa.' : 'Ván hòa vì lặp ba lần hoặc quá 50 nước.'); return true; } return false;
    };
    const start = () => { n = 0; busy = false; $('#msg', root)?.remove(); fresh(fen, { can: c => c === side && !busy, onMove: async m => {
      n++; $('#msg', root)?.remove(); if (over()) return; busy = true; const my = bd;
      try {
        const a = await analyse(bd.c.fen(), { depth: 16, ms: 700 }); if (dead || my !== bd) return; await wait(200); if (dead || my !== bd) return; const r = bd.play(a.best); if (over()) return;
        if (s.goal === 'promote' && m.promotion && r.to !== m.to) return finish(true, 'Tốt đã phong cấp an toàn. Từ đây là phần chiếu hết bạn đã học.');
        if (s.goal === 'promote' && !bd.c.board().flat().some(p => p && p.color === side && 'pqr'.includes(p.type))) return lose('Bạn đã mất tốt. Làm lại nhé.');
        if (s.goal === 'draw' && n >= s.n) { const v = await analyse(bd.c.fen(), { depth: 14, ms: 700 }); if (dead || my !== bd) return; return cpOf(v[0]) > -300 ? finish(true, `Đã đứng vững ${n} nước.`) : lose('Thế này không giữ được nữa. Làm lại nhé.'); }
        busy = false;
      } catch (e) { if (!dead) { msg('Máy cờ gặp lỗi: ' + e.message); busy = false; } }
    } }); };
    start(); btns(`<button class="btn" id="ht">Gợi ý</button><button class="btn" id="un">Đi lại</button><button class="btn" id="rs">Làm lại</button><button class="btn" id="sk">Để sau</button>`);
    $('#ht', act).onclick = async () => { msg('Gợi ý: ' + s.h, ''); if (busy || bd.c.isGameOver()) return; const my = bd, f = bd.c.fen(); const a = await analyse(f, { depth: 16, ms: 700 }); if (!dead && my === bd && bd.c.fen() === f) bd.show({ arrows: [[a.best.slice(0, 2), a.best.slice(2, 4), 'g']] }); };
    $('#un', act).onclick = () => { if (busy || n < 1) return; if (bd.c.turn() === side) bd.c.undo(); bd.c.undo(); n--; bd.last = null; $('#msg', root)?.remove(); bd.o.can = c => c === side && !busy; bd.show(); };
    $('#rs', act).onclick = start; $('#sk', act).onclick = () => { res[i] = false; next(); };
  }
  show(); return () => { dead = true; try { speechSynthesis?.cancel(); } catch { /* bỏ qua */ } };
}
