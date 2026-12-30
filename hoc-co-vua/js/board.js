// Bàn cờ: kéo thả hoặc chạm hai lần, dùng được bằng bàn phím, có mũi tên và đánh dấu ô.
import { Chess } from '../vendor/chess.js';
import { NAME, dialog, uci } from './util.js';
import { db } from './store.js';
const F = 'abcdefgh';
export const svg = p => `<svg viewBox="0 0 40 40" aria-hidden="true"><use href="#${p}"/></svg>`;
let actx;
export function sound(kind) {
  if (!db().set.sound) return;
  try {
    actx ??= new AudioContext(); const t = actx.currentTime;
    for (const [i, f] of ({ move: [190], take: [150, 110], good: [523, 784], bad: [180, 130] }[kind] || []).entries()) {
      const o = actx.createOscillator(), g = actx.createGain(); o.type = kind === 'good' ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.16, t + i * 0.09); g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.14);
      o.connect(g).connect(actx.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.15);
    }
  } catch { /* máy không có âm thanh */ }
}
export class Board {
  // opts: fen, flip, can(color) có được đi không, onMove(move), onSquare(sq), touch: chạm quân nào đi quân đó
  constructor(el, o = {}) {
    this.el = el; this.o = o; this.flip = !!o.flip; this.marks = {}; this.arrows = []; this.last = null; this.sel = null; this.locked = null;
    this.c = new Chess(); this.focus = null;
    el.classList.add('board'); el.setAttribute('role', 'grid'); el.setAttribute('aria-label', 'Bàn cờ');
    el.addEventListener('pointerdown', e => this.down(e));
    el.addEventListener('keydown', e => this.key(e));
    el.addEventListener('contextmenu', e => e.preventDefault());
    this.set(o.fen || this.c.fen());
  }
  set(fen, last = null) { this.c.load(fen, { skipValidation: true }); this.last = last; this.sel = null; this.locked = null; this.draw(); }
  turn(flip) { this.flip = flip; this.draw(); }
  show({ marks = {}, arrows = [] } = {}) { this.marks = marks; this.arrows = arrows; this.draw(); }
  sqAt(i) { const f = i % 8, r = i >> 3; return this.flip ? F[7 - f] + (r + 1) : F[f] + (8 - r); }
  xy(s) { const f = F.indexOf(s[0]), r = +s[1] - 1; return this.flip ? [7 - f, r] : [f, 7 - r]; }
  legal(s) { return this.sel || s ? this.c.moves({ square: s || this.sel, verbose: true }) : []; }
  may(s) { const p = this.c.get(s); return p && p.color === this.c.turn() && this.o.can?.(p.color); }
  draw() {
    const dots = this.sel ? Object.fromEntries(this.legal().map(m => [m.to, m.captured ? 'cap' : 'dot'])) : {};
    let chk = null; if (this.c.inCheck()) chk = this.c.findPiece({ type: 'k', color: this.c.turn() })[0];
    let h = '';
    for (let i = 0; i < 64; i++) {
      const s = this.sqAt(i), p = this.c.get(s), dark = (F.indexOf(s[0]) + +s[1]) % 2 === 1;
      const cl = ['sq', dark ? 'd' : 'l', this.last?.includes(s) && 'last', this.sel === s && 'sel', chk === s && 'chk', dots[s], this.marks[s] && 'm-' + this.marks[s]].filter(Boolean).join(' ');
      const co = db().set.coords ? (i % 8 === 0 ? `<i class="rk">${s[1]}</i>` : '') + (i > 55 ? `<i class="fl">${s[0]}</i>` : '') : '';
      const nm = s + (p ? `, ${NAME[p.type]} ${p.color === 'w' ? 'trắng' : 'đen'}` : '') + (dots[s] ? ', đi được' : '');
      h += `<div class="${cl}" data-s="${s}" role="gridcell" tabindex="${(this.focus || 'e2') === s ? 0 : -1}" aria-label="${nm}">${co}${p ? svg(p.color + p.type) : ''}</div>`;
    }
    const line = ([a, b, k]) => {
      const [x1, y1] = this.xy(a), [x2, y2] = this.xy(b), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, ex = x2 + .5 - ux * .12, ey = y2 + .5 - uy * .12, bx = ex - ux * .42, by = ey - uy * .42;
      return `<g class="ar ${k || ''}"><line x1="${x1 + .5 + ux * .25}" y1="${y1 + .5 + uy * .25}" x2="${bx}" y2="${by}"/><polygon points="${ex},${ey} ${bx - uy * .26},${by + ux * .26} ${bx + uy * .26},${by - ux * .26}"/></g>`;
    };
    const had = this.el.contains(document.activeElement);
    this.el.innerHTML = h + (this.arrows.length ? `<svg class="arrows" viewBox="0 0 8 8" aria-hidden="true">${this.arrows.map(line).join('')}</svg>` : '');
    if (had && this.focus) this.el.querySelector(`[data-s="${this.focus}"]`)?.focus({ preventScroll: true });
  }
  tap(s) {
    if (this.o.onSquare) return this.o.onSquare(s);
    if (this.sel && this.sel !== s && this.legal().some(m => m.to === s)) return this.go(this.sel, s);
    if (this.locked) return;
    this.sel = this.may(s) && this.sel !== s ? s : null;
    if (this.sel && this.o.touch && this.legal().length) this.locked = s;
    this.draw();
  }
  async go(from, to) {
    const ms = this.legal(from).filter(m => m.to === to); if (!ms.length) return;
    let promotion; if (ms.length > 1) { promotion = await this.promo(ms[0].color); if (!promotion) return; }
    this.sel = null; this.locked = null;
    const m = this.c.move({ from, to, promotion }); this.arrows = []; this.last = [from, to]; this.draw(); sound(m.captured ? 'take' : 'move'); this.o.onMove?.(m);
  }
  promo(col) {
    return new Promise(r => {
      const d = dialog(`<h2>Phong cấp thành quân gì?</h2><div class="promo">${['q', 'r', 'b', 'n'].map(t => `<button value="${t}" aria-label="${NAME[t]}">${svg(col + t)}<span>${NAME[t]}</span></button>`).join('')}</div>`);
      d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) d.close(b.value); });
      d.addEventListener('close', () => r(d.returnValue || null));
    });
  }
  // máy hoặc bài học tự đi quân, có trượt quân
  play(u) {
    const m = this.c.move(typeof u === 'string' && /^[a-h][1-8][a-h][1-8]/.test(u) ? uci(u) : u);
    this.last = [m.from, m.to]; this.sel = null; this.locked = null; this.draw(); sound(m.captured ? 'take' : 'move');
    const pc = this.el.querySelector(`[data-s="${m.to}"] svg`), [a, b] = this.xy(m.from), [x, y] = this.xy(m.to);
    if (pc && !matchMedia('(prefers-reduced-motion:reduce)').matches) pc.animate([{ transform: `translate(${(a - x) * 100}%,${(b - y) * 100}%)` }, { transform: 'none' }], { duration: 190, easing: 'ease-out' });
    return m;
  }
  down(e) {
    if (e.button > 0) return;
    const q = e.target.closest?.('.sq'); if (!q) return; e.preventDefault();
    const s = q.dataset.s; this.focus = s;
    if (this.o.onSquare || !this.may(s) || (this.locked && this.locked !== s)) return this.tap(s);
    const was = this.sel === s; if (!was) this.tap(s);
    const pc = this.el.querySelector(`[data-s="${s}"] svg`), box = this.el.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY; let moved = false;
    const mv = ev => {
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      if (!moved) { moved = true; pc.classList.add('drag'); const c = pc.getBoundingClientRect(); this.off = [c.left + c.width / 2, c.top + c.height / 2]; }
      pc.style.transform = `translate(${ev.clientX - this.off[0]}px,${ev.clientY - this.off[1]}px) scale(1.15)`;
    };
    const up = ev => {
      removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      if (!moved) { if (was && !this.locked) this.tap(s); return; }
      const n = box.width / 8, i = Math.floor((ev.clientX - box.left) / n), j = Math.floor((ev.clientY - box.top) / n);
      const t = i >= 0 && i < 8 && j >= 0 && j < 8 ? this.sqAt(j * 8 + i) : null;
      if (ev.type === 'pointerup' && t && t !== s && this.legal(s).some(m => m.to === t)) this.go(s, t); else this.draw();
    };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }
  key(e) {
    const s = e.target.dataset?.s; if (!s) return;
    const d = { ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) {
      e.preventDefault(); e.stopPropagation(); const cells = [...this.el.querySelectorAll('.sq')], i = cells.indexOf(e.target), j = i + d;
      if (j < 0 || j > 63 || (Math.abs(d) === 1 && (i >> 3) !== (j >> 3))) return;
      e.target.tabIndex = -1; cells[j].tabIndex = 0; cells[j].focus(); this.focus = cells[j].dataset.s;
    } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.focus = s; this.tap(s); }
  }
}
