// Gộp bài tập thành data/puzzles.json. Dạng mỗi bài: [mã, FEN trước nước của đối phương, "nước1 nước2 ...", độ khó, "chủ đề"].
// node tools/build-puzzles.mjs a.jsonl b.jsonl ... [bài chọn từ pick-lichess.mjs] [puzzles.json cũ]
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Chess } from '../vendor/chess.js';
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 99 }, opp = c => c === 'w' ? 'b' : 'w', out = new Map(), cnt = {};
const L = { mateIn1: 'mate1', mateIn2: 'mate2', mateIn3: 'mate3', mateIn4: 'mate3', mateIn5: 'mate3', hangingPiece: 'hanging', fork: 'fork', pin: 'pin', skewer: 'skewer', discoveredAttack: 'discovered', doubleCheck: 'double', backRankMate: 'backrank', promotion: 'promotion', sacrifice: 'sacrifice', endgame: 'endgame' };
const line = (a, b) => { const d = [b.charCodeAt(0) - a.charCodeAt(0), b[1] - a[1]], n = Math.max(...d.map(Math.abs)); return n && (d[0] === 0 || d[1] === 0 || Math.abs(d[0]) === Math.abs(d[1])) ? [d[0] / n, d[1] / n] : null; };
function ray(c, from, [x, y]) { const r = []; let f = from.charCodeAt(0) + x, k = +from[1] + y; while (f > 96 && f < 105 && k > 0 && k < 9) { const p = c.get(String.fromCharCode(f) + k); if (p) r.push(p); f += x; k += y; } return r; }
function check(fen, moves) { const c = new Chess(fen); for (const u of moves) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); return c; }
function classify(fen, moves) {
  const c = new Chess(fen), th = new Set(); let me, sac = false, quiet = false; const n = moves.length / 2;
  moves.forEach((u, i) => {
    const before = new Chess(c.fen()), m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (i === 0) { me = opp(m.color); return; } if (i % 2 === 0) return;
    if (i === 1) { quiet = !m.captured && !c.inCheck(); if (m.captured && m.captured !== 'p' && !before.attackers(m.to, opp(me)).length) th.add('hanging'); }
    if (m.promotion) th.add('promotion'); if (c.isCheckmate()) { const k = c.findPiece({ type: 'k', color: opp(me) })[0]; if ('18'.includes(k[1]) && 'rq'.includes(m.piece) && m.to[1] === k[1]) th.add('backrank'); return; }
    const t = c.board().flat().filter(p => p && p.color !== me && p.type !== 'p' && c.attackers(p.square, me).includes(m.to) && (VAL[p.type] > VAL[m.piece] || !c.attackers(p.square, opp(me)).length));
    if (t.length > 1 && i + 2 < moves.length && t.some(p => p.square === moves[i + 2].slice(2, 4))) th.add('fork');
    if (c.inCheck()) { const k = c.findPiece({ type: 'k', color: opp(me) })[0], a = c.attackers(k, me); if (a.length > 1) th.add('double'); else if (a[0] !== m.to) th.add('discovered');
      if ('brq'.includes(m.piece) && i + 2 < moves.length && moves[i + 2].slice(0, 2) === m.to) { const d = line(m.to, k), r = d && ray(c, m.to, d); if (r?.[0]?.type === 'k' && r[1]?.square === moves[i + 2].slice(2, 4)) th.add('skewer'); } }
    if (VAL[m.piece] - (m.captured ? VAL[m.captured] : 0) > 1 && i + 2 < moves.length && moves[i + 1].slice(2, 4) === m.to) sac = true;
  });
  const mate = c.isCheckmate(); if (mate) th.add(n === 1 ? 'mate1' : n === 2 ? 'mate2' : 'mate3'); if (sac) th.add('sacrifice');
  if (c.board().flat().filter(p => p && !'pk'.includes(p.type)).length <= 6) th.add('endgame'); if (!mate && th.size === (th.has('endgame') ? 1 : 0)) th.add('win');
  let r = mate ? [450, 950, 1300, 1600, 1800][Math.min(n, 5) - 1] : th.has('hanging') && n === 1 ? 500 : 750 + 280 * (n - 1);
  r += (quiet ? 250 : 0) + (sac ? 200 : 0); const h = parseInt(createHash('md5').update(fen).digest('hex').slice(0, 4), 16) % 160 - 80; return [Math.round(Math.min(2300, r + h)), [...th]];
}
for (const f of process.argv.slice(2)) for (const l of readFileSync(f, 'utf8').split('\n')) {
  if (!/^[{\w]|^\["/.test(l) || l.startsWith('PuzzleId')) continue; let id, fen, moves, r, th;
  if (l[0] === '[') { const x = JSON.parse(l.replace(/,$/, '')); [id, fen, , r] = x; moves = x[2].split(' '); th = x[4].split(' '); } // bài đã có sẵn trong puzzles.json
  else if (l[0] === '{') { const o = JSON.parse(l); fen = o.fen; moves = o.moves.split(' '); [r, th] = classify(fen, moves); id = 't' + createHash('md5').update(fen + o.moves).digest('hex').slice(0, 6); if (th.includes('hanging') && th.length < 3 && moves.length === 2 && (cnt.easy = (cnt.easy || 0) + 1) > 140) continue; }
  else { const a = l.split(','); [id, fen] = a; moves = a[2].split(' '); r = +a[3]; th = [...new Set(a[7].split(' ').map(t => L[t]).filter(Boolean))]; if (!th.length) th = ['win']; }
  const c = check(fen, moves); if (th.some(t => /^mate\d/.test(t)) && !c.isCheckmate()) throw new Error('Không chiếu hết: ' + id);
  if (moves.length % 2) throw new Error('Số nước lẻ: ' + id); out.set(fen.split(' ')[0], [id, fen, moves.join(' '), r, th.join(' ')]);
}
const a = [...out.values()].sort((x, y) => x[3] - y[3]); for (const x of a) for (const t of x[4].split(' ')) cnt[t] = (cnt[t] || 0) + 1;
writeFileSync(new URL('../data/puzzles.json', import.meta.url), '[\n' + a.map(x => JSON.stringify(x)).join(',\n') + '\n]\n'); console.log(a.length, 'bài', cnt);
