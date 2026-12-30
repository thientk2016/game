export default [
{ id: 'khai-cuoc', n: 'Nguyên tắc khai cuộc', d: 'Hiểu ý trước, rồi mới thuộc biến ở phòng Luyện khai cuộc.', ic: 'p', L: [
 { id: 'ba-viec', n: 'Ba việc phải làm', S: [
  { t: 'x', f: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', k: { d4: 'g', e4: 'g', d5: 'g', e5: 'g' }, s: '**1. Chiếm trung tâm** bằng tốt e, d. **2. Ra quân** mã và tượng. **3. Nhập thành** sớm, thường trước nước thứ 10. Xong ba việc thì khai cuộc coi như thành công.' },
  { t: 'm', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', q: 'Đi nước mở đầu chiếm trung tâm.', l: ['e2e4|d2d4'], y: 'Cả hai đều chiếm giữa và mở đường cho tượng, hậu.' },
  { t: 'm', f: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', q: 'Ra quân kèm tấn công tốt e5.', l: ['g1f3'], y: 'Một nước làm hai việc: phát triển và dọa ăn.' },
  { t: 'm', f: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', q: 'Đưa vua vào nơi an toàn.', l: ['e1g1'], y: 'Vua vào góc, xe ra gần trung tâm.' },
  { t: 'q', q: 'Thứ tự nào thường hợp lý?', o: ['Hậu, xe, rồi mã', 'Mã, tượng, nhập thành, rồi hậu và xe', 'Tốt biên trước cho chắc'], c: 1, y: 'Quân nhẹ ra trước. Hậu ra sớm sẽ bị đuổi và mất thời gian.' } ] },
 { id: 'loi-hay-gap', n: 'Lỗi hay gặp', S: [
  { t: 'q', f: 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3', q: 'Đen đưa hậu ra sớm. Trắng nên nghĩ gì?', o: ['Sợ, phải lùi về', 'Ra quân bình thường và đuổi hậu để lời thời gian', 'Đổi hậu bằng mọi giá'], c: 1, y: 'Mã ra f3 vừa phát triển vừa đuổi hậu: bạn được lời một nước.' },
  { t: 'm', f: 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3', q: 'Đuổi hậu.', l: ['g1f3'], y: 'Mỗi lần hậu phải chạy là một nước của bạn được miễn phí.' },
  { t: 'q', q: 'Vì sao không nên đi một quân nhiều lần trong khai cuộc?', o: ['Vì phạm luật', 'Vì các quân khác vẫn ngủ ở nhà', 'Vì quân đó mệt'], c: 1, y: 'Trừ khi có lý do cụ thể: ăn được quân, hoặc phải tránh đòn.' },
  { t: 'q', q: 'Đối phương đi một nước lạ, không có trong sách bạn học. Làm gì?', o: ['Hoảng, đi đại', 'Quay về ba việc: trung tâm, ra quân, vua an toàn', 'Bắt chước họ'], c: 1, y: 'Trước hết hỏi "họ dọa gì?", rồi tiếp tục phát triển. Hiểu ý thì không sợ nước lạ.' } ] },
 { id: 'chon-khai-cuoc', n: 'Chọn bộ khai cuộc cho mình', S: [
  { t: 'x', f: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', s: '**Cầm Trắng: Ván cờ Ý** (1.e4, 2.Nf3, 3.Bc4). Đơn giản, đúng nguyên tắc, nhiều đòn để học. Chơi một bộ này ít nhất nửa năm.' },
  { t: 'x', f: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', s: '**Cầm Đen gặp 1.e4: đáp 1...e5.** Ra mã c6, f6, tượng c5 hoặc e7, rồi nhập thành.' },
  { t: 'x', f: 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4', s: '**Cầm Đen gặp 1.d4: đáp 1...d5** rồi e6, Nf6, Be7, nhập thành. Chắc chắn, dễ nhớ.' },
  { t: 'q', q: 'Người mới nên học khai cuộc thế nào?', o: ['Thuộc 20 nước của mười khai cuộc', 'Hiểu ý 5 đến 8 nước đầu của một bộ nhỏ', 'Không học gì cả'], c: 1, y: 'Vào Luyện tập, mục **Khai cuộc**, để tập từng biến. Máy đi bên kia, bạn đi bên mình.' } ] } ] },

{ id: 'chien-luoc', n: 'Chiến lược', d: 'Khi không có đòn thì đi gì? Học cách lập kế hoạch.', ic: 'b', L: [
 { id: 'cai-thien', n: 'Cải thiện quân kém nhất', S: [
  { t: 'x', f: 'r4rk1/pppq1ppp/2npbn2/4p3/4P3/2NPBN2/PPPQ1PPP/R4RK1 w - - 0 10', s: 'Không thấy đòn, không bị dọa? Hãy hỏi: **"Quân nào của mình đang vô dụng nhất?"** rồi đưa nó tới chỗ tốt hơn. Chỉ riêng câu này đã giúp bạn luôn có kế hoạch.' },
  { t: 'm', f: 'r5k1/pp3ppp/2p5/8/8/2P5/PP3PPP/R5K1 w - - 0 1', q: 'Xe a1 đang ngủ. Đưa nó tới chỗ hoạt động.', l: ['a1d1|a1e1'], h: 'Cột nào không còn tốt của ai?', y: 'Xe cần **cột mở** (cột không có tốt). Từ đó nó nhảy được sang đất địch.' },
  { t: 'q', q: 'Xe đứng tốt nhất ở đâu?', o: ['Cột mở, hoặc hàng 7 của đối phương', 'Sau tốt nhà chưa đi', 'Ở góc'], c: 0, y: 'Xe ở hàng 7 vừa ăn tốt vừa nhốt vua.' } ] },
 { id: 'cau-truc-tot', n: 'Cấu trúc tốt', S: [
  { t: 'x', f: '4k3/pp3ppp/8/3p4/8/8/PPP2PPP/4K3 w - - 0 1', k: { d5: 'r', d4: 'g' }, s: '**Tốt cô lập:** hai cột bên không có tốt nhà, phải nhờ quân khác giữ. Ô ngay trước nó (d4) là chỗ đứng lý tưởng cho mã của bạn.' },
  { t: 'x', f: '4k3/ppp2ppp/2p5/8/8/8/PPP2PPP/4K3 w - - 0 1', k: { c6: 'r', c7: 'r' }, s: '**Tốt chồng:** hai tốt cùng cột, không che được cho nhau. Bù lại thường có cột mở bên cạnh.' },
  { t: 's', f: '4k3/p4pp1/2p4p/8/3P4/8/PP3PPP/4K3 w - - 0 1', q: 'Đen có hai tốt không được tốt nào đứng cạnh hỗ trợ. Chạm vào chúng.', c: ['a7', 'c6'], y: 'a7 và c6 đều cô lập. Tốt không đi lùi được, nên điểm yếu này còn mãi.' },
  { t: 'q', q: 'Trước khi đi một nước tốt, nên nhớ điều gì?', o: ['Tốt đi rồi không lùi lại được', 'Tốt rẻ nên đi thoải mái'], c: 0, y: 'Mỗi nước tốt để lại những ô phía sau không còn ai canh.' } ] },
 { id: 'o-manh', n: 'Ô mạnh, tượng tốt, tượng xấu', S: [
  { t: 'x', f: '6k1/pp3ppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/6K1 w - - 0 1', k: { d5: 'g' }, a: [['c3', 'd5', 'g']], s: '**Tiền đồn** là ô trong đất địch mà tốt của họ không đuổi được bạn. Mã đứng ở đó mạnh gần bằng xe. Ở đây là d5.' },
  { t: 'm', f: '6k1/pp3ppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/6K1 w - - 0 1', q: 'Chiếm tiền đồn.', l: ['c3d5'], y: 'Không tốt đen nào đánh được vào d5 nữa.' },
  { t: 'x', f: '6k1/1b3ppp/p3p3/1p1p4/3P4/1P2P3/PB3PPP/6K1 w - - 0 1', k: { b7: 'r' }, s: '**Tượng xấu** là tượng bị chính tốt cùng màu ô của mình chặn. Tượng b7 bị tốt ở b5, d5, e6 bịt đường. Hãy đặt tốt ở ô **khác màu** với tượng của mình.' },
  { t: 'q', q: 'Bạn có tượng xấu. Hướng xử lý hợp lý?', o: ['Đổi nó lấy quân nhẹ của đối phương, hoặc đi tốt mở đường', 'Để yên'], c: 0, y: 'Đổi quân xấu của mình lấy quân tốt của họ là một lợi thế âm thầm.' } ] },
 { id: 'ke-hoach', n: 'Lập kế hoạch', S: [
  { t: 'x', f: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPP2PPP/R2Q1RK1 w - - 0 9', s: '**Bốn câu hỏi:** 1) Vua ai yếu hơn? 2) Ai hơn quân? 3) Quân ai hoạt động hơn? 4) Tốt ai yếu? Kế hoạch tốt là đánh vào điểm yếu và dùng điểm mạnh của mình.' },
  { t: 'q', q: 'Bạn hơn quân, vua an toàn. Kế hoạch?', o: ['Đổi quân, đi vào tàn cuộc', 'Tấn công vua bằng mọi giá', 'Đi lung tung chờ hết giờ'], c: 0, y: 'Thắng đơn giản là thắng tốt nhất.' },
  { t: 'q', q: 'Bạn kém quân. Kế hoạch?', o: ['Xin thua ngay', 'Giữ hậu, làm phức tạp, tìm cách tấn công vua, đổi bớt tốt', 'Đổi hết quân'], c: 1, y: 'Ở trình độ phong trào, rất nhiều ván thua đã được lật lại vì đối phương lơ là.' },
  { t: 'q', q: 'Đối phương tấn công ở cánh. Phản ứng kinh điển?', o: ['Phản công ở trung tâm', 'Bắt chước ở cánh kia', 'Dồn hết quân về góc'], c: 0, y: 'Tấn công cánh chỉ thành công khi trung tâm đã khóa.' } ] } ] },

{ id: 'thi-dau', n: 'Bước vào thi đấu', d: 'Luật trong giải, đồng hồ, tâm lý và cách tự học.', ic: 'k', L: [
 { id: 'luat-giai', n: 'Luật chạm quân và đồng hồ', S: [
  { t: 'x', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', s: '**Chạm quân nào đi quân đó. Chạm quân địch thì phải ăn nó**, nếu có nước hợp lệ. Muốn chỉnh quân cho ngay ngắn, phải nói **"tôi sửa quân"** (j\'adoube) trước khi chạm.' },
  { t: 'q', q: 'Bạn chạm mã rồi nhận ra đi mã là mất quân. Làm gì?', o: ['Rút tay, đi quân khác', 'Vẫn phải đi mã, chọn ô đỡ hại nhất', 'Xin đi lại'], c: 1, y: 'Vì thế phải nghĩ xong mới đưa tay. Trong mục Chơi có tùy chọn "Chạm là đi" để tập.' },
  { t: 'q', q: 'Bấm đồng hồ bằng tay nào?', o: ['Tay nào cũng được', 'Đúng tay vừa đi quân', 'Tay trái'], c: 1, y: 'Đi xong mới bấm, và bấm bằng chính tay đó. Không đè tay lên đồng hồ.' },
  { t: 'q', q: 'Ký hiệu "15 + 10" trên thể lệ nghĩa là gì?', o: ['15 phút mỗi người, cộng 10 giây sau mỗi nước', '15 nước trong 10 phút', '15 ván, mỗi ván 10 phút'], c: 0, y: 'Đây là cờ nhanh. Cờ tiêu chuẩn thường từ 60 phút trở lên. Cờ chớp là 10 phút trở xuống.' },
  { t: 'q', q: 'Đối phương đi một nước sai luật. Bạn làm gì?', o: ['Cãi nhau', 'Dừng đồng hồ, giơ tay gọi trọng tài', 'Đi sai lại cho hòa'], c: 1, y: 'Nước sai luật bị sửa lại và người đi sai bị phạt. Tái phạm có thể bị xử thua. Thể lệ từng giải khác nhau, hãy đọc trước.' } ] },
 { id: 'ung-xu', n: 'Ghi biên bản và ứng xử', S: [
  { t: 'x', f: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', s: 'Ở cờ tiêu chuẩn, bạn **bắt buộc ghi biên bản** nước của cả hai bên. Đi trước, ghi sau. Biên bản là bằng chứng khi đòi hòa ba lần, và là tài liệu quý nhất để học lại.' },
  { t: 'x', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', s: 'Bắt tay trước và sau ván. Tắt hẳn điện thoại, **chuông reo có thể bị xử thua**. Không nói chuyện, không bình luận. Phụ huynh đứng xa và không nhắc nước.' },
  { t: 'q', q: 'Muốn xin thua thì làm thế nào?', o: ['Bỏ đi', 'Nói "tôi xin thua", bắt tay, ký biên bản', 'Để đồng hồ chạy hết'], c: 1, y: 'Trẻ mới học thì nên chơi tới cùng: đối phương vẫn có thể làm hòa vì để bạn hết nước đi.' } ] },
 { id: 'suy-nghi', n: 'Quy trình nghĩ một nước', S: [
  { t: 'x', f: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7', s: '**1.** Họ vừa dọa gì? **2.** Mình có chiếu, ăn, dọa gì không? **3.** Nếu không, quân nào cần cải thiện? **4.** Chọn hai, ba nước để so. **5.** Kiểm tra an toàn lần cuối rồi mới đi.' },
  { t: 'q', q: 'Chia thời gian thế nào cho ván 15 phút?', o: ['Nghĩ thật lâu ở nước đầu', 'Khai cuộc đi nhanh, để dành cho lúc có đòn và giữa ván', 'Nước nào cũng đúng 10 giây'], c: 1, y: 'Đừng để còn dưới 2 phút khi vẫn nhiều quân. Phần lớn lỗi nặng xảy ra lúc vội.' },
  { t: 'q', q: 'Vừa thua một ván, 10 phút nữa có ván sau. Nên?', o: ['Phân tích kỹ ván thua ngay', 'Đi lại, uống nước, quên nó đi. Phân tích sau giải', 'Bỏ giải'], c: 1, y: 'Ghi biên bản lại rồi cất đi. Mỗi ván là một ván mới.' } ] },
 { id: 'tu-hoc', n: 'Tự học sau mỗi ván', S: [
  { t: 'x', f: '6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1', s: 'Sau ván, **tự xem lại trước, máy xem sau**. Tìm nước mà ván cờ đổi chiều. Tự hỏi: lúc đó mình nghĩ gì, và bỏ sót điều gì? Mỗi ván chỉ rút **một** bài học.' },
  { t: 'x', f: '6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1', s: 'App tự lưu các nước sai nặng của bạn thành bài tập **"Sửa lỗi của mình"** và cho gặp lại sau 1, 3, 7, 16, 35 ngày. Đây là cách tiến bộ nhanh nhất.' },
  { t: 'q', q: 'Một tuần tập luyện cân đối gồm?', o: ['Chỉ chơi cờ chớp', 'Mỗi ngày giải bài, vài ván chậm có xem lại, một bài học mới', 'Chỉ xem video'], c: 1, y: 'Khoảng một nửa thời gian cho chiến thuật, phần còn lại chia cho chơi, xem lại và học bài.' },
  { t: 'x', f: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', s: 'Muốn đi thi: tìm câu lạc bộ cờ ở nhà văn hóa, trung tâm thể thao quận, hoặc giải phong trào, giải trường học. Xem lịch giải chính thức ở **Liên đoàn Cờ Việt Nam** và liên đoàn cờ tỉnh, thành phố. Giải đầu tiên chỉ cần một mục tiêu: không để quân treo.' } ] } ] },
];
