import { $, $$, esc, dialog, ask, toast, today, addDays } from './util.js';
import { db, me, save, saveOk, addPerson, log, streak, srsDue, exportData, importData } from './store.js';
import { Board, svg } from './board.js';
import { MODS, ALL, nextLesson, THEMES } from './content.js';
import { runSteps } from './steps.js';
import * as P from './practice.js';
import * as G from './play.js';
import TEST from '../data/test.js';
const V = $('#view'); let off = null;
const IC = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', hoc: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13"/>',
  luyen: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>', choi: '<path d="M4 4h16v16H4zM4 12h16M12 4v16"/><path d="M4 4h8v8H4zM12 12h8v8h-8z" fill="currentColor"/>', 'tien-do': '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>',
};
const pc = (x, c = '') => `<span class="pc ${c}">${svg(x)}</span>`;
const theme = () => { const t = db().set.theme; if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = t; };
function nav(cur) {
  const p = me(), N = $('#nav'); N.hidden = !p; document.body.style.display = p ? '' : 'block'; if (!p) return;
  document.body.classList.toggle('kid', !!p.kid);
  N.innerHTML = [['home', 'Hôm nay'], ['hoc', 'Bài học'], ['luyen', 'Luyện tập'], ['choi', 'Chơi'], ['tien-do', 'Tiến độ']].map(([h, n]) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24">${IC[h]}</svg><span>${n}</span></a>`).join('') + `<a class="who" href="#ca-nhan" ${cur === 'ca-nhan' ? 'aria-current="page"' : ''}>${svg('w' + p.piece)}<span>${esc(p.name)}</span></a>`;
}
const stars = n => `<span class="stars" aria-label="${n} trên 3 sao">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
const hello = () => { const h = new Date().getHours(); return h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; };

function home() {
  const p = me(), nx = nextLesson(p), d = p.days[today()] || {}, due = srsDue(p).length, st = streak(), goal = p.kid ? 5 : 10;
  const first = !p.test && !Object.keys(p.lessons).length, s = nx?.l.S.find(x => x.f) || { f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' };
  const plan = [
    [d.lesson, nx?.m.ic || 'k', nx ? 'Học bài: ' + nx.l.n : 'Bạn đã học hết giáo trình', nx ? `${nx.m.n}, khoảng 5 đến 10 phút` : 'Ôn lại bài chưa đủ ba sao', nx ? nx.hash : 'hoc'],
    [(d.puz || 0) >= goal, 'n', `Giải ${goal} bài chiến thuật`, `Hôm nay: ${d.puz || 0}/${goal}`, 'bai-tap'],
    [!due, 'b', due ? `Ôn lại ${due} bài từng sai` : 'Không có bài nào cần ôn', 'Gặp lại đúng lúc sắp quên', 'on-lai'],
    [d.game, 'r', p.cur ? 'Chơi tiếp ván đang dở' : 'Chơi một ván chậm', 'Rồi bấm Xem lại để tìm một bài học', p.cur ? 'van' : 'choi'] ];
  V.innerHTML = `<div class="hero"><div><h1>${hello()}, ${esc(p.name)}</h1>${first ? '<p>Bạn đã biết chơi, vậy hãy bắt đầu bằng bài kiểm tra ngắn để tìm chỗ còn hổng. Khoảng 10 phút.</p><div class="row"><a class="btn sun" href="#kiem-tra">Làm bài kiểm tra</a><a class="btn" style="background:none;border-color:#ffffff80" href="#' + nx.hash + '">Học từ đầu</a></div>' : nx ? `<p>Bài tiếp theo: <b>${nx.l.n}</b> (${nx.m.n}).${st > 1 ? ` Bạn đã học ${st} ngày liền.` : ''}</p><a class="btn sun" href="#${nx.hash}">Vào học</a>` : '<p>Bạn đã đi hết giáo trình. Giờ là lúc chơi nhiều và ôn lại.</p><a class="btn sun" href="#choi">Chơi một ván</a>'}</div><div class="pic"><div id="hb"></div></div></div>
  <h2>Buổi học hôm nay</h2><ul class="plan">${plan.map(([ok, i, t, u, h]) => `<li><a href="#${h}">${pc((ok ? 'w' : 'b') + i, ok ? 'done' : '')}<span><h3>${t}</h3><small>${u}</small></span><span class="tag ${ok ? 'ok' : ''}">${ok ? 'Xong' : 'Làm'}</span></a></li>`).join('')}</ul>${first || p.test ? '' : '<p><a href="#kiem-tra">Làm bài kiểm tra lỗ hổng</a> để biết nên học chỗ nào trước.</p>'}`;
  new Board($('#hb'), { fen: s.f }).show({ marks: s.k, arrows: s.a });
}
function lessons() {
  const p = me(), done = ALL.filter(x => p.lessons[x.key]).length;
  V.innerHTML = `<h1>Bài học</h1><p>${done}/${ALL.length} bài đã học. Nên đi theo thứ tự, nhưng bạn mở bài nào cũng được.</p><p><a class="btn" href="#kiem-tra">Bài kiểm tra lỗ hổng${p.test ? `: ${p.test.ok}/${p.test.n}` : ''}</a></p><div class="mods">${MODS.map((m, i) => `<section class="mod">${pc((i % 2 ? 'w' : 'b') + m.ic)}<div><h2>${m.n}</h2><p>${m.d}</p><ul class="les">${m.L.map(l => { const k = m.id + '/' + l.id, r = p.lessons[k]; return `<li><a href="#bai-${m.id}-${l.id}"><span>${l.n}</span>${r ? stars(r) : p.test?.weak?.includes(k) ? '<span class="tag no">Nên học</span>' : ''}</a></li>`; }).join('')}</ul></div></section>`).join('')}</div>`;
}
function lesson(h) {
  const x = ALL.find(a => a.hash === h); if (!x) return lessons();
  return runSteps(V, x.l.S, { title: x.l.n, back: 'hoc', done: (r, wrong) => {
    const p = me(), s = wrong === 0 ? 3 : wrong <= 2 ? 2 : 1; p.lessons[x.key] = Math.max(p.lessons[x.key] || 0, s); log('lesson'); const nx = ALL[ALL.indexOf(x) + 1];
    V.innerHTML = `<div style="max-width:560px"><h1>Xong bài ${esc(x.l.n)}</h1><p style="font-size:40px;margin:0">${stars(s)}</p><p>${s === 3 ? 'Không sai câu nào.' : 'Sai ' + wrong + ' bước. Học lại lúc nào cũng được để lấy đủ ba sao.'}</p><div class="row">${nx ? `<a class="btn main" href="#${nx.hash}">Bài tiếp: ${esc(nx.l.n)}</a>` : ''}<a class="btn" href="#home">Về trang chính</a></div></div>`;
  } });
}
function test() {
  return runSteps(V, TEST, { title: 'Bài kiểm tra lỗ hổng', back: 'home', test: true, done: r => {
    const p = me(), weak = [...new Set(TEST.filter((_, i) => !r[i]).map(t => t.r))], ok = r.filter(Boolean).length; p.test = { ok, n: TEST.length, weak, d: today() }; log('test');
    const nm = k => ALL.find(x => x.key === k);
    V.innerHTML = `<h1>Bạn đúng ${ok}/${TEST.length} câu</h1><p>${weak.length ? 'Những bài dưới đây sẽ được xếp lên trước trong lịch học của bạn.' : 'Nền tảng rất chắc. Bạn có thể vào thẳng phần Chiến thuật.'}</p><ul class="list">${weak.map(k => `<li><a href="#${nm(k).hash}"><b>${nm(k).l.n}</b><span class="tag no">${nm(k).m.n}</span></a></li>`).join('')}</ul><a class="btn main" href="#home">Vào lịch học</a>`;
  } });
}
function rooms() {
  const p = me(), due = srsDue(p).length, R = [
    ['bai-tap', 'wn', 'Chiến thuật', `Tìm đòn, tự chỉnh độ khó. Điểm: ${Math.round(p.rating)}`], ['on-lai', 'bb', 'Ôn lại bài sai', due ? `${due} bài đang chờ` : 'Chưa có bài nào tới hạn'], ['quan-treo', 'wr', 'Tìm quân treo', 'Tập nhìn thấy quân không ai giữ'],
    ['khai-cuoc', 'bp', 'Khai cuộc', 'Học và tự đi từng biến'], ['tan-cuoc', 'wk', 'Tàn cuộc với máy', 'Thắng thế thắng, giữ thế hòa'], ['van-mau', 'bq', 'Ván cờ mẫu', 'Đoán nước của kỳ thủ'], ['toa-do', 'wp', 'Tọa độ', `Tìm ô thật nhanh. Kỷ lục: ${p.drill.coords || 0}`], ['di-ma', 'bn', 'Đường đi của mã', `Tới đích bằng ít nước nhất. Kỷ lục: ${p.drill.knight || 0}/8`] ];
  V.innerHTML = `<h1>Luyện tập</h1><div class="rooms">${R.map(([h, i, n, d]) => `<a href="#${h}">${pc(i)}<span><h3>${n}</h3><small>${d}</small></span></a>`).join('')}</div><h2>Luyện riêng từng loại đòn</h2><div class="row">${Object.entries(THEMES).map(([k, n]) => `<a class="btn" href="#don-${k}">${n}</a>`).join('')}</div>`;
}
const ENDS = ALL.flatMap(x => x.l.S.filter(s => s.t === 'p').map((s, i) => ({ ...s, x, i })));
function endings() {
  const p = me(); V.innerHTML = `<a class="back" href="#luyen">‹ Quay lại</a><h1>Tàn cuộc với máy</h1><p>Máy chống đỡ bằng nước tốt nhất. Làm được mỗi thế này vài lần là bạn đã hơn phần lớn người chơi phong trào.</p><ul class="list">${ENDS.map((e, k) => `<li><a href="#tc-${k}"><span><b>${e.x.l.n}</b><br><small>${esc(e.q)}</small></span><span class="tag ${p.drill['end' + k] ? 'ok' : ''}">${p.drill['end' + k] ? `Đạt ${p.drill['end' + k]} lần` : 'Chưa đạt'}</span></a></li>`).join('')}</ul>`;
}
const ending = k => { const e = ENDS[k]; if (!e) return endings(); return runSteps(V, [e], { title: e.x.l.n, back: 'tan-cuoc', done: r => { if (r[0]) { const p = me(); p.drill['end' + k] = (p.drill['end' + k] || 0) + 1; log('drill'); } location.hash = 'tan-cuoc'; } }); };
function progress() {
  const p = me(), n = ALL.filter(x => p.lessons[x.key]).length, day = [...Array(56)].map((_, i) => addDays(today(), i - 55)), amt = d => Object.values(p.days[d] || {}).reduce((a, b) => a + b, 0), th = Object.entries(p.themes).filter(([k, v]) => THEMES[k] && v[1] > 2).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
  V.innerHTML = `<h1>Tiến độ của ${esc(p.name)}</h1><div class="nums"><div><b>${streak()}</b>ngày liền</div><div><b>${n}/${ALL.length}</b>bài học</div><div><b>${Math.round(p.rating)}</b>điểm chiến thuật</div><div><b>${p.solved}</b>bài giải đúng</div></div>
  <h2>Tám tuần gần đây</h2><div class="heat" role="img" aria-label="${day.filter(d => p.days[d]).length} ngày có học trong 8 tuần">${day.map(d => { const a = amt(d); return `<i class="${a > 14 ? 'h3' : a > 5 ? 'h2' : a ? 'h1' : ''}" title="${d.split('-').reverse().join('/')}: ${a} hoạt động"></i>`; }).join('')}</div>
  <h2>Đòn nào còn yếu</h2>${th.length ? th.map(([k, v]) => `<div class="th"><a href="#don-${k}">${THEMES[k]}</a><span class="bar"><i style="width:${v[0] / v[1] * 100}%"></i></span><small>đúng ${v[0]}/${v[1]}</small></div>`).join('') : '<p class="soft">Giải thêm bài chiến thuật để thấy đòn nào bạn hay bỏ sót.</p>'}
  <h2 style="margin-top:28px">Ván đã chơi</h2>${p.games.length ? `<ul class="list">${p.games.map((g, i) => `<li><a href="#xem-lai-${i}"><span><b>${esc(g.foe)}</b><br><small>${g.d.split('-').reverse().join('/')}, cầm ${g.me === 'w' ? 'Trắng' : 'Đen'}, ${Math.ceil(g.m.length / 2)} nước, ${g.how}${g.acc ? `, chính xác ${g.acc}%` : ''}</small></span><span class="tag ${g.r > 0 ? 'ok' : g.r < 0 ? 'no' : ''}">${g.r > 0 ? 'Thắng' : g.r < 0 ? 'Thua' : 'Hòa'}</span></a></li>`).join('')}</ul>` : '<p class="soft">Chưa có ván nào. Chơi xong, ván sẽ được lưu ở đây để xem lại.</p>'}`;
}
const form = p => `<fieldset><legend>Tên</legend><input type="text" id="nm" maxlength="24" autocomplete="off" value="${esc(p?.name || '')}" placeholder="Ví dụ: Ba, Minh"></fieldset><fieldset><legend>Người học</legend><div class="pickers"><label><input type="radio" name="kid" value="0" ${p?.kid ? '' : 'checked'}>Người lớn</label><label><input type="radio" name="kid" value="1" ${p?.kid ? 'checked' : ''}>Trẻ em (chữ to hơn, bắt đầu dễ hơn)</label></div></fieldset><fieldset><legend>Quân đại diện</legend><div class="pickers">${['n', 'k', 'q', 'r', 'b', 'p'].map((t, i) => `<label><input type="radio" name="pc" value="${t}" ${(p ? p.piece === t : !i) ? 'checked' : ''}><span class="pc">${svg('w' + t)}</span></label>`).join('')}</div></fieldset>`;
const read = f => ({ name: $('#nm', f).value.trim(), kid: f.kid.value === '1', piece: f.pc.value });
function welcome() {
  V.innerHTML = `<div class="hero"><div><h1>Học cờ vua bài bản, cho cả nhà</h1><p>Từ rà lại luật tới bước vào thi đấu. Có giáo trình, bài tập, máy để đấu và phần xem lại ván. Mỗi người một hồ sơ riêng.</p></div><div class="pic"><div id="hb"></div></div></div><form id="f" style="max-width:620px"><h2>Tạo hồ sơ đầu tiên</h2>${form()}<button class="btn main">Bắt đầu</button></form>`;
  new Board($('#hb'), { fen: '2kr4/3p4/8/8/5B2/8/4B3/6K1 w - - 0 1' }).show({ arrows: [['e2', 'a6', 'g']] });
  $('#f').onsubmit = e => { e.preventDefault(); const x = read(e.target); if (!x.name) { toast('Nhập tên trước nhé.'); $('#nm').focus(); return; } addPerson(x.name, x.piece, x.kid); location.hash === '#home' ? go() : location.hash = 'home'; };
}
function person() {
  const D = db(), p = me(), S = D.set, sel = (id, o, v) => `<select id="${id}">${o.map(([a, b]) => `<option value="${a}" ${a === String(v) ? 'selected' : ''}>${b}</option>`).join('')}</select>`;
  V.innerHTML = `<h1>Hồ sơ và cài đặt</h1><section><h2>Ai đang học?</h2><div class="rooms">${Object.values(D.people).map(x => `<a href="#ca-nhan" data-p="${esc(x.id)}">${pc('w' + x.piece)}<span><h3>${esc(x.name)}</h3><small>${x.id === p.id ? 'Đang dùng' : 'Chạm để đổi sang'}</small></span></a>`).join('')}</div><div class="row"><button class="btn" id="add">Thêm người học</button><button class="btn" id="ed">Sửa hồ sơ của ${esc(p.name)}</button><button class="btn" id="rm">Xóa hồ sơ này</button></div></section>
  <section style="max-width:520px"><h2>Cài đặt chung</h2><fieldset><legend>Ký hiệu quân cờ</legend>${sel('vi', [['true', 'Tiếng Việt: V H X T M'], ['false', 'Quốc tế: K Q R B N']], S.vi)}</fieldset><fieldset><legend>Giao diện</legend>${sel('th', [['auto', 'Theo máy'], ['light', 'Sáng'], ['dark', 'Tối']], S.theme)}</fieldset><label class="chk"><input type="checkbox" id="cd" ${S.coords ? 'checked' : ''}>Hiện tọa độ trên bàn cờ</label><label class="chk"><input type="checkbox" id="sn" ${S.sound ? 'checked' : ''}>Âm thanh</label></section>
  <section style="max-width:620px"><h2>Chuyển tiến độ sang máy khác</h2><p>Tiến độ chỉ nằm trong trình duyệt này. Chép mã sao lưu, gửi sang máy kia, rồi dán vào ô dưới.</p><div class="row"><button class="btn" id="ex">Chép mã sao lưu</button><button class="btn" id="im">Khôi phục từ mã đã dán</button></div><p></p><textarea id="bk" rows="3" aria-label="Mã sao lưu" placeholder="Dán mã sao lưu vào đây"></textarea></section>
  <small>Máy cờ: Stockfish 19 (GPL 3). Luật cờ: chess.js. Hình quân: Cburnett (CC BY-SA 3.0). Phông chữ: Lexend (OFL). Phần lớn bài chiến thuật: Lichess (CC0).</small>`;
  $$('[data-p]').forEach(a => a.onclick = e => { e.preventDefault(); D.cur = a.dataset.p; save(); go(); });
  const edit = x => { const d = dialog(`<form><h2>${x ? 'Sửa hồ sơ' : 'Thêm người học'}</h2>${form(x)}<div class="row end"><button type="button" class="btn" id="cx">Thôi</button><button class="btn main">Lưu</button></div></form>`), f = $('form', d); $('#cx', d).onclick = () => d.close(); f.onsubmit = e => { e.preventDefault(); const v = read(f); if (!v.name) return $('#nm', f).focus(); if (x) Object.assign(x, v); else addPerson(v.name, v.piece, v.kid); save(); d.close(); go(); }; };
  $('#add').onclick = () => edit(); $('#ed').onclick = () => edit(p);
  $('#rm').onclick = async () => { if (await ask(`Xóa hồ sơ ${p.name}?`, 'Toàn bộ tiến độ và ván đã chơi của người này sẽ mất, không lấy lại được.', 'Xóa hẳn', 'Giữ lại')) { delete D.people[p.id]; D.cur = Object.keys(D.people)[0] || null; save(); go(); } };
  $('#vi').onchange = e => { S.vi = e.target.value === 'true'; save(); }; $('#th').onchange = e => { S.theme = e.target.value; save(); theme(); }; $('#cd').onchange = e => { S.coords = e.target.checked; save(); }; $('#sn').onchange = e => { S.sound = e.target.checked; save(); };
  $('#ex').onclick = async () => { const t = exportData(); $('#bk').value = t; try { await navigator.clipboard.writeText(t); toast('Đã chép mã sao lưu.'); } catch { $('#bk').select(); toast('Hãy tự chép đoạn mã trong ô.'); } };
  $('#im').onclick = async () => { const t = $('#bk').value.trim(); if (!t) return toast('Dán mã vào ô trước.'); if (!await ask('Khôi phục từ mã này?', 'Mọi hồ sơ đang có trên máy này sẽ bị thay thế.', 'Khôi phục', 'Thôi')) return; try { importData(t); theme(); toast('Đã khôi phục.'); go(); } catch { toast('Mã sao lưu không đúng.'); } };
}
const R = { home, hoc: lessons, 'kiem-tra': test, luyen: rooms, 'bai-tap': () => P.tactics(V), 'on-lai': () => P.tactics(V, { review: true }), 'quan-treo': () => P.loose(V), 'toa-do': () => P.coords(V), 'di-ma': () => P.knight(V), 'khai-cuoc': () => P.openings(V), 'van-mau': () => P.games(V), 'tan-cuoc': endings, choi: () => G.setup(V), van: () => G.match(V), 'tien-do': progress, 'ca-nhan': person };
const PRE = [['bai-', lesson, 'hoc', 1], ['don-', k => P.tactics(V, { theme: THEMES[k] ? k : '' }), 'luyen'], ['kc-', k => P.opening(V, k), 'luyen'], ['vm-', k => P.game(V, k), 'luyen'], ['tc-', k => ending(+k), 'luyen'], ['xem-lai-', k => G.review(V, +k), 'tien-do']];
const TAB = { home: 'home', 'on-lai': 'home', 'kiem-tra': 'home', hoc: 'hoc', choi: 'choi', van: 'choi', 'tien-do': 'tien-do', 'ca-nhan': 'ca-nhan' };
function go() {
  off?.(); off = null; const h = decodeURIComponent(location.hash.slice(1)) || 'home'; if (!me()) { nav(); return welcome(); }
  const q = R[h] ? null : PRE.find(x => h.startsWith(x[0])); nav(q ? q[2] : TAB[h] || (R[h] ? 'luyen' : 'home')); V.innerHTML = ''; scrollTo(0, 0);
  const r = R[h] ? R[h]() : q ? q[1](q[3] ? h : h.slice(q[0].length)) : home(); off = typeof r === 'function' ? r : null;
}
addEventListener('hashchange', go);
(async () => {
  theme(); try { const t = await (await fetch('vendor/pieces.svg')).text(); $('#sprite').innerHTML = t.slice(t.indexOf('<svg')); $('#sprite').hidden = false; Object.assign($('#sprite').style, { position: 'absolute', width: 0, height: 0, overflow: 'hidden' }); } catch { V.innerHTML = '<p>Không tải được hình quân cờ. Hãy tải lại trang.</p>'; return; }
  go(); save(); if (!saveOk) toast('Trình duyệt này không cho lưu tiến độ. Hãy tắt chế độ ẩn danh.');
  if ('serviceWorker' in navigator && location.protocol === 'https:' && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
