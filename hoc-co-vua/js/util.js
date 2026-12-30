export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// ngày theo giờ máy của người chơi, dạng YYYY-MM-DD
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return today(new Date(y, m - 1, d + n)); };
export const NAME = { k: 'Vua', q: 'Hậu', r: 'Xe', b: 'Tượng', n: 'Mã', p: 'Tốt' };
export const lname = p => ({ k: 'vua', q: 'hậu', r: 'xe', b: 'tượng', n: 'mã', p: 'tốt' }[p]);
export const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const VI = { K: 'V', Q: 'H', R: 'X', B: 'T', N: 'M' };
// đổi ký hiệu quốc tế sang chữ Việt khi người chơi chọn: Nf3 thành Mf3
export const san = (s, vi) => vi ? s.replace(/[KQRBN]/g, c => VI[c]) : s;
export const uci = m => ({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
export function dialog(html, cls = '') {
  const d = document.createElement('dialog'); d.className = cls; d.innerHTML = html; document.body.append(d);
  d.addEventListener('close', () => d.remove()); d.showModal(); return d;
}
export function ask(title, text, yes = 'Đồng ý', no = 'Thôi') {
  return new Promise(r => {
    const d = dialog(`<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row end"><button class="btn" value="0">${esc(no)}</button><button class="btn main" value="1">${esc(yes)}</button></div>`);
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) d.close(b.value); });
    d.addEventListener('close', () => r(d.returnValue === '1'));
  });
}
let tt;
export function toast(s) { let t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
