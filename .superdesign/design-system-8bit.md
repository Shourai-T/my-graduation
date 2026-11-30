# Design system — "8-bit game" graduation invitation (sketch)

## Product context
A one-page, mobile-first web invitation (390×844 phone first) to an IT graduate's graduation ceremony,
designed as a retro 8-bit video game. Guests open a personal link (`?to=<Tên>`) and become "Player 2".
The 4 levels of the game are NOT school memories — each level delivers one piece of ceremony information.
Background chiptune music starts on the first tap ("PRESS START"). RSVP is sent to a Google Form.
Audience: friends AND older relatives — the Vietnamese information must stay clearly readable; the game styling is decoration.
Original pixel art only — do not copy characters, sprites or logos from existing games.

## Content (placeholders the graduate will replace)
- Guest (from link): **Cả nhà** → shown as "PLAYER 2: CẢ NHÀ"
- Graduate / Player 1: **Nguyễn Anh Tuấn** — Kỹ sư Công nghệ Thông tin, khóa 2022–2026
- Ceremony: **16:00 · Thứ Bảy, 27/12/2026**
- Venue: **Hội trường A — 97 Võ Văn Tần, P. Xuân Hòa, TP.HCM**
- Contact: 0788 713 056 (Tuấn)
- Parking: 1) Bãi giữ xe gần Ngân hàng OCB — 123–127 Võ Văn Tần — đi bộ 1 phút;
  2) Bãi giữ xe Công viên Tao Đàn — Đường Trương Định — đi bộ 4 phút;
  3) Bãi giữ xe Cung VH Lao Động — 55B Nguyễn Thị Minh Khai — đi bộ 5 phút

## Page flow (one scrolling page = one game run)
0. **Title screen (first viewport)**: starry pixel night sky, big title "GRADUATION QUEST" in pixel font,
   subtitle "Lễ Tốt Nghiệp của Nguyễn Anh Tuấn", a pixel graduate sprite (cap + gown, original), "PLAYER 2: CẢ NHÀ",
   blinking **"▶ PRESS START"** button (tap = start + music). Small "© 2026 TUẤN GAMES".
1. **LEVEL 1 — THỜI GIAN**: HUD bar on top (LV 1/4, ★ score, ♥♥♥). A pixel clock-tower / calendar sprite.
   Dialogue box (classic RPG text box, white pixel border): "Hãy có mặt lúc **16:00 · Thứ Bảy 27/12/2026**".
   Countdown as a game timer: "TIME 27:06:59:34" (days:hours:min:sec).
2. **LEVEL 2 — ĐỊA ĐIỂM**: a small top-down pixel map with a path leading to a castle labelled "HỘI TRƯỜNG A";
   dialogue: "Đích đến: **97 Võ Văn Tần, P. Xuân Hòa, TP.HCM**"; pixel button "▶ CHỈ ĐƯỜNG".
3. **LEVEL 3 — BÃI GIỮ XE**: three "checkpoint" cards (pixel flag + coin), each: name, address, "đi bộ X phút",
   button "▶ BẢN ĐỒ". Label "Chọn điểm lưu xe (save point)".
4. **LEVEL 4 — BOSS: XÁC NHẬN THAM DỰ**: boss sprite is a friendly pixel "RSVP" monster/scroll;
   dialogue "Cả nhà có tham gia nhóm không?"; name field prefilled "Cả nhà"; two big pixel buttons
   **"▶ THAM GIA NHÓM"** (primary) and "BỎ QUA".
5. **Ending**: "ACHIEVEMENT UNLOCKED 🏆 Kỹ sư CNTT", "Hẹn gặp Cả nhà tại buổi lễ!", contact line, "THANKS FOR PLAYING".
- A small fixed sound toggle (pixel speaker icon) bottom-right.

## Visual language
- Palette (PICO-8 inspired, use ONLY these): night #1d2b53, plum #7e2553, deep green #008751, brown #ab5236,
  dark grey #5f574f, light grey #c2c3c7, white #fff1e8, red #ff004d, orange #ffa300, yellow #ffec27,
  green #00e436, blue #29adff, lavender #83769c, pink #ff77a8, peach #ffccaa. Page background #000000 / night.
- Fonts (Google Fonts): **"Press Start 2P"** ONLY for short ASCII game labels (GRADUATION QUEST, LEVEL 1/4, PRESS START,
  HUD, TIME, button arrows) — it has no Vietnamese glyphs. **All Vietnamese text** in **"Be Vietnam Pro"** 600/700
  (supports Vietnamese), sized ≥ 15px. No other fonts.
- Pixel look: hard edges, no gradients/blur, `image-rendering: pixelated`, borders 4px solid with stepped
  "pixel corner" (box-shadow technique), drop shadows as solid 4px offset blocks.
- Dialogue boxes: background #1d2b53, 4px white border, inner 2px dark border, ▼ blinking indicator.
- Buttons: chunky, 4px border, solid offset shadow, pressed state shifts 4px down.
- Motion: blinking (steps), sprite idle bob 2-frame, level cards slide in on scroll; scanline overlay at 6% opacity.
  Respect prefers-reduced-motion.
- Touch targets ≥ 48px. Readability first: Vietnamese info lines on solid dark boxes, never on busy pixel art.
