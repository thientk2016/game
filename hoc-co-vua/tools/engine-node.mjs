// Chạy Stockfish trong Node cho các công cụ kiểm tra và sinh bài tập.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { copyFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const v = join(dirname(fileURLToPath(import.meta.url)), '../vendor');
export class Engine {
  constructor() {
    // tệp engine là CommonJS nên chép ra thư mục tạm không có "type": "module"
    const d = mkdtempSync(join(tmpdir(), 'sf-'));
    writeFileSync(join(d, 'package.json'), '{}');
    for (const x of ['js', 'wasm']) copyFileSync(join(v, 'stockfish-19-lite-single.' + x), join(d, 'stockfish-19-lite-single.' + x));
    this.p = spawn(process.execPath, [join(d, 'stockfish-19-lite-single.js')], { stdio: 'pipe' });
    this.buf = ''; this.lines = []; this.wait = null;
    this.p.stdout.on('data', c => { this.buf += c; const a = this.buf.split('\n'); this.buf = a.pop(); for (const l of a) this.on(l.trim()); });
  }
  on(l) { this.lines.push(l); if (this.wait && l.startsWith(this.wait.t)) { const w = this.wait; this.wait = null; const x = this.lines; this.lines = []; w.r(x); } }
  send(s) { this.p.stdin.write(s + '\n'); }
  until(t, ...cmds) { return new Promise(r => { this.lines = []; this.wait = { t, r }; cmds.forEach(c => this.send(c)); }); }
  async init() { await this.until('uciok', 'uci'); await this.until('readyok', 'setoption name Hash value 32', 'isready'); return this; }
  // trả về mảng [{cp, mate, pv}] nhìn từ phía bên đang đi
  async go(fen, { depth = 12, multipv = 1, skill = 20 } = {}) {
    const ls = await this.until('bestmove', `setoption name MultiPV value ${multipv}`, `setoption name Skill Level value ${skill}`, `position fen ${fen}`, `go depth ${depth}`);
    const out = [];
    for (const l of ls) {
      const m = l.match(/ multipv (\d+) .*?score (cp|mate) (-?\d+)(?! (?:upper|lower)bound).*? pv (.+)/);
      if (m && !/bound/.test(l)) out[m[1] - 1] = { [m[2]]: +m[3], pv: m[4].split(' ') };
    }
    const res = out.filter(Boolean); res.best = ls.at(-1).split(' ')[1]; return res;
  }
  quit() { this.send('quit'); this.p.kill(); }
}
export const val = s => s.mate != null ? (s.mate > 0 ? 10000 - s.mate : -10000 - s.mate) : s.cp;
export const win = s => 100 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, val(s)))));
