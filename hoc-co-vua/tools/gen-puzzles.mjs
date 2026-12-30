// Sinh bài chiến thuật: hai máy yếu đấu nhau, tìm chỗ một bên phạm lỗi và có đúng MỘT cách trừng phạt.
// node tools/gen-puzzles.mjs <số giây> <tệp ra.jsonl>
import { appendFileSync } from 'node:fs';
import { Chess } from '../vendor/chess.js';
import { Engine, val, win } from './engine-node.mjs';
const [, , secs = 60, out = 'puzzles.jsonl'] = process.argv;
const end = Date.now() + secs * 1000, e = await new Engine().init(), seen = new Set();
const mv = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
const only = a => a[0] && (a.length < 2 || (a[0].mate > 0 ? !(a[1].mate > 0) : win(a[0]) - win(a[1]) > 30 && val(a[0]) > 180));
let n = 0, games = 0;
while (Date.now() < end) {
  const c = new Chess(), sk = [0, 1].map(() => Math.floor(Math.random() * 9)); games++;
  let prev = null, prevFen = null, prevMove = null, last = -9;
  for (let ply = 0; ply < 130 && !c.isGameOver() && Date.now() < end; ply++) {
    const a = await e.go(c.fen(), { depth: 9, multipv: 2 });
    if (prev && ply > 7 && ply - last > 3 && c.moves().length > 1 && -val(prev) < 150 && only(a) && (a[0].mate > 0 || val(a[0]) > 220)) {
      const t = new Chess(c.fen()), line = []; let ok = true, first;
      while (true) {
        const b = await e.go(t.fen(), { depth: 14, multipv: 2 });
        if (!only(b)) { ok = line.length > 0 && !(first.mate > 0); break; }
        first ??= b[0]; line.push(b[0].pv[0]); mv(t, b[0].pv[0]);
        if (t.isGameOver() || line.length > 8) break;
        const r = await e.go(t.fen(), { depth: 12 }); line.push(r[0].pv[0]); mv(t, r[0].pv[0]);
        if (t.isGameOver()) { ok = false; break; }
      }
      if (line.length % 2 === 0) line.pop();
      const key = c.fen().split(' ')[0];
      if (ok && line.length && !seen.has(key)) {
        seen.add(key); last = ply; n++;
        appendFileSync(out, JSON.stringify({ fen: prevFen, moves: [prevMove, ...line].join(' '), mate: first.mate > 0 ? (line.length + 1) / 2 : 0, cp: val(first) }) + '\n');
      }
    }
    let u;
    if (ply < 8) { const m = await e.go(c.fen(), { depth: 5, multipv: 5 }); u = m[Math.floor(Math.random() * m.length)].pv[0]; }
    else if (Math.random() < 0.06) { const m = c.moves({ verbose: true }); const x = m[Math.floor(Math.random() * m.length)]; u = x.lan; }
    else u = (await e.go(c.fen(), { depth: 4 + sk[ply % 2] % 4, skill: sk[ply % 2] })).best;
    prev = a[0]; prevFen = c.fen(); prevMove = u; mv(c, u);
    if (a[0] && Math.abs(val(a[0])) > 1200 && Math.random() < 0.3) break;
  }
}
console.log({ games, n }); e.quit(); process.exit(0);
