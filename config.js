/* ============================================================
   NỘI DUNG THIỆP — chỉ cần sửa file này.
   Những chỗ ghi "(tạm)" là nội dung mẫu, thay bằng thông tin thật.
   ============================================================ */
window.CONFIG = {
  // tên hiện trên thanh tiêu đề terminal: <shellUser>@graduation: ~
  shellUser: 'tuan',

  graduate: {
    name: 'Nguyễn Anh Tuấn',                  // (tạm)
    major: 'Kỹ sư Công nghệ Thông tin',        // (tạm)
    cohort: 'Khóa 2022 – 2026',                // (tạm)
  },

  ceremony: {
    datetime: '2026-12-27T16:00:00+07:00',    // (tạm) giờ Việt Nam, dùng cho đồng hồ đếm ngược
    timeLabel: '16:00 · Thứ Bảy, 27/12/2026', // (tạm) dòng hiển thị
    countdownFrom: '2026-11-15T00:00:00+07:00', // mốc 0% của thanh tiến trình
    venue: 'Hội trường A',                     // (tạm)
    address: '97 Võ Văn Tần, P. Xuân Hòa, TP.HCM', // (tạm)
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=10.7763284,106.6902291', // (tạm)
  },

  contacts: [
    { name: 'Tuấn', phone: '0788 713 056' },   // (tạm)
  ],

  // bãi giữ xe: xoá hết phần tử nếu không cần, phần này sẽ ghi "(trống)"
  parking: [                                   // (tạm)
    { name: 'Bãi giữ xe gần Ngân hàng OCB', address: '123 – 127 Võ Văn Tần', walk: 'đi bộ 1 phút',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=10.7758197,106.6897977' },
    { name: 'Bãi giữ xe Công viên Tao Đàn', address: 'Đường Trương Định', walk: 'đi bộ 4 phút',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=10.7756656,106.6922168' },
    { name: 'Bãi giữ xe Cung VH Lao Động', address: '55B Nguyễn Thị Minh Khai', walk: 'đi bộ 5 phút',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=10.7763541,106.693126' },
  ],

  // ảnh tốt nghiệp, ví dụ 'images/anh-tot-nghiep.jpg'. Để trống = khung ảnh trống.
  photo: '',

  // nhạc nền, ví dụ 'audio/nhac-nen.m4a'. Để trống = không có nhạc, ẩn nút [♪].
  music: '',

  // Google Form nhận xác nhận tham dự. Lấy từ "Lấy đường liên kết điền sẵn":
  //   action      = https://docs.google.com/forms/d/e/<ID>/formResponse
  //   nameEntry   = entry.<số> của câu "Tên"
  //   guestEntry  = entry.<số> của câu "Tên trên thiệp" (có thể để trống)
  //   answerEntry = entry.<số> của câu "Tham dự" (Có/Không) (có thể để trống)
  // Để trống action = chỉ hiện lời cảm ơn, không gửi đi đâu.
  // form "Tuấn mời lễ tốt nghiệp" (chưa có câu "Tham dự": người từ chối sẽ được ghi "(không tham dự)" sau tên)
  rsvp: {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSdio1u4Iqg3BwPXqfV0OKF1gFjGnyLjnYbzy-rjiAc0pD9_zw/formResponse',
    nameEntry: 'entry.1644083795',    // "Tên"
    guestEntry: 'entry.1211237400',   // "Tên trên thiệp"
    answerEntry: '',                  // thêm câu "Tham dự" vào form rồi điền entry.<số> ở đây
  },
};
