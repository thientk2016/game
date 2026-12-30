// Chọn bài hay từ kho Lichess (CC0, database.lichess.org), chia đều theo độ khó và loại đòn.
// node tools/pick-lichess.mjs lichess_db_puzzle.csv chon.csv
import { createReadStream, writeFileSync } from 'node:fs'; import { createInterface } from 'node:readline';
const TH = ['mateIn1', 'mateIn2', 'mateIn3', 'hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'doubleCheck', 'backRankMate', 'promotion', 'sacrifice', 'endgame', 'other'], Q = 38, n = {}, out = [];
for await (const l of createInterface({ input: createReadStream(process.argv[2]) })) {
  const a = l.split(','), r = +a[3]; if (!(r >= 400 && r < 2200) || +a[4] > 90 || +a[5] < 92 || +a[6] < 800) continue;
  const t = a[7].split(' '), b = Math.floor(r / 200), k = TH.filter(x => x === 'other' ? !TH.some(y => t.includes(y)) : t.includes(x)).map(x => x + b).sort((x, y) => (n[x] || 0) - (n[y] || 0))[0];
  if ((n[k] || 0) >= Q) continue; n[k] = (n[k] || 0) + 1; out.push(l);
}
writeFileSync(process.argv[3], out.join('\n') + '\n'); console.log(out.length);
