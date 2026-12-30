// Nói chuyện với Stockfish trong một luồng riêng. Mỗi lúc chỉ chạy một lệnh, các lệnh khác xếp hàng.
import { pick } from './util.js';
let w, ready, chain = Promise.resolve(), sink = null;
function boot() {
  return ready ??= new Promise((ok, bad) => {
    try { w = new Worker(new URL('../vendor/stockfish-19-lite-single.js', import.meta.url)); } catch (e) { ready = null; return bad(e); }
    const t = setTimeout(() => fail(new Error('Máy cờ không khởi động được')), 45000);
    const fail = e => { clearTimeout(t); ready = null; w.terminate(); bad(e); };
    w.onerror = e => fail(new Error(e.message || 'Không tải được máy cờ'));
    w.onmessage = e => {
      const l = String(e.data);
      if (l === 'uciok') { w.postMessage('setoption name Hash value 32'); w.postMessage('isready'); }
      else if (l === 'readyok' && !sink) { clearTimeout(t); ok(); }
      else sink?.(l);
    };
    w.postMessage('uci');
  });
}
export const warm = () => boot().catch(() => {});
export function analyse(fen, { depth = 12, multipv = 1, ms } = {}) {
  const job = chain.then(async () => {
    await boot();
    return new Promise(r => {
      const out = [];
      sink = l => {
        if (l.startsWith('bestmove')) { sink = null; const a = out.filter(Boolean); a.best = l.split(' ')[1]; return r(a); }
        const m = l.match(/ multipv (\d+) .*?score (cp|mate) (-?\d+) .*?pv (.+)/);
        if (m && !/bound/.test(l)) out[m[1] - 1] = { [m[2]]: +m[3], pv: m[4].trim().split(' ') };
      };
      w.postMessage('setoption name MultiPV value ' + multipv); w.postMessage('position fen ' + fen);
      w.postMessage(ms ? `go movetime ${ms} depth ${depth}` : 'go depth ' + depth);
    });
  });
  chain = job.catch(() => {}); return job;
}
export const cpOf = s => s.mate != null ? (s.mate > 0 ? 10000 - s.mate : -10000 - s.mate) : s.cp;
export const winPct = cp => 100 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, cp))));
// Mười cấp độ. rnd: xác suất đi bừa; T: độ "run tay" (càng lớn càng hay chọn nước kém)
export const LEVELS = [
  { n: 'Tốt con', d: 'Đi gần như bừa, hay bỏ quân', depth: 1, rnd: .55, T: 260 },
  { n: 'Tốt thông', d: 'Biết ăn quân, hay quên bảo vệ', depth: 1, rnd: .32, T: 190 },
  { n: 'Mã non', d: 'Thỉnh thoảng mất quân', depth: 2, rnd: .2, T: 140 },
  { n: 'Mã chiến', d: 'Biết đòn một nước', depth: 3, rnd: .11, T: 100 },
  { n: 'Tượng', d: 'Người chơi phong trào', depth: 4, rnd: .06, T: 70 },
  { n: 'Tượng đôi', d: 'Chơi chắc, ít bỏ quân', depth: 5, rnd: .03, T: 48 },
  { n: 'Xe', d: 'Thấy đòn hai, ba nước', depth: 7, rnd: .01, T: 32 },
  { n: 'Xe đôi', d: 'Kỳ thủ câu lạc bộ', depth: 9, rnd: 0, T: 20 },
  { n: 'Hậu', d: 'Rất mạnh', depth: 12, rnd: 0, T: 8 },
  { n: 'Vua cờ', d: 'Máy đánh hết sức', depth: 16, rnd: 0, T: 0 },
];
export async function botMove(chess, lv) {
  const L = LEVELS[lv - 1], ms = chess.moves({ verbose: true });
  if (Math.random() < L.rnd) return pick(ms).lan;
  const a = await analyse(chess.fen(), { depth: L.depth, multipv: L.T ? Math.min(12, ms.length) : 1, ms: 2500 });
  if (!L.T || a.length < 2) return a.best;
  const top = cpOf(a[0]), ws = a.map(x => Math.exp(-(top - Math.max(-2500, Math.min(2500, cpOf(x)))) / L.T));
  let r = Math.random() * ws.reduce((x, y) => x + y, 0); const i = ws.findIndex(x => (r -= x) <= 0);
  return a[Math.max(0, i)].pv[0];
}
