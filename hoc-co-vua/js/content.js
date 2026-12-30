import A from '../data/lessons-1.js'; import B from '../data/lessons-2.js'; import C from '../data/lessons-3.js';
const by = Object.fromEntries([...A, ...B, ...C].map(m => [m.id, m]));
// thứ tự học
export const MODS = ['luat', 'chieu-het', 'an-toan', 'chien-thuat', 'mau-chieu', 'khai-cuoc', 'tan-cuoc', 'chien-luoc', 'thi-dau'].map(k => by[k]);
export const ALL = MODS.flatMap(m => m.L.map(l => ({ m, l, key: m.id + '/' + l.id, hash: 'bai-' + m.id + '-' + l.id })));
export const nextLesson = p => {
  const weak = p.test?.weak?.find(k => !p.lessons[k]); // chỗ hổng trong bài kiểm tra được học trước
  return ALL.find(x => x.key === weak) || ALL.find(x => !p.lessons[x.key]);
};
let pz;
export const puzzles = () => pz ??= fetch(new URL('../data/puzzles.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('Không tải được kho bài'); return r.json(); }).then(a => a.map(([id, fen, moves, rating, th]) => ({ id, fen, moves: moves.split(' '), rating, th: th.split(' ') }))).catch(e => { pz = null; throw e; });
export const THEMES = { mate1: 'Chiếu hết 1 nước', mate2: 'Chiếu hết 2 nước', mate3: 'Chiếu hết 3 nước trở lên', hanging: 'Ăn quân treo', fork: 'Bắt đôi', pin: 'Ghim', skewer: 'Xiên', discovered: 'Tấn công mở', double: 'Chiếu đôi', backrank: 'Hàng cuối', promotion: 'Phong cấp', sacrifice: 'Thí quân', endgame: 'Tàn cuộc', win: 'Tính biến' };
