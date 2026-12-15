/* ============================================================
   NỘI DUNG THIỆP — chỉ cần sửa file này.
   Những chỗ ghi "(tạm)" là nội dung mẫu, thay bằng thông tin thật.
   ============================================================ */
window.CONFIG = {
  // tên hiện trên thanh tiêu đề terminal: <shellUser>@graduation: ~
  shellUser: 'tuan',

  graduate: {
    name: 'Nguyễn Anh Tuấn',
    major: 'Cử nhân Công nghệ Thông tin',
    cohort: 'Khóa K22',
  },

  ceremony: {
    datetime: '2026-12-27T13:00:00+07:00',    // giờ Việt Nam, dùng cho đồng hồ đếm ngược
    dateLabel: 'Chủ Nhật, 27/12/2026',
    timeLabel: '13:00 – 14:30',
    countdownFrom: '2026-11-15T00:00:00+07:00', // mốc 0% của thanh tiến trình
    venue: 'Trường Đại học Giao thông Vận tải TP.HCM',
    venueShort: 'UTH',                        // tên ngắn cho dòng giới thiệu ở màn mở đầu
    address: '02 Võ Oanh, P. Thạnh Mỹ Tây, TP. Hồ Chí Minh',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Giao%20th%C3%B4ng%20V%E1%BA%ADn%20t%E1%BA%A3i%20TP.HCM%2C%2002%20V%C3%B5%20Oanh%2C%20Th%E1%BA%A1nh%20M%E1%BB%B9%20T%C3%A2y%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh',
  },

  // lời nhắn của bạn. {guest} = tên khách trên link.
  // Để [] nếu không muốn có phần lời nhắn.
  message: [
    'Cảm ơn gia đình và bạn bè đã đồng hành cùng tui suốt 4 năm qua.',
    'Sự hiện diện của {guest} tại buổi lễ là niềm vinh hạnh của Atung.',
    'Mong là {guest} đến dự và cùng nhau chụp 1 tấm hình để lưu giữ kỷ niệm nghen!!! — Tuấn aka Atung',
  ],

  contacts: [
    { name: 'Tuấn', phone: '0788 713 056' },
    { name: 'Liên', phone: '0786 913 373' },
  ],

  // bãi giữ xe: { name, address, walk, mapUrl }. Để trống = ẩn phần bãi giữ xe
  parking: [],   // chưa có thông tin bãi giữ xe gần trường

  // ảnh tốt nghiệp, ví dụ 'images/anh-tot-nghiep.jpg'. Để trống = khung ảnh trống.
  photo: 'images/anh-tot-nghiep.jpg',

  // nhạc nền, ví dụ 'audio/nhac-nen.m4a'. Để trống = không có nhạc, ẩn nút [♪].
  music: '',

  // Google Form nhận xác nhận tham dự. Lấy từ "Lấy đường liên kết điền sẵn":
  //   action      = https://docs.google.com/forms/d/e/<ID>/formResponse
  //   nameEntry   = entry.<số> của câu "Tên"
  //   guestEntry  = entry.<số> của câu "Tên trên thiệp" (có thể để trống)
  //   answerEntry = entry.<số> của câu "Tham dự" (Có/Không) (có thể để trống)
  // Để trống action = chỉ hiện lời cảm ơn, không gửi đi đâu.
  // form "Tuấn mời lễ tốt nghiệp"
  rsvp: {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSdio1u4Iqg3BwPXqfV0OKF1gFjGnyLjnYbzy-rjiAc0pD9_zw/formResponse',
    nameEntry: 'entry.1644083795',    // "Tên"
    guestEntry: 'entry.1211237400',   // "Tên trên thiệp"
    answerEntry: 'entry.453776636',   // "Tham dự" (trắc nghiệm: Có / Không)
  },
};
