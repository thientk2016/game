// Giáo trình, phần 1. Các loại bước:
// x: giải thích · m: đi đúng dãy nước (l: nước của học viên và nước đáp xen kẽ; "a|b" là các đáp án đều được nhận)
// q: chọn đáp án · s: chạm đủ các ô (c: danh sách ô hoặc "moves:e2") · p: đánh tiếp với máy tới đích
// f: thế cờ FEN · a: mũi tên [từ, đến, màu] · k: ô đánh dấu {ô: màu} · h: gợi ý · y: vì sao
export default [
{ id: 'luat', n: 'Luật cờ không sót', d: 'Rà lại toàn bộ luật, nhất là những chỗ người tự học hay bỏ quên.', ic: 'p', L: [
 { id: 'ban-co', n: 'Bàn cờ và tên ô', S: [
  { t: 'x', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', k: { h1: 'g', d1: 'b', d8: 'b' }, s: 'Đặt bàn cờ sao cho **ô góc phải gần bạn là ô sáng**. Hậu đứng ô cùng màu với mình: hậu trắng ô sáng, hậu đen ô sẫm. Hai hậu nhìn thẳng nhau trên cột d.' },
  { t: 'x', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', k: { e4: 'g' }, s: 'Mỗi ô có tên: chữ cột (a đến h) đi trước, số hàng (1 đến 8) đi sau. Ô đang sáng là **e4**. Biết tên ô thì mới đọc được sách cờ và ghi được biên bản khi thi đấu.' },
  { t: 's', f: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', q: 'Chạm vào bốn ô trung tâm: d4, e4, d5, e5.', c: ['d4', 'e4', 'd5', 'e5'], y: 'Bốn ô này là vùng quan trọng nhất. Quân đứng ở giữa đi được nhiều hướng nhất.' },
  { t: 's', f: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', q: 'Tìm ba ô: f7, c3, g2.', c: ['f7', 'c3', 'g2'], y: 'f7 là ô yếu nhất của Đen lúc đầu ván, vì chỉ có vua bảo vệ. Bạn sẽ gặp lại nó nhiều lần.' },
  { t: 'q', q: 'Vừa ngồi vào bàn, bạn thấy ô góc phải gần mình là ô sẫm. Làm gì?', o: ['Cứ chơi, không ảnh hưởng', 'Bàn cờ đang đặt sai, xoay lại 90 độ', 'Đổi chỗ vua và hậu'], c: 1, y: 'Khi thi đấu, nếu phát hiện bàn đặt sai chiều giữa ván, thế cờ được chuyển sang bàn đặt đúng rồi chơi tiếp.' } ] },
 { id: 'di-quan', n: 'Cách đi từng quân', S: [
  { t: 's', f: '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1', q: 'Mã ở d4 đi được những ô nào? Chạm hết các ô.', c: 'moves:d4', y: 'Mã ở giữa bàn đi được 8 ô, ở góc chỉ còn 2 ô. Vì thế có câu "mã đứng ở rìa là mã buồn".' },
  { t: 's', f: '4k3/8/3p4/8/1P1Q2n1/8/8/4K3 w - - 0 1', q: 'Hậu d4 đi được tới những ô nào? Nhớ: không nhảy qua quân, nhưng ăn được quân đối phương.', c: 'moves:d4', y: 'Hậu bằng xe cộng tượng. Quân mình chặn trước ô đó, quân địch chặn ngay tại ô đó.' },
  { t: 's', f: '4k3/8/8/8/8/3p1n2/4P3/K7 w - - 0 1', q: 'Tốt e2 chưa đi lần nào. Nó có thể tới những ô nào?', c: 'moves:e2', y: 'Tốt đi thẳng, ăn chéo. Lần đi đầu tiên được chọn một hoặc hai ô.' },
  { t: 's', f: '4k3/8/8/8/4n3/3p4/4P3/K7 w - - 0 1', q: 'Giờ có mã đen chặn ở e4. Tốt e2 đi được đâu?', c: 'moves:e2', y: 'Tốt không ăn thẳng, cũng không nhảy qua quân.' },
  { t: 's', f: '4k3/8/8/8/3r4/8/8/4K3 w - - 0 1', q: 'Vua trắng ở e1 đi được những ô nào?', c: 'moves:e1', y: 'Vua không bao giờ được bước vào ô đang bị đối phương nhắm tới. Hai vua cũng không được đứng cạnh nhau.' } ] },
 { id: 'nhap-thanh', n: 'Nhập thành cho đúng', S: [
  { t: 'x', f: 'r3k2r/pppqbppp/2npbn2/4p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 8', a: [['e1', 'g1', 'g'], ['h1', 'f1', 'b']], s: 'Nhập thành là nước duy nhất đi hai quân. **Vua đi hai ô** về phía xe, xe nhảy sang ô sát bên kia vua. Khi thi đấu phải **chạm vua trước**, và chỉ dùng một tay.' },
  { t: 'm', f: 'r3k2r/pppqbppp/2npbn2/4p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 8', q: 'Nhập thành gần (bên phía vua). Đi vua từ e1 sang g1.', l: ['e1g1'], y: 'Ký hiệu là O-O. Nhập thành xa sang c1 là O-O-O.' },
  { t: 'x', f: '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1', s: '**Năm điều kiện:** vua chưa từng đi; xe đó chưa từng đi; giữa hai quân không có quân nào; vua **không đang bị chiếu**; vua **không đi qua và không đứng vào** ô đang bị nhắm tới.' },
  { t: 'q', f: '4k3/8/8/8/2b5/8/8/R3K2R w KQ - 0 1', q: 'Tượng đen ở c4. Trắng được nhập thành bên nào?', o: ['Cả hai bên', 'Chỉ bên hậu, sang c1', 'Chỉ bên vua, sang g1', 'Không bên nào'], c: 1, y: 'Tượng nhắm ô f1, là ô vua phải đi qua khi nhập thành gần. Bên hậu thì vua đi qua d1 tới c1, cả hai đều an toàn.' },
  { t: 'm', f: '1r2k3/8/8/8/8/8/P7/R3K3 w Q - 0 1', q: 'Xe đen nhắm ô b1. Trắng vẫn được nhập thành xa không? Nếu được, hãy đi.', l: ['e1c1'], y: 'Được. Luật chỉ xét các ô **vua** đi qua (d1 và c1). Xe đi qua ô bị nhắm thì không sao. Rất nhiều người tưởng là không được.' },
  { t: 'm', f: '4k3/8/8/4b3/8/8/8/R3K3 w Q - 0 1', q: 'Xe a1 đang bị tượng tấn công. Hãy nhập thành xa để cứu xe.', l: ['e1c1'], y: 'Xe bị tấn công vẫn nhập thành được. Chỉ vua bị chiếu mới không được.' },
  { t: 'q', f: '4k3/4r3/8/8/8/8/3P1P2/R3K2R w KQ - 0 1', q: 'Vua trắng đang bị xe chiếu. Có được nhập thành để tránh chiếu không?', o: ['Được', 'Không được'], c: 1, y: 'Đang bị chiếu thì không nhập thành. Nhưng nếu đỡ chiếu bằng cách khác mà vua chưa đi, sau này vẫn còn quyền nhập thành.' } ] },
 { id: 'bat-tot', n: 'Bắt tốt qua đường', S: [
  { t: 'x', f: '4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1', a: [['d7', 'd5', 'r']], s: 'Tốt đen ở d7 đi hai ô để **lách qua** tốt trắng e5. Luật cho Trắng bắt nó như thể nó chỉ đi một ô.' },
  { t: 'm', f: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', q: 'Đen vừa đi tốt d7 lên d5. Hãy bắt tốt qua đường.', l: ['e5d6'], h: 'Tốt của bạn đi chéo vào ô d6, là ô mà tốt đen vừa nhảy qua.', y: 'Tốt trắng tới d6, tốt đen ở d5 bị nhấc ra.' },
  { t: 'q', f: '4k3/8/8/3pP3/8/8/8/4K3 w - - 0 2', q: 'Nếu bạn đi nước khác, lượt sau mới muốn bắt thì sao?', o: ['Vẫn bắt được', 'Mất quyền bắt'], c: 1, y: 'Phải bắt **ngay lập tức** ở nước kế tiếp. Chậm một nước là mất quyền.' },
  { t: 's', f: 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3', q: 'Đen vừa đi tốt f7 lên f5. Tốt d5 đã đứng đó từ trước. Tốt e5 của bạn đi được những ô nào?', c: 'moves:e5', y: 'e6 là đi thẳng, f6 là bắt qua đường. Không vào được d6 vì tốt d không phải vừa đi.' },
  { t: 'q', q: 'Bắt tốt qua đường có bắt buộc không?', o: ['Có', 'Không, trừ khi đó là nước hợp lệ duy nhất'], c: 1, y: 'Đó là quyền, không phải nghĩa vụ. Trong cờ vua không có luật bắt buộc ăn quân.' } ] },
 { id: 'phong-cap', n: 'Phong cấp', S: [
  { t: 'x', f: '8/4P1k1/8/8/8/8/8/4K3 w - - 0 1', a: [['e7', 'e8', 'g']], s: 'Tốt tới hàng cuối **bắt buộc** đổi ngay thành hậu, xe, tượng hoặc mã. Không cần quân đó đã bị ăn: có hai, ba hậu cùng lúc vẫn hợp lệ.' },
  { t: 'm', f: '8/2q1P1k1/8/8/8/8/PP6/4K3 w - - 0 1', q: 'Phong hậu thì hai bên cùng có hậu, rất khó thắng. Tìm cách phong cấp hay hơn.', l: ['e7e8n'], h: 'Quân nào có thể vừa chiếu vua g7 vừa nhắm hậu c7?', y: 'Phong mã chiếu vua và bắt luôn hậu. Đây gọi là phong cấp thấp.' },
  { t: 'm', f: '8/5P1k/5K2/8/8/8/8/8 w - - 0 1', q: 'Phong hậu ở f8 là hòa ngay vì Đen hết nước đi. Vậy phong gì để thắng?', l: ['f7f8r', 'h7h6', 'f8h8'], h: 'Cần một quân mạnh nhưng để vua đen còn một ô.', y: 'Phong xe chừa ô h6 cho vua đen, rồi chiếu hết ở h8.' },
  { t: 'q', q: 'Khi thi đấu, bạn muốn phong hậu mà trên bàn không có sẵn hậu. Làm gì?', o: ['Lật ngược quân xe làm hậu', 'Dừng đồng hồ và xin trọng tài một quân hậu', 'Để tốt nguyên đó và nói "hậu"'], c: 1, y: 'Xe lật ngược vẫn bị tính là xe. Hãy dừng đồng hồ và gọi trọng tài.' } ] },
 { id: 'chieu', n: 'Chiếu, chiếu hết và hết nước đi', S: [
  { t: 'x', f: '4k3/8/8/8/7b/8/3P2P1/3QKB2 w - - 0 1', a: [['h4', 'e1', 'r']], s: 'Bị chiếu thì **bắt buộc** phải giải. Có đúng ba cách: **ăn** quân đang chiếu, **chặn** đường chiếu, hoặc **chạy** vua.' },
  { t: 'm', f: '4k3/8/8/8/7b/8/3P2P1/3QKB2 w - - 0 1', q: 'Giải chiếu bằng cách chặn, đồng thời đuổi tượng.', l: ['g2g3'], y: 'Tốt chặn đường và tấn công lại tượng.' },
  { t: 'q', f: '3r2k1/5ppp/8/8/8/8/5PPP/3r2K1 w - - 0 1', q: 'Vua trắng ở g1 bị xe chiếu. Thế này là gì?', o: ['Chiếu, còn đỡ được', 'Chiếu hết, Trắng thua', 'Hòa'], c: 1, y: 'Không ăn được, không chặn được, không chạy được vì tốt nhà bịt lối. Đây là "chiếu hết hàng ngang cuối", rất hay gặp.' },
  { t: 'm', f: '6k1/5ppp/8/8/8/5N2/5PPP/3r2K1 w - - 0 1', q: 'Lần này có thêm mã. Hãy đỡ chiếu.', l: ['f3e1'], y: 'Mã chặn ở e1. Trước khi chịu thua, luôn rà đủ ba cách.' },
  { t: 'q', f: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', q: 'Tới lượt Đen. Vua đen không bị chiếu nhưng không còn ô nào để đi. Kết quả?', o: ['Trắng thắng', 'Hòa', 'Đen được bỏ lượt'], c: 1, y: 'Đây là **hết nước đi** (pat, stalemate): hòa. Đang thắng lớn mà để đối phương hết nước đi là mất nửa điểm.' },
  { t: 'm', f: '7k/8/6K1/8/8/8/8/5Q2 w - - 0 1', q: 'Chiếu hết trong một nước. Cẩn thận đừng làm hòa.', l: ['f1f8'], y: 'Hậu tới f7 thì hòa, tới f8 thì thắng. Nếu nước của bạn không phải nước chiếu, hãy kiểm tra xem đối phương còn nước đi không.' },
  { t: 'x', f: '4k3/8/8/8/1b6/8/2n5/4K3 w - - 0 1', a: [['b4', 'e1', 'r'], ['c2', 'e1', 'r']], s: 'Khi **hai quân cùng chiếu một lúc** (chiếu đôi), ăn hay chặn chỉ xử lý được một. Vì vậy cách duy nhất là chạy vua.' } ] },
 { id: 'hoa', n: 'Các trường hợp hòa', S: [
  { t: 'x', f: '8/8/4k3/8/8/3BK3/8/8 w - - 0 1', s: '**Không đủ quân chiếu hết:** vua đấu vua; vua và một mã; vua và một tượng. Ván hòa ngay.' },
  { t: 'q', q: 'Vua và một tốt đấu vua: có phải hòa ngay không?', o: ['Có', 'Không, tốt có thể phong hậu'], c: 1, y: 'Còn tốt là còn khả năng thắng. Học kỹ ở phần Tàn cuộc.' },
  { t: 'x', f: '6k1/5pp1/7p/8/8/8/q4PPP/4Q1K1 w - - 0 1', s: '**Lặp lại ba lần:** cùng một thế cờ xuất hiện lần thứ ba, cùng bên tới lượt, cùng quyền nhập thành và quyền bắt tốt qua đường. Ba lần **không cần liên tiếp**. Người chơi phải **yêu cầu** hòa, không tự động có. Khi đủ năm lần thì trọng tài cho hòa.' },
  { t: 'x', f: '8/8/4k3/8/8/3RK3/8/7r w - - 0 1', s: '**Luật 50 nước:** mỗi bên đi 50 nước liền mà không ai đi tốt, không ai ăn quân, thì được yêu cầu hòa. Đủ 75 nước thì hòa tự động.' },
  { t: 'q', q: 'Bạn hết giờ, nhưng đối phương chỉ còn mỗi vua. Kết quả?', o: ['Bạn thua', 'Hòa', 'Bạn thắng'], c: 1, y: 'Đối phương không thể chiếu hết bạn bằng bất cứ cách nào, nên ván hòa.' },
  { t: 'q', q: 'Muốn đề nghị hòa khi thi đấu, làm thế nào cho đúng?', o: ['Nói lúc đối phương đang nghĩ', 'Đi nước của mình, nói "tôi đề nghị hòa", rồi bấm đồng hồ', 'Bắt tay luôn'], c: 1, y: 'Đi quân, đề nghị, bấm đồng hồ. Không đề nghị nhiều lần liên tục, vì như thế là làm phiền đối phương.' },
  { t: 'q', q: 'Vua bị chiếu liên tục không dứt ("chiếu vĩnh viễn"). Trong luật có mục riêng cho việc này không?', o: ['Có, hòa ngay', 'Không, nhưng sẽ dẫn đến lặp ba lần hoặc 50 nước'], c: 1, y: 'Khác với cờ tướng, trong cờ vua **được phép** chiếu mãi. Đây là cách cứu hòa rất hay khi đang thua.' } ] },
 { id: 'ky-hieu', n: 'Đọc và ghi nước đi', S: [
  { t: 'x', f: 'rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1', a: [['g1', 'f3', 'g']], s: 'Ghi chữ quân rồi tới ô đến. Quốc tế: **K** vua, **Q** hậu, **R** xe, **B** tượng, **N** mã. Sách Việt: **V, H, X, T, M**. Tốt không ghi chữ. Nước vừa đi là **Nf3** hay **Mf3**. Bạn đổi kiểu chữ trong mục Cài đặt.' },
  { t: 'm', f: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', q: 'Hãy đi nước: 2. Bc4 (Tc4).', l: ['f1c4'], y: 'B là Bishop, tức quân tượng.' },
  { t: 'm', f: 'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', q: 'Hãy đi nước: 2. exd5.', l: ['e4d5'], y: 'Dấu x là ăn quân. Tốt ăn thì ghi cột xuất phát: tốt cột e ăn ở d5.' },
  { t: 'q', f: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq - 0 4', q: 'Cả hai mã trắng đều tới được d2. Muốn đi mã từ b1 thì ghi thế nào?', o: ['Nd2', 'Nbd2', 'N1b2'], c: 1, y: 'Thêm chữ cột xuất phát để khỏi nhầm. Nếu trùng cột thì thêm số hàng.' },
  { t: 'q', q: 'Dấu + và dấu # nghĩa là gì?', o: ['Nước hay và nước dở', 'Chiếu và chiếu hết', 'Phong cấp và nhập thành'], c: 1, y: 'Nước hay ghi "!", nước dở ghi "?". Phong hậu ghi e8=Q. Nhập thành ghi O-O hoặc O-O-O.' } ] } ] },

{ id: 'chieu-het', n: 'Chiếu hết cơ bản', d: 'Hơn quân phải thắng được. Đây là nền móng trước khi học đòn.', ic: 'r', L: [
 { id: 'hai-xe', n: 'Hai xe: chiếc thang', S: [
  { t: 'x', f: '8/8/8/4k3/8/8/R7/1R4K1 w - - 0 1', s: 'Hai xe thay nhau **khóa từng hàng**, dồn vua ra rìa. Một xe giữ hàng, xe kia chiếu ở hàng kế tiếp. Vua trắng không cần giúp.' },
  { t: 'm', f: '7k/R7/1R6/8/8/8/8/6K1 w - - 0 1', q: 'Xe a7 khóa hàng 7. Kết thúc ván cờ.', l: ['b6b8'], y: 'Một xe khóa hàng 7, xe kia chiếu hàng 8.' },
  { t: 'm', f: '8/8/8/8/1k6/7R/6R1/6K1 w - - 0 1', q: 'Vua đen ở hàng 4, xe h3 giữ hàng 3. Chiếu để đẩy vua lên.', l: ['g2g4'], y: 'Vua phải lên hàng 5. Lần tới tới lượt xe h3 lên h5.' },
  { t: 'p', f: '8/8/8/4k3/8/8/R7/1R4K1 w - - 0 1', goal: 'win', q: 'Tự chiếu hết bằng hai xe. Máy sẽ chống đỡ hết sức.', h: 'Khi vua đen lại gần xe, cho xe chạy ngang sang tận đầu bên kia rồi làm tiếp.' } ] },
 { id: 'hau-vua', n: 'Vua và hậu', S: [
  { t: 'x', f: '8/8/8/4k3/8/3Q4/8/4K3 w - - 0 1', s: 'Ba bước: **1)** Hậu đứng cách vua đen một bước mã để thu nhỏ vùng. **2)** Vua đen tới rìa thì hậu dừng lại, giữ khóa. **3)** Đưa vua mình tới giúp rồi chiếu hết. Đừng chiếu lung tung.' },
  { t: 'm', f: '4k3/8/4K3/8/8/8/8/1Q6 w - - 0 1', q: 'Vua đã tới nơi. Chiếu hết.', l: ['b1b8'], y: 'Vua trắng canh d7, e7, f7. Hậu lo cả hàng 8.' },
  { t: 'q', f: 'k7/8/1K6/8/8/8/2Q5/8 w - - 0 1', q: 'Nước nào làm hỏng ván (thành hòa)?', o: ['Hậu lên c8', 'Hậu lên c7', 'Hậu lên h7'], c: 1, y: 'Hậu ở c7 làm vua a8 hết nước đi mà không bị chiếu, nên hòa. Hậu lên c8 là chiếu hết.' },
  { t: 'p', f: '8/8/8/4k3/8/8/8/1Q2K3 w - - 0 1', goal: 'win', q: 'Tự chiếu hết bằng hậu và vua. Làm được dưới 10 nước là rất tốt.', h: 'Hậu cách vua đen đúng một bước mã. Nó đi đâu, hậu đi theo như thế.' } ] },
 { id: 'xe-vua', n: 'Vua và xe', S: [
  { t: 'x', f: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', s: 'Xe dựng một "bức tường". Hai vua đứng **đối mặt**, cách nhau một ô, tới lượt mình thì xe chiếu ngang: vua đen phải lùi một hàng. Lặp lại cho tới rìa.' },
  { t: 'm', f: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1', q: 'Hai vua đối mặt ở rìa. Chiếu hết.', l: ['a1a8'], y: 'Đây là hình cuối cùng cần nhớ: đối mặt cộng xe chiếu ở rìa.' },
  { t: 'm', f: '7k/8/5K2/8/8/8/8/6R1 w - - 0 1', q: 'Chiếu hết trong hai nước.', l: ['f6f7', 'h8h7', 'g1h1'], h: 'Nước đầu không chiếu. Hãy chuẩn bị cho vua đen chỉ còn một ô để đi.', y: 'Nước chuẩn bị yên lặng thường mạnh hơn chiếu vội.' },
  { t: 'p', f: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'win', q: 'Tự chiếu hết bằng xe và vua. Tối đa 50 nước, luyện tới khi dưới 20 nước.', h: 'Khi chưa đối mặt được, đi một nước xe "chờ" dọc theo bức tường để đẩy lượt cho máy.' } ] },
 { id: 'hai-tuong', n: 'Hai tượng (nâng cao)', S: [
  { t: 'x', f: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1', s: 'Hai tượng đứng cạnh nhau tạo thành hai đường chéo như hàng rào. Vua trắng phải tích cực, và phải dồn vua đen vào **góc**. Đây là bài khó, có thể bỏ qua rồi quay lại sau.' },
  { t: 'm', f: '7k/8/6K1/8/2B5/8/8/2B5 w - - 0 1', q: 'Đây là hình cuối. Chiếu hết trong một nước.', l: ['c1b2'], h: 'Tượng c4 đã khóa ô g8. Đường chéo nào dẫn tới góc h8?', y: 'Một tượng khóa ô thoát, tượng kia chiếu dọc đường chéo dài.' },
  { t: 'p', f: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1', goal: 'win', q: 'Thử sức: chiếu hết bằng hai tượng.', h: 'Đưa vua và hai tượng ra giữa trước. Đi mỗi nước để bớt đi một ô của vua đen.' } ] } ] },

{ id: 'an-toan', n: 'Không mất quân', d: 'Chín phần mười ván của người mới được quyết định ở đây.', ic: 'n', L: [
 { id: 'gia-tri', n: 'Giá trị quân và đổi quân', S: [
  { t: 'x', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', s: 'Tốt **1**, mã **3**, tượng **3**, xe **5**, hậu **9**. Vua vô giá. Đổi quân bằng điểm là hòa vốn. Mất nhiều hơn được là lỗ.' },
  { t: 'q', q: 'Bạn đổi một xe lấy một mã và một tốt. Lời hay lỗ?', o: ['Lời 1 điểm', 'Hòa vốn', 'Lỗ 1 điểm'], c: 2, y: 'Mất 5, được 3 + 1 = 4.' },
  { t: 'q', q: 'Đang hơn một mã. Nên làm gì?', o: ['Đổi bớt quân, giữ tốt', 'Đổi hết tốt, giữ quân', 'Tránh mọi cuộc đổi'], c: 0, y: 'Hơn quân thì đổi quân, để phần hơn càng rõ. Giữ tốt để còn phong hậu. Khi kém thì làm ngược lại: đổi tốt, giữ quân.' },
  { t: 'q', q: 'Mã và tượng cùng 3 điểm. Quân nào tốt hơn?', o: ['Luôn là tượng', 'Luôn là mã', 'Tùy thế: thế mở lợi tượng, thế đóng lợi mã'], c: 2, y: 'Điểm chỉ là thước đo ban đầu. Quân hoạt động tốt luôn đáng giá hơn quân bị nhốt.' } ] },
 { id: 'quan-treo', n: 'Quân treo', S: [
  { t: 'x', f: 'r1bqkb1r/pppp1ppp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 5', k: { e4: 'r' }, s: '**Quân treo** là quân đang bị tấn công mà không ai bảo vệ. Mỗi lượt, hãy hỏi: quân nào của họ đang treo? Quân nào của mình đang treo?' },
  { t: 'm', f: 'r1bqkb1r/pppp1ppp/2n5/4p3/4n3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 5', q: 'Đen vừa ăn tốt ở e4. Có đúng không? Đi nước tốt nhất.', l: ['c3e4'], y: 'Mã e4 không ai giữ. Lời một quân.' },
  { t: 'm', f: 'r2qk2r/ppp2ppp/2np1n2/4p1B1/2B1P1b1/2NP1N2/PPP2PPP/R2QK2R b KQkq - 0 7', q: 'Trắng có vẻ ổn, nhưng Đen có một nước nhảy mã rất khó chịu. Tìm nước dồn ép mã f3 đang bị ghim.', l: ['c6d4'], h: 'Đưa thêm một quân tấn công vào ô f3.', y: 'Mã f3 bị ghim vào hậu. Thêm người tấn công là gây áp lực ngay.' },
  { t: 's', f: 'r3k2r/ppp2ppp/8/3n4/1b6/2N5/PPP2PPP/R3KB1R w KQkq - 0 1', q: 'Tìm quân đen đang bị tấn công mà không có ai bảo vệ.', c: ['d5'], y: 'Mã d5 bị mã c3 nhắm. Nhưng khoan ăn: mã c3 đang bị tượng b4 ghim vào vua nên không đi được! Luôn nhìn thêm một bước.' } ] },
 { id: 'dem-quan', n: 'Đếm người đánh, người giữ', S: [
  { t: 'x', f: '3r2k1/5ppp/2n5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1', a: [['d2', 'd5', 'g'], ['d1', 'd5', 'g'], ['d8', 'd5', 'r']], s: 'Trước khi ăn, **đếm**: bao nhiêu quân mình đánh vào ô đó, bao nhiêu quân họ giữ. **Đánh nhiều hơn giữ** thì thường ăn được, miễn là quân ăn trước không đắt hơn thứ thu về.' },
  { t: 'm', f: '3r2k1/5ppp/2n5/3p4/8/8/3R1PPP/3R2K1 w - - 0 1', q: 'Hai đánh, một giữ. Ăn đi.', l: ['d2d5', 'd8d5', 'd1d5'], y: 'Lời một tốt.' },
  { t: 'q', f: '3r2k1/5ppp/2n1p3/3p4/8/8/3R1PPP/3R2K1 w - - 0 1', q: 'Thêm tốt e6 giữ. Có nên ăn d5 không?', o: ['Có', 'Không'], c: 1, y: 'Xe ăn tốt rồi bị tốt e6 ăn lại: mất 5 lấy 1. Số lượng bằng nhau nhưng quân đánh quá đắt.' },
  { t: 'q', f: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', q: 'Mã trắng đánh tốt e5. Ăn được không?', o: ['Được, lời một tốt', 'Không, mã c6 đang giữ'], c: 1, y: 'Một đánh, một giữ. Mất mã lấy tốt.' } ] },
 { id: 'doa', n: 'Họ vừa dọa gì?', S: [
  { t: 'x', f: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', s: 'Thói quen quan trọng nhất trong cờ: sau mỗi nước của đối phương, **dừng lại và hỏi "nước đó để làm gì?"** Tìm theo thứ tự: họ **chiếu** gì, **ăn** gì, **dọa** gì.' },
  { t: 's', f: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', q: 'Trắng vừa đưa hậu ra h5. Họ dọa chiếu hết ở ô nào?', c: ['f7'], y: 'Hậu và tượng cùng nhắm f7. Đây là bẫy "chiếu hết bốn nước" mà trẻ em hay dùng.' },
  { t: 'm', f: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', q: 'Đỡ đòn này. Nước nào vừa đỡ vừa đuổi hậu?', l: ['g7g6|d8e7|d8f6'], bad: { g8f6: 'Mã đuổi hậu, nhưng hậu ăn f7 là chiếu hết luôn!' }, y: 'Tốt g6 chặn đường và đuổi hậu. Nếu hậu lùi về f3 lại dọa f7, đi mã f6.' },
  { t: 'm', f: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 5 4', q: 'Lần này hậu ở f3, vẫn dọa f7. Tìm nước đỡ có lợi cho phát triển quân.', l: ['g8f6'], y: 'Mã ra vị trí đẹp nhất và chặn luôn đường của hậu. Đối phương đã mất thời gian vô ích.' } ] },
 { id: 'cuu-quan', n: 'Năm cách cứu quân', S: [
  { t: 'x', f: 'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4', a: [['a6', 'b5', 'r']], s: 'Quân bị tấn công, có năm cách: **chạy**, **giữ**, **chặn**, **ăn quân tấn công**, hoặc **phản công** bằng một đòn lớn hơn. Đừng chỉ nghĩ tới chạy.' },
  { t: 'm', f: 'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4', q: 'Tượng b5 bị tốt dọa. Xử lý thế nào?', l: ['b5a4|b5c6'], y: 'Lùi về a4 vẫn nhắm mã, hoặc đổi luôn lấy mã c6. Cả hai đều tốt.' },
  { t: 'm', f: '4k3/8/8/3r4/8/8/3N4/3RK3 b - - 0 1', q: 'Đen tới lượt. Xe trắng d1 đang được vua giữ, mã d2 chặn giữa. Xe đen cần ở nơi an toàn mà vẫn tích cực: hãy chiếu.', l: ['d5e5'], y: 'Chiếu buộc đối phương phải trả lời, bạn giành được thời gian.' },
  { t: 'q', q: 'Mã của bạn (3 điểm) bị dọa, nhưng bạn thấy có thể dọa hậu của họ (9 điểm). Có nên bỏ mặc mã?', o: ['Có, nếu nước dọa hậu thật sự hiệu quả và họ không có nước chiếu chen giữa', 'Không bao giờ'], c: 0, y: 'Đó là phản công. Trước khi làm, nhớ kiểm tra xem họ có nước chiếu hoặc nước dọa còn lớn hơn không.' },
  { t: 'x', f: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', s: '**Kiểm tra 5 giây trước khi đi:** nhìn ô sắp tới có bị ai nhắm không; quân vừa rời đi có bỏ rơi ai không; đối phương có nước chiếu nào không. Vào Luyện tập, mục **Tìm quân treo**, chơi mỗi ngày vài phút.' } ] } ] },
];
