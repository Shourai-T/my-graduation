# Design system — "macOS" graduation invitation (sketch)

## Product context
A one-page, mobile-first web invitation (390×844 phone first) to an IT graduate's graduation ceremony.
Guests open a personal link (`?to=<Tên>`); the page greets them by name, shows the ceremony details,
parking spots, plays background music after the first tap, and lets them confirm attendance (sent to a Google Form).
Audience: friends AND older relatives — every piece of information must be readable at a glance, in Vietnamese.
Concept: the invitation IS a macOS-like desktop. It is a playful nod to the graduate's IT major, not a real OS.
Do NOT use the Apple logo or real Apple trademarks/wordmarks; use a graduation-cap glyph in the menu bar instead.

## Content (placeholders the graduate will replace)
- Guest (from link): **Cả nhà**
- Graduate: **Nguyễn Anh Tuấn** — Kỹ sư Công nghệ Thông tin, khóa 2022–2026
- Ceremony: **16:00 · Thứ Bảy, 27/12/2026**
- Venue: **Hội trường A — 97 Võ Văn Tần, P. Xuân Hòa, TP.HCM**
- Contact: 0788 713 056 (Tuấn)
- Parking (3 spots, walking time to the hall):
  1. Bãi giữ xe gần Ngân hàng OCB — 123–127 Võ Văn Tần — đi bộ 1 phút
  2. Bãi giữ xe Công viên Tao Đàn — Đường Trương Định — đi bộ 4 phút
  3. Bãi giữ xe Cung VH Lao Động — 55B Nguyễn Thị Minh Khai — đi bộ 5 phút
- Background song: "You're On Your Own, Kid" (now-playing widget)

## Page flow (top to bottom, one scrolling page)
1. **Lock screen (first viewport)**: soft wallpaper, big clock (e.g. "16:00") and date, circular avatar with the guest's name
   "Cả nhà", one line "Bạn có một lời mời mới", and a frosted pill button **"Chạm để mở khoá"**. Tapping it = unlock
   (and is the tap that starts the music).
2. **Desktop**: thin translucent menu bar at top (cap glyph, "Thiệp mời", right side: wifi/battery icons + clock).
   Below, a vertical stack of macOS-style windows, each a section:
   - **"Thiệp mời" window** (Finder/Preview-like): graduate photo placeholder, "Trân trọng kính mời **Cả nhà**",
     "đến dự Lễ Tốt Nghiệp của **Nguyễn Anh Tuấn**", subtitle "Kỹ sư Công nghệ Thông tin".
   - **Calendar + countdown widgets** (side by side, rounded widgets): big date tile "27 · THG 12 · 16:00",
     and a countdown widget "Còn 27 ngày 06:59:34".
   - **"Bản đồ" window** (Maps-like): stylised map card with a pin for the hall + address, button "Chỉ đường ↗";
     under it a list "Bãi giữ xe" with the 3 spots as rows (number badge, name, address, "đi bộ X phút", "Bản đồ ↗").
   - **"Tin nhắn" window** (Messages-like) = RSVP: bubbles from Tuấn: "Cả nhà ơi, mọi người đến dự được không?" ;
     a text field prefilled "Cả nhà" and two reply buttons **"Có, mình sẽ đến 🎓"** (primary) and "Tiếc quá, không đến được".
   - **Now-playing widget**: album-art square, song title, play/pause.
   - Small footer line.
3. **Dock** fixed at the bottom of the screen (frosted, rounded): 5 app icons that jump to sections —
   Thiệp mời, Lịch, Bản đồ, Tin nhắn, Nhạc. A small dot under the active one.

## Visual language
- Wallpaper: macOS-Sonoma-like soft gradient waves — lavender #c9b8ff, periwinkle #8fb3ff, peach #ffc8b0, cream #fff4ea.
- Windows: light frosted glass — background rgba(255,255,255,0.72), backdrop-filter blur(24px) saturate(160%),
  border 1px solid rgba(255,255,255,0.6), radius 14px, shadow 0 20px 50px rgba(40,30,90,0.25).
- Window title bar: 36px, traffic-light dots (#ff5f57, #febc2e, #28c840, 12px) on the left, centered title 13px semibold.
- Widgets: radius 22px, same glass, 16px padding.
- Text: ink #1d1d1f, secondary #6e6e73. Accent (buttons, links, active): system blue #0a84ff; success green #30d158.
- Fonts (Google Fonts, must support Vietnamese): **"Be Vietnam Pro"** for all UI/body text (400/500/600/700);
  **"JetBrains Mono"** only for tiny technical labels (e.g. `~/thiep-moi`, version tags). No other fonts.
- Icons: simple rounded line icons; dock icons are rounded-square tiles (radius 12px) with soft gradients.
- Motion: windows ease in (cubic-bezier(0.2,0.8,0.2,1)), unlock = lock screen slides up and blurs out,
  dock icons gently bounce on tap. Respect prefers-reduced-motion.
- Touch targets ≥ 44px. Body text ≥ 15px. Contrast AA on glass.
