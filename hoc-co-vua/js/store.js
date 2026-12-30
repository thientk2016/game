// Mọi tiến độ nằm trong trình duyệt của máy này. Mỗi người trong nhà một hồ sơ riêng.
import { today, addDays } from './util.js';
const KEY = 'covua.v1';
let mem = null;
const blank = () => ({ v: 1, cur: null, people: {}, set: { vi: true, coords: true, sound: true, theme: 'auto' } });
export function load() {
  if (mem) return mem;
  try { mem = JSON.parse(localStorage.getItem(KEY)); } catch { /* bị chặn lưu */ }
  if (!mem || mem.v !== 1) mem = blank();
  return mem;
}
export let saveOk = true;
export function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); saveOk = true; } catch { saveOk = false; } }
export const db = () => load();
export const me = () => load().people[load().cur];
export function addPerson(name, piece, kid) {
  const id = 'p' + Date.now().toString(36);
  load().people[id] = { id, name, piece, kid, start: today(), lessons: {}, test: null, rating: kid ? 500 : 700, solved: 0, tried: 0, seen: {}, srs: {}, open: {}, games: [], days: {}, drill: {}, level: kid ? 1 : 3, themes: {}, guess: {} };
  mem.cur = id; save(); return id;
}
export function log(kind, n = 1) { const p = me(); if (!p) return; const d = p.days[today()] ??= {}; d[kind] = (d[kind] || 0) + n; save(); }
export function streak(p = me()) {
  let d = today(), n = 0; if (!p.days[d]) d = addDays(d, -1);
  while (p.days[d]) { n++; d = addDays(d, -1); } return n;
}
// Lặp lại ngắt quãng: sai thì mai gặp lại, đúng thì giãn dần
const STEP = [1, 3, 7, 16, 35];
export function srsAdd(id, item) { const p = me(); p.srs[id] = { ...(item || {}), box: 0, due: addDays(today(), 1) }; save(); }
export function srsHit(id, ok) {
  const s = me().srs[id]; if (!s) return;
  if (!ok) { s.box = 0; s.due = addDays(today(), 1); }
  else if (++s.box >= STEP.length) delete me().srs[id];
  else s.due = addDays(today(), STEP[s.box]);
  save();
}
export const srsDue = (p = me()) => Object.keys(p.srs).filter(k => p.srs[k].due <= today());
export function importData(txt) {
  const x = JSON.parse(txt);
  if (x?.v !== 1 || typeof x.people !== 'object' || !Object.values(x.people).every(p => p && typeof p.name === 'string' && p.lessons && p.days)) throw new Error('Sai định dạng');
  mem = x; if (!mem.people[mem.cur]) mem.cur = Object.keys(mem.people)[0] || null; save();
}
export const exportData = () => JSON.stringify(load());
