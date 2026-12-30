// Kiểm tra khai cuộc và ván mẫu: hợp lệ, ghi chú đúng bên, và nước của học viên không phải nước kém.
import { Chess } from '../vendor/chess.js';
import { Engine, win } from './engine-node.mjs';
import OP from '../data/openings.js'; import GM from '../data/games.js';
const [, , part = 0, of = 1] = process.argv; const e = await new Engine().init(); let bad = 0;
const say = (...a) => { bad++; console.log('✗', ...a); };
for (const [k, o] of [...OP, ...GM].entries()) {
  if (k % of != part) continue;
  const c = new Chess(), ms = o.m.split(' ');
  for (const [i, m] of ms.entries()) {
    const mine = o.s && (i % 2 === 0) === (o.s === 'w'); let a; if (mine) a = (await e.go(c.fen(), { depth: 13 }))[0];
    let r; try { r = c.move(m); } catch { say(o.id, i + 1, m, 'sai luật'); break; }
    if (r.san !== m) say(o.id, i + 1, m, '≠', r.san);
    if (mine && !c.isGameOver()) { const b = (await e.go(c.fen(), { depth: 13 }))[0], d = win(a) - (100 - win(b)); if (d > 9) say(o.id, i + 1, m, 'kém', d.toFixed(0), 'nên', a.pv[0]); }
  }
  for (const i of Object.keys(o.t)) if (i > ms.length || (o.s && (i % 2 === 1) !== (o.s === 'w'))) say(o.id, 'ghi chú', i);
  const l = (await e.go(c.fen(), { depth: 14 })); console.log(o.id, ms.length, c.isCheckmate() ? 'chiếu hết' : 'cuối: ' + (c.turn() === 'w' ? 1 : -1) * (l[0].cp ?? 9999));
}
e.quit(); process.exit(bad ? 1 : 0);
