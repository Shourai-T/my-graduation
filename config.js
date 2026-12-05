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
    timeLabel: '13:00',
    durationHours: 3,                         // độ dài sự kiện trong lịch (Google Calendar / .ics)
    countdownFrom: '2026-11-15T00:00:00+07:00', // mốc 0% của thanh tiến trình
    venue: 'Trường Đại học Giao thông Vận tải TP.HCM',
    venueShort: 'UTH',                        // tên ngắn cho dòng giới thiệu ở màn mở đầu
    address: '02 Võ Oanh, P. Thạnh Mỹ Tây, TP. Hồ Chí Minh',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng%20%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Giao%20th%C3%B4ng%20V%E1%BA%ADn%20t%E1%BA%A3i%20TP.HCM%2C%2002%20V%C3%B5%20Oanh%2C%20Th%E1%BA%A1nh%20M%E1%BB%B9%20T%C3%A2y%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh',
  },

  // lời nhắn của bạn (BẢN NHÁP do Claude soạn — sửa lại theo giọng của bạn). {guest} = tên khách trên link.
  // Để [] nếu không muốn có phần lời nhắn.
  message: [
    'Bốn năm ở UTH, mình viết không biết bao nhiêu dòng code — nhưng những dòng đáng nhớ nhất là do mọi người cùng viết với mình.',
    'Cảm ơn gia đình, thầy cô và bạn bè đã luôn ở đó, kể cả những đêm debug đến sáng.',
    'Ngày tốt nghiệp sẽ trọn vẹn hơn khi có {guest} ở bên. — Tuấn',
  ],

  contacts: [
    { name: 'Tuấn', phone: '0788 713 056' },
    { name: 'Liên', phone: '0786 913 373' },
  ],

  // bãi giữ xe: { name, address, walk, mapUrl }. Để trống = ẩn phần bãi giữ xe
  parking: [],   // chưa có thông tin bãi giữ xe gần trường

  // ảnh tốt nghiệp, ví dụ 'images/anh-tot-nghiep.jpg'. Để trống = khung ảnh trống.
  photo: 'images/anh-tot-nghiep.jpg',   // ảnh tạm (chưa phải ảnh mặc lễ phục)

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
