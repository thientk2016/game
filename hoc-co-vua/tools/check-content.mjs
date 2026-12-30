// Chạy song song: node tools/check-content.mjs 0 4 & node tools/check-content.mjs 1 4 & ...
// Kiểm tra mọi thế cờ và đáp án trong giáo trình bằng luật cờ và Stockfish.
import { Chess } from '../vendor/chess.js';
import { Engine, val, win } from './engine-node.mjs';
import { existsSync } from 'node:fs';
const imp = async f => existsSync(new URL(f, import.meta.url)) ? (await import(f)).default : [];
const MODS = [...await imp('../data/lessons-1.js'), ...await imp('../data/lessons-2.js'), ...await imp('../data/lessons-3.js')], TEST = await imp('../data/test.js');
const e = await new Engine().init(); let bad = 0, n = 0; const err = (w, m) => { bad++; console.log('✗', w, m); };
const steps = []; for (const m of MODS) for (const l of m.L) l.S.forEach((s, i) => steps.push([`${m.id}/${l.id}#${i + 1}`, s]));
TEST.forEach((s, i) => { steps.push([`test#${i + 1}`, s]); const [m, l] = s.r.split('/'); if (!MODS.find(x => x.id === m)?.L.find(x => x.id === l)) err('test#' + (i + 1), 'bài ' + s.r + ' không có'); });
const [, , part = 0, of = 1] = process.argv;
const mv = (c, u) => { try { return c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } catch { return null; } };
for (const [w, s] of steps.filter((_, i) => i % of == part)) {
  n++; let c; if (s.f) { try { c = new Chess(s.f); } catch (x) { err(w, x.message); continue; } const o = s.f.split(' '); o[1] = o[1] === 'w' ? 'b' : 'w'; o[3] = '-'; if (new Chess(o.join(' '), { skipValidation: true }).inCheck()) err(w, 'bên vừa đi còn bị chiếu'); }
  if (s.t === 'q' && !(s.c < s.o.length)) err(w, 'đáp án q');
  if (s.t === 's' && typeof s.c === 'string' && !c.moves({ square: s.c.slice(6), verbose: true }).length) err(w, 'không có nước');
  for (const u of Object.keys(s.bad || {})) if (!mv(new Chess(s.f), u)) err(w, 'bad sai ' + u);
  if (s.t === 'm') for (const [i, a] of s.l.entries()) {
    const as = a.split('|');
    if (i % 2 === 0 && !s.any) {
      const r = await e.go(c.fen(), { depth: 14, multipv: 6 }), top = r[0];
      for (const u of as) {
        const d = new Chess(c.fen()); if (!mv(d, u)) { err(w, `${u} sai luật`); continue; }
        let v = r.find(x => x.pv[0] === u); if (!v) v = d.isCheckmate() ? { mate: 1 } : d.isDraw() ? { cp: 0 } : (x => x.mate != null ? { mate: x.mate > 0 ? -x.mate : -x.mate + 1 } : { cp: -x.cp })((await e.go(d.fen(), { depth: 14 }))[0]);
        if (win(top) - win(v) > 6 || (top.mate > 0 && !(v.mate > 0) && (top.mate <= 4 || val(v) < 700))) err(w, `${u} kém: ${JSON.stringify(v)} so với ${top.pv[0]} ${top.mate ?? top.cp}`);
      }
      const others = r.filter(x => !as.includes(x.pv[0]) && (top.mate > 0 ? x.mate > 0 && x.mate <= top.mate : win(top) - win(x) < 2 && Math.abs(val(top) - val(x)) < 60)).map(x => x.pv[0]);
      if (others.length) console.log('·', w, `nước ${i / 2 + 1}: cũng tốt ngang`, others.join(' '));
    }
    if (!mv(c, as[0])) { err(w, as[0] + ' sai luật'); break; }
  }
  if (s.t === 'm' && /chiếu hết|kết thúc/i.test(s.q) && !/đừng|dọa|chiếu hết bạn/i.test(s.q) && !c.isCheckmate()) err(w, 'không chiếu hết');
  if (s.t === 'p') { const r = (await e.go(s.f, { depth: 22 }))[0], v = val(r); if (s.goal === 'draw' ? Math.abs(v) > 120 : v < 250) err(w, 'đích không khớp ' + JSON.stringify(r).slice(0, 60)); }
}
console.log(`${n} bước, ${bad} lỗi`); e.quit(); process.exit(bad ? 1 : 0);
