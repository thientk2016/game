# Học cờ vua

App web tĩnh dạy cờ vua bằng tiếng Việt, cho người lớn và trẻ em. Mở `index.html` qua một máy chủ web (GitHub Pages là đủ), không cần cài đặt hay build.

- **Bài học:** 9 chương, 42 bài, và một bài kiểm tra lỗ hổng.
- **Luyện tập:** chiến thuật, ôn lại bài sai, quân treo, khai cuộc, tàn cuộc với máy, ván mẫu, tọa độ, đường mã.
- **Chơi:** với máy 10 cấp, hoặc hai người chung máy, có đồng hồ và luật chạm quân. Xem lại ván có giải thích.
- **Tiến độ:** lưu trong trình duyệt, mỗi người một hồ sơ, chuyển máy bằng mã sao lưu.

## Cho người sửa code

| Chỗ | Nội dung |
| --- | --- |
| `data/lessons-*.js`, `test.js` | Giáo trình. Cách viết một bước ghi ở đầu `lessons-1.js` |
| `data/openings.js`, `games.js` | Biến khai cuộc, ván mẫu |
| `data/puzzles.json` | Kho bài, tạo bằng `tools/pick-lichess.mjs` và `tools/build-puzzles.mjs` |
| `js/` | Mã nguồn, không qua build |

Sau khi sửa nội dung, chạy `node tools/check-content.mjs` và `node tools/check-lines.mjs`: hai công cụ này dùng Stockfish soát từng đáp án. Kiểm tra giao diện: `node tools/serve.mjs` rồi `node tools/e2e.cjs` (cần Playwright). Khi cập nhật app, tăng số phiên bản trong `sw.js`.

## Giấy phép thành phần

Stockfish 19 (GPL 3, mã nguồn: github.com/nmrugg/stockfish.js), chess.js (BSD 2), hình quân cờ của Cburnett (CC BY-SA 3.0), phông Lexend (OFL), phần lớn bài chiến thuật từ kho mở Lichess (CC0).
