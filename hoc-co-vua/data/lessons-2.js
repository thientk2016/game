export default [
{ id: 'chien-thuat', n: 'Chiến thuật', d: 'Các đòn đôi và cách nhận ra chúng.', ic: 'b', L: [
 { id: 'bat-doi', n: 'Bắt đôi', S: [
  { t: 'x', f: 'r3k3/8/8/3N4/8/8/6PP/4K3 w - - 0 1', a: [['d5', 'c7', 'g']], s: '**Một quân đánh hai mục tiêu cùng lúc.** Họ chỉ cứu được một. Mã giỏi việc này nhất, vì đường đi của nó không quân nào chặn được.' },
  { t: 'm', f: 'r3k3/8/8/3N4/8/8/6PP/4K3 w - - 0 1', q: 'Bắt đôi vua và xe.', l: ['d5c7', 'e8d7', 'c7a8'], y: 'Chiếu vua trước, ăn xe sau.' },
  { t: 'm', f: '4k3/8/2n1b3/8/3P4/8/8/4K3 w - - 0 1', q: 'Tốt cũng bắt đôi được.', l: ['d4d5'], y: 'Tốt đánh cả mã lẫn tượng. Quân rẻ nhất bắt đôi là đau nhất.' },
  { t: 'm', f: '1r2k3/8/8/8/8/2Q5/6PP/6K1 w - - 0 1', q: 'Hậu bắt đôi vua và xe.', l: ['c3e5', 'e8d7', 'e5b8'], h: 'Tìm ô mà cột dọc tới vua và đường chéo tới xe gặp nhau.', y: 'Hậu mạnh nhất khi vừa chiếu vừa nhắm một quân không ai giữ.' },
  { t: 'm', f: 'r1b1k2r/ppp2ppp/2n5/3qp3/8/2N2N2/PPP2PPP/R1BQK2R w KQkq - 0 9', q: 'Hậu đen ở d5 đang bị ai nhắm? Ăn đúng cách.', l: ['c3d5|d1d5'], y: 'Dùng quân rẻ nhất để ăn khi có thể.' } ] },
 { id: 'ghim', n: 'Ghim', S: [
  { t: 'x', f: '4k3/8/2n5/1B6/3P4/8/8/4K3 w - - 0 1', a: [['b5', 'e8', 'r']], s: 'Quân bị ghim là quân **không dám đi**, vì phía sau nó có quân quý hơn. Phía sau là vua thì **luật cấm** nó đi (ghim tuyệt đối).' },
  { t: 'm', f: '4k3/8/2n5/1B6/3P4/8/8/4K3 w - - 0 1', q: 'Mã c6 bị ghim. Tấn công nó bằng quân rẻ.', l: ['d4d5'], y: 'Ghim xong thì dồn thêm quân đánh vào nó.' },
  { t: 'm', f: '4k3/8/8/4q3/8/8/5K2/R7 w - - 0 1', q: 'Dùng xe ghim hậu vào vua.', l: ['a1e1'], y: 'Xe có vua đỡ lưng. Hậu chỉ còn cách ăn xe rồi bị ăn lại. Lời to.' },
  { t: 'm', f: '5rk1/5pp1/6n1/8/2B5/6Q1/8/7K w - - 0 1', q: 'Mã g6 có vẻ được tốt f7 giữ. Thật không?', l: ['g3g6'], h: 'Nhìn tượng c4 đang nhắm về đâu.', y: 'Tốt f7 bị tượng ghim vào vua. **Quân bị ghim không giữ được ai cả.**' } ] },
 { id: 'xien', n: 'Xiên', S: [
  { t: 'x', f: '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1', a: [['a1', 'e1', 'g']], s: 'Xiên là **ghim ngược**: quân quý đứng trước. Nó buộc phải tránh, để lộ quân phía sau.' },
  { t: 'm', f: '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1', q: 'Xiên vua để ăn hậu.', l: ['a1e1', 'e5d6', 'e1e8'], y: 'Khi thấy vua và hậu cùng cột, hàng hoặc đường chéo, hãy tìm đòn này ngay.' },
  { t: 'm', f: '6r1/8/8/3k4/8/8/2B5/3K4 w - - 0 1', q: 'Tượng cũng xiên được.', l: ['c2b3', 'd5e5', 'b3g8'], y: 'Đường chéo dài là chỗ dễ sót nhất.' },
  { t: 'q', q: 'Điểm khác nhau giữa ghim và xiên?', o: ['Ghim: quân quý ở sau. Xiên: quân quý ở trước', 'Ghim chỉ dùng tượng, xiên chỉ dùng xe', 'Không khác gì'], c: 0, y: 'Chỉ tượng, xe và hậu mới ghim hay xiên được, vì chúng đi theo đường dài.' } ] },
 { id: 'chieu-mo', n: 'Tấn công mở và chiếu đôi', S: [
  { t: 'x', f: '4k3/8/1q6/8/8/4N3/8/4R2K w - - 0 1', a: [['e1', 'e8', 'g']], s: 'Một quân tránh ra, **mở đường** cho quân phía sau. Quân vừa đi được "miễn phí" một nước để gây hại.' },
  { t: 'm', f: '4k3/8/1q6/8/8/4N3/8/4R2K w - - 0 1', q: 'Mã tránh ra mở đường chiếu, đồng thời nhắm hậu.', l: ['e3d5|e3c4', 'e8f7', 'd5b6'], y: 'Vua bị chiếu nên Đen không kịp cứu hậu.' },
  { t: 'm', f: '3q2k1/1p3pp1/8/8/8/3B4/5PPP/3Q2K1 w - - 0 1', q: 'Tượng đang đứng chắn đường nhìn của hậu. Mở nó ra.', l: ['d3h7', 'g8h7', 'd1d8'], h: 'Tượng đi với nước chiếu.', y: 'Bỏ tượng, lấy hậu.' },
  { t: 'm', f: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9', q: 'Ván Réti thắng Tartakower năm 1910. Chiếu hết trong ba nước, bắt đầu bằng thí hậu.', l: ['d3d8', 'e8d8', 'd2g5', 'd8c7', 'g5d8'], h: 'Kéo vua lên d8, rồi chiếu đôi bằng tượng và xe.', y: 'Chiếu đôi là đòn mạnh nhất: chỉ có thể chạy vua.' } ] },
 { id: 'pha-giu', n: 'Phá quân bảo vệ', S: [
  { t: 'x', f: '6k1/1p3ppp/2n5/1B2b3/8/8/5PPP/4R1K1 w - - 0 1', a: [['c6', 'e5', 'r']], s: 'Mục tiêu có người giữ? **Loại người giữ trước.** Có thể ăn nó, đuổi nó, hoặc bắt nó làm hai việc một lúc.' },
  { t: 'm', f: '6k1/1p3ppp/2n5/1B2b3/8/8/5PPP/4R1K1 w - - 0 1', q: 'Tượng e5 được mã c6 giữ. Lấy tượng.', l: ['b5c6', 'b7c6', 'e1e5'], y: 'Ăn quân giữ xong, tượng thành quân treo.' },
  { t: 'm', f: '4r1k1/3q1ppp/8/1Q6/8/8/5PPP/4R1K1 w - - 0 1', q: 'Hậu đen vừa giữ xe e8 vừa tự lo thân. Nó quá tải rồi.', l: ['e1e8', 'd7e8', 'b5e8'], y: 'Đổi xe kéo hậu vào e8 rồi hậu ăn, chiếu hết ở hàng cuối.' },
  { t: 'm', f: '3q2k1/5pp1/8/4N3/8/8/6P1/6KR w - - 0 1', q: 'Kéo vua tới ô xấu rồi bắt đôi.', l: ['h1h8', 'g8h8', 'e5f7', 'h8g8', 'f7d8'], h: 'Nếu vua đen ở h8, mã tới f7 sẽ nhắm những gì?', y: 'Đây gọi là đòn thu hút: thí quân để kéo vua vào ô bị bắt đôi.' } ] },
 { id: 'tinh-bien', n: 'Cách tìm đòn: Chiếu, Ăn, Dọa', S: [
  { t: 'x', f: 'r1b1kb1r/pppp1ppp/5q2/4n3/3KP3/2N3PN/PPP4P/R1BQ1B1R b kq - 0 1', s: 'Khi thấy có "mùi" đòn, đừng đoán. Xét **mọi nước chiếu**, rồi **mọi nước ăn**, rồi **mọi nước dọa**. Với mỗi nước, tìm câu trả lời **hay nhất** của họ, không phải câu trả lời bạn mong.' },
  { t: 'm', f: 'r1b1kb1r/pppp1ppp/5q2/4n3/3KP3/2N3PN/PPP4P/R1BQ1B1R b kq - 0 1', q: 'Vua trắng lạc ra giữa bàn. Đen chiếu hết trong ba nước.', l: ['f8c5', 'd4c5', 'f6b6', 'c5d5', 'b6d6'], h: 'Bắt đầu bằng một nước chiếu có thí quân.', y: 'Xét các nước chiếu trước giúp bạn thấy cả những nước thí quân.' },
  { t: 'q', q: 'Dấu hiệu nào cho biết có thể đang có đòn?', o: ['Vua hở, quân treo, hoặc hai quân cùng một đường thẳng', 'Đã đi được 20 nước', 'Còn nhiều thời gian'], c: 0, y: 'Ba dấu hiệu đó xuất hiện là đáng dừng lại tính kỹ.' },
  { t: 'q', q: 'Bạn tìm thấy một nước tốt. Làm gì tiếp?', o: ['Đi ngay kẻo quên', 'Tìm xem có nước nào tốt hơn không'], c: 1, y: 'Lời khuyên cổ điển: thấy nước hay thì hãy tìm nước hay hơn.' } ] } ] },

{ id: 'mau-chieu', n: 'Mẫu chiếu hết', d: 'Nhớ hình để thấy đòn ngay, không cần tính lâu.', ic: 'q', L: [
 { id: 'hang-cuoi', n: 'Hàng cuối và quyền trợ chiến', S: [
  { t: 'm', f: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', q: 'Vua bị chính tốt nhà nhốt.', l: ['e1e8'], y: 'Cách phòng: đi h3 (hoặc h6) mở cho vua một "cửa sổ".' },
  { t: 'm', f: '5rk1/5p1p/5PpQ/8/8/8/8/6K1 w - - 0 1', q: 'Hậu có tốt f6 đỡ lưng.', l: ['h6g7'], y: 'Hậu áp sát vua phải có quân giữ, nếu không sẽ bị ăn.' },
  { t: 'm', f: '5rk1/5ppp/8/7Q/8/3B4/8/6K1 w - - 0 1', q: 'Hậu và tượng cùng nhắm h7.', l: ['h5h7'], y: 'Vua nhập thành gần hay bị tấn công ở h7. Mã f6 là người canh cửa.' },
  { t: 'm', f: '3rkr2/8/8/8/2Q5/8/8/6K1 w - - 0 1', q: 'Hai xe đứng hai bên vua như cầu vai.', l: ['c4e6'], y: 'Mẫu "cầu vai": quân nhà bịt hai bên.' } ] },
 { id: 'voi-ma', n: 'Chiếu hết có mã', S: [
  { t: 'm', f: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', q: 'Vua bị quân nhà vây kín.', l: ['g5f7'], y: 'Chiếu ngạt. Chỉ mã làm được.' },
  { t: 'm', f: 'r6k/6pp/8/q5N1/2Q5/8/5PPP/6K1 w - - 0 1', q: 'Di sản Philidor: chiếu hết trong bốn nước, có thí hậu. Đen đang dọa chiếu hết bạn, nên phải đi liên tục nước chiếu.', l: ['g5f7', 'h8g8', 'f7h6', 'g8h8', 'c4g8', 'a8g8', 'h6f7'], h: 'Mã f7, rồi mã h6 chiếu đôi, rồi hậu lên g8.', y: 'Một trong những đòn đẹp nhất của cờ vua, và gặp được thật.' },
  { t: 'm', f: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', q: 'Mã giữ xe, xe áp sát vua.', l: ['a7h7'], y: 'Mẫu Ả Rập, có từ hơn một nghìn năm trước.' },
  { t: 'm', f: '5r1k/4Nppp/8/7Q/8/3R4/5PPP/6K1 w - - 0 1', q: 'Mẫu Anastasia: thí hậu mở cột h.', l: ['h5h7', 'h8h7', 'd3h3'], h: 'Mã e7 đã khóa g8 và g6.', y: 'Mã khóa hai ô, xe lo cả cột.' } ] },
 { id: 'voi-tuong', n: 'Chiếu hết có tượng', S: [
  { t: 'm', f: '2kr4/3p4/8/8/5B2/8/4B3/6K1 w - - 0 1', q: 'Hai tượng bắt chéo.', l: ['e2a6'], y: 'Mẫu Boden, nhắm vào bên nhập thành xa.' },
  { t: 'm', f: '4kb1r/p4ppp/4q3/6B1/8/8/PPP2PPP/2KR4 w k - 0 17', q: 'Kết thúc ván Nhà hát Opera của Morphy.', l: ['d1d8'], y: 'Tượng giữ xe và khóa e7. Bạn xem cả ván ở mục Ván cờ mẫu.' },
  { t: 'm', f: 'r2qkbnr/ppp2ppp/2np4/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6', q: 'Mẫu Légal: Trắng vừa để mất hậu, nhưng...', l: ['c4f7', 'e8e7', 'c3d5'], y: 'Ba quân nhẹ chiếu hết, dù kém cả hậu. Ghim vào hậu không phải là ghim tuyệt đối!' } ] } ] },

{ id: 'tan-cuoc', n: 'Tàn cuộc', d: 'Ít quân, nhưng một nước sai là đổi kết quả.', ic: 'k', L: [
 { id: 'vua-tich-cuc', n: 'Vua ra trận và quy tắc hình vuông', S: [
  { t: 'x', f: '8/5k2/8/8/8/8/5K2/8 w - - 0 1', s: 'Khai cuộc thì giấu vua, nhưng khi hậu đã hết thì **vua là một quân mạnh**, đáng khoảng 4 điểm. Hãy đưa vua ra giữa ngay.' },
  { t: 'x', f: '7K/8/8/5k2/P7/8/8/8 w - - 0 1', k: { a4: 'g', b4: 'g', c4: 'g', d4: 'g', e4: 'g', a8: 'g', b8: 'g', c8: 'g', d8: 'g', e8: 'g', a5: 'g', a6: 'g', a7: 'g', e5: 'g', e6: 'g', e7: 'g' }, s: '**Quy tắc hình vuông:** vẽ hình vuông từ tốt tới hàng cuối. Vua đối phương **bước được vào hình vuông** thì bắt kịp tốt. Không cần đếm từng nước.' },
  { t: 'm', f: '7K/8/8/5k2/P7/8/8/8 w - - 0 1', q: 'Trắng tới lượt. Vua đen còn ngoài hình vuông. Chạy!', l: ['a4a5'], y: 'Hình vuông thu nhỏ lại mỗi khi tốt tiến lên.' },
  { t: 'm', f: '7K/8/8/5k2/P7/8/8/8 b - - 0 1', q: 'Cùng thế đó nhưng Đen tới lượt. Bước vào hình vuông.', l: ['f5e5|f5e6|f5e4'], y: 'Vào kịp thì hòa. Hơn kém nhau đúng một nước.' } ] },
 { id: 'doi-vua', n: 'Đối vua', S: [
  { t: 'x', f: '4k3/8/4K3/4P3/8/8/8/8 b - - 0 1', k: { e6: 'g', e8: 'r' }, s: 'Hai vua đối mặt, cách nhau một ô: ai **phải đi trước** là người thua thế, vì phải nhường đường. Người kia "có đối vua". Vua trắng ở hàng 6 trước tốt thì luôn thắng.' },
  { t: 'm', f: '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1', q: 'Chiếm vị trí thắng. Vua đi trước, tốt theo sau.', l: ['e5e6|e5d6|e5f6'], y: 'Nhớ câu: vua mở đường, tốt theo sau.' },
  { t: 'p', f: '4k3/8/8/8/8/4K3/4P3/8 w - - 0 1', goal: 'promote', q: 'Đưa tốt lên phong hậu. Máy sẽ cản hết sức.', h: 'Đưa vua lên trước, giành đối vua. Giữ tốt lại để dành một nước chờ khi cần.' },
  { t: 'm', f: '8/4k3/4P3/4K3/8/8/8/8 b - - 0 1', q: 'Giờ bạn cầm Đen, kém một tốt. Tìm nước duy nhất giữ hòa.', l: ['e7e8', 'e5d6', 'e8d8', 'e6e7', 'd8e8'], h: 'Lùi thẳng về sau, để khi vua trắng tiến lên bạn còn đối vua được.', y: 'Lùi **thẳng** rồi mới đối vua. Lùi chéo là thua.' },
  { t: 'q', f: 'k7/8/K7/P7/8/8/8/8 w - - 0 1', q: 'Tốt ở cột biên (a hoặc h), vua đen đã vào góc. Kết quả?', o: ['Trắng thắng', 'Hòa'], c: 1, y: 'Vua đen không bao giờ bị đẩy khỏi góc. Khi đổi về tàn cuộc, tránh chỉ còn lại tốt biên.' } ] },
 { id: 'tot-thong', n: 'Tốt thông và đột phá', S: [
  { t: 'x', f: '8/ppp5/8/PPP5/6k1/8/8/6K1 w - - 0 1', s: '**Tốt thông** là tốt không còn tốt địch nào chặn hay canh hai bên. Nó phải được đẩy lên. Đôi khi thí tốt chỉ để tạo ra một tốt thông.' },
  { t: 'm', f: '8/ppp5/8/PPP5/6k1/8/8/6K1 w - - 0 1', q: 'Ba đấu ba. Thí hai tốt để một tốt chạy thoát.', l: ['b5b6', 'a7b6', 'c5c6', 'b7c6', 'a5a6'], h: 'Bắt đầu bằng tốt ở giữa.', y: 'Vua đen ở quá xa. Đây là đòn đột phá mẫu mực.' },
  { t: 'q', q: 'Xe nên đứng ở đâu so với tốt thông?', o: ['Phía sau tốt, dù là tốt mình hay tốt địch', 'Phía trước tốt', 'Bên cạnh tốt'], c: 0, y: 'Quy tắc Tarrasch. Đứng sau tốt mình thì tốt càng tiến xe càng rộng chỗ. Đứng sau tốt địch thì vừa đánh vừa kìm.' } ] },
 { id: 'xe-tot', n: 'Tàn cuộc xe: Lucena và Philidor', S: [
  { t: 'x', f: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1', s: 'Tàn cuộc xe hay gặp nhất. **Thế Lucena** (bên mạnh thắng): vua đứng trước tốt đã tới hàng 7. Cách thắng là "bắc cầu": đưa xe lên hàng 4 để che chiếu cho vua.' },
  { t: 'm', f: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1', q: 'Đẩy vua đen ra xa, rồi bắc cầu ở hàng 4.', l: ['c1d1', 'd7e7', 'd1d4'], any: 1, h: 'Chiếu trước, rồi đưa xe lên d4.', y: 'Giờ vua ra khỏi b8, và khi Đen chiếu dọc, xe trắng sẽ chặn ở hàng 4.' },
  { t: 'p', f: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote', q: 'Tự thắng thế Lucena.', h: 'Rd1+, Rd4, vua ra c7, rồi dùng xe chặn chiếu.' },
  { t: 'x', f: '4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1', k: { a6: 'g', b6: 'g', c6: 'g', d6: 'g', e6: 'g', f6: 'g', g6: 'g', h6: 'g' }, s: '**Thế Philidor** (bên yếu hòa): vua đứng trước tốt, xe giữ hàng 6 để vua trắng không lên được. Khi tốt tiến lên hàng 6, xe chạy ngay xuống hàng 1 để **chiếu từ phía sau**.' },
  { t: 'm', f: '4k3/7R/r7/3K4/8/4P3/8/8 b - - 0 1', q: 'Đen giữ thế. Nước nào của xe duy trì hàng 6?', l: ['a6b6|a6g6|a6f6'], y: 'Đi lại trên hàng 6, chờ tốt tiến lên.' },
  { t: 'm', f: '4k3/7R/1r2P3/3K4/8/8/8/8 b - - 0 1', q: 'Tốt vừa lên e6, vua trắng mất chỗ nấp. Xe chạy đi đâu?', l: ['b6b1|b6b2|b6b3'], y: 'Từ hàng 1, xe chiếu mãi từ phía sau. Vua trắng không còn tốt để che.' },
  { t: 'p', f: '4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1', goal: 'draw', n: 15, q: 'Giữ hòa thế Philidor trong 15 nước.', h: 'Xe ở hàng 6. Tốt lên e6 thì xuống hàng 1 rồi chiếu dọc.' } ] },
 { id: 'hau-tot', n: 'Hậu đấu tốt sắp phong', S: [
  { t: 'x', f: '6K1/8/8/8/8/1Q6/3pk3/8 w - - 0 1', s: 'Hậu thắng tốt hàng 7 (trừ tốt cột a, c, f, h khi vua ở xa). Cách làm: chiếu để **buộc vua đen đứng trước tốt**, mỗi lần như thế được một nước đưa vua mình lại gần.' },
  { t: 'p', f: '6K1/8/8/8/8/1Q6/3pk3/8 w - - 0 1', goal: 'win', q: 'Thắng thế này.', h: 'Khi vua đen phải vào d1, dùng ngay nước đó để đi vua.' },
  { t: 'q', q: 'Vì sao tốt cột a hoặc h ở hàng 7 lại hòa được?', o: ['Vì vua trong góc sẽ hết nước đi, hậu buộc phải thả ra', 'Vì hậu không tới được góc'], c: 0, y: 'Vua nấp vào góc, hậu mà khóa thì thành hết nước đi. Hai cột c và f cũng có mẹo tương tự.' } ] } ] },
];
