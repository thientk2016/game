// Biến con số của máy thành lời giải thích dễ hiểu.
import { Chess } from '../vendor/chess.js';
import { VAL, lname, san, uci } from './util.js';
import { cpOf, winPct } from './engine.js';
const opp = c => c === 'w' ? 'b' : 'w';
export function hanging(c, col) { // quân của bên col bị tấn công mà không ai giữ
  return c.board().flat().filter(p => p && p.color === col && p.type !== 'k' && c.attackers(p.square, opp(col)).length && !c.attackers(p.square, col).length);
}
// quân vừa đi tới ô s đang đánh những mục tiêu đáng giá nào
export function targets(c, s) {
  const me = c.get(s); if (!me) return [];
  return c.board().flat().filter(p => p && p.color !== me.color && p.type !== 'p' && c.attackers(p.square, me.color).includes(s) && (p.type === 'k' || VAL[p.type] > VAL[me.type] || !c.attackers(p.square, p.color).length));
}
const mat = c => c.board().flat().reduce((s, p) => s + (p ? (p.color === 'w' ? 1 : -1) * VAL[p.type] : 0), 0);
function gain(fen, pv, n = 7) { // lời lỗ quân (theo bên đi trước) sau một dãy nước
  const c = new Chess(fen), s = c.turn() === 'w' ? 1 : -1, a = mat(c); let first = null;
  for (const u of pv.slice(0, n)) { try { const m = c.move(uci(u)); if (m.captured && !first && m.color === fen.split(' ')[1]) first = m; } catch { break; } }
  return { d: (mat(c) - a) * s, first };
}
export const lineSan = (fen, pv, vi, n = 5) => { const c = new Chess(fen), o = []; for (const u of pv.slice(0, n)) { try { o.push(san(c.move(uci(u)).san, vi)); } catch { break; } } return o.join(' '); };
export const drop = (a, b) => Math.max(0, winPct(cpOf(a)) - (100 - winPct(cpOf(b))));
// a: đánh giá trước khi đi (bên mình), b: đánh giá sau khi đi (bên đối phương)
export function why(fen, played, a, b, vi) {
  const c = new Chess(fen), m = c.move(uci(played)), after = c.fen(), out = [];
  if (b.mate > 0) out.push(b.mate === 1 ? 'Nước này để đối phương chiếu hết ngay.' : `Nước này để đối phương chiếu hết trong ${b.mate} nước.`);
  else if (a.mate > 0 && !(b.mate <= 0)) out.push(a.mate === 1 ? 'Bạn bỏ lỡ chiếu hết trong một nước.' : `Bạn bỏ lỡ chiếu hết trong ${a.mate} nước.`);
  if (!out.length) {
    const g = gain(after, b.pv), r = new Chess(after); let rm; try { rm = r.move(uci(b.pv[0])); } catch { /* hết nước */ }
    if (rm && g.d >= 1 && g.first) {
      const t = targets(r, rm.to);
      if (!rm.captured && t.length > 1) out.push(`Đối phương có ${san(rm.san, vi)}: ${lname(rm.piece)} đánh cùng lúc ${t.map(p => lname(p.type)).join(' và ')}. Đó là bắt đôi.`);
      else if (rm.captured && rm.to === m.to) out.push(`Ô ${m.to} không an toàn: ${lname(m.promotion || m.piece)} vừa đi tới đó bị ${lname(rm.piece)} ăn.`);
      else if (rm.captured) out.push(`Bạn để mất ${lname(rm.captured)} ở ${rm.to}. Đối phương ăn bằng ${lname(rm.piece)}.`);
      else out.push(`Sau ${san(rm.san, vi)}, bạn sẽ mất ${lname(g.first.captured)} ở ${g.first.to}.`);
    } else {
      const h = gain(fen, a.pv);
      if (h.d >= 1 && h.first) out.push(`Bạn bỏ lỡ cơ hội ăn ${lname(h.first.captured)} ở ${h.first.to}.`);
      else out.push('Không mất quân ngay, nhưng thế của bạn kém đi.');
    }
  }
  if (a.pv[0] !== played) out.push(`Nên đi ${lineSan(fen, a.pv, vi, 1)}. Diễn biến tiếp: ${lineSan(fen, a.pv, vi)}.`);
  return out.join(' ');
}
