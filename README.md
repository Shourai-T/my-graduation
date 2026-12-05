# Thiệp mời tốt nghiệp — phong cách Terminal

Thiệp là một phiên terminal: khách bấm **[ Enter ] Mở thiệp**, các lệnh tự gõ ra lời mời, giờ lễ,
đồng hồ đếm ngược, địa điểm, bãi giữ xe và phần xác nhận tham dự.

## Thay nội dung
Chỉ sửa **`config.js`**: tên, ngành, ngày giờ, địa điểm, số liên hệ, bãi giữ xe, ảnh, nhạc nền và Google Form.
Những dòng ghi `(tạm)` là nội dung mẫu.

- Lời nhắn: `message` (mỗi phần tử là một đoạn; `{guest}` = tên khách). Để `[]` để ẩn phần này.
- Ngày giờ: `ceremony.datetime` (cho đồng hồ đếm ngược), `dateLabel`, `timeLabel`, `venueShort` (dòng giới thiệu ở màn mở đầu).
- Ảnh xem trước khi gửi link (Zalo/Messenger): `og.png` và các thẻ `og:` trong `index.html` — sửa tay nếu đổi tên, ngày hoặc địa chỉ trang.
- Ảnh: bỏ vào `images/` rồi điền `photo: 'images/ten-anh.jpg'`.
- Nhạc: bỏ vào `audio/` rồi điền `music: 'audio/ten-nhac.m4a'` (nhạc bật khi khách bấm Enter).
- Google Form: tạo form có câu "Tên", "Tên trên thiệp", "Tham dự", lấy *đường liên kết điền sẵn* rồi điền các `entry.<số>` vào `rsvp`.

## Link cho từng khách
`https://<trang>/?to=Tên khách` — thiệp sẽ chào bằng tên đó; không có `?to=` thì ghi "Bạn".

## Kiểm tra
```bash
node tests/run.mjs t1 t2 t3 t4
```
Cần Google Chrome. Chạy từng nhóm vì Chrome headless đôi khi treo khi chạy rất lâu.
