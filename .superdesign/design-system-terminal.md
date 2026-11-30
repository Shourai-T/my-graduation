# Design system — "Terminal" graduation invitation (sketch)

## Product context
A one-page, mobile-first web invitation (390×844 phone first) to an IT graduate's graduation ceremony,
styled as a command-line terminal session. Guests open a personal link (`?to=<Tên>`); the terminal "runs"
`sudo graduate --guest "<Tên>"` and prints the invitation. Background music starts on the first tap ([ Enter ]).
RSVP is sent to a Google Form. Audience: friends AND older relatives — the commands are decoration;
every piece of Vietnamese information is printed as large, plain, readable output lines.

## Content (placeholders the graduate will replace)
- Guest (from link): **Cả nhà**
- Graduate: **Nguyễn Anh Tuấn** — Kỹ sư Công nghệ Thông tin, khóa 2022–2026
- Ceremony: **16:00 · Thứ Bảy, 27/12/2026**
- Venue: **Hội trường A — 97 Võ Văn Tần, P. Xuân Hòa, TP.HCM**
- Contact: 0788 713 056 (Tuấn)
- Parking: 1) Bãi giữ xe gần Ngân hàng OCB — 123–127 Võ Văn Tần — đi bộ 1 phút;
  2) Bãi giữ xe Công viên Tao Đàn — Đường Trương Định — đi bộ 4 phút;
  3) Bãi giữ xe Cung VH Lao Động — 55B Nguyễn Thị Minh Khai — đi bộ 5 phút

## Page flow (one scrolling page = one terminal session)
0. **Boot / first viewport**: a terminal window (title bar `tuan@graduation: ~`), a few boot lines
   (`Đang khởi động graduation.sh ...`, `[ OK ] Tải 4 năm đại học`, `[ OK ] Bảo vệ đồ án`), an ASCII-art banner
   "TOT NGHIEP 2026" (ASCII only), the prompt line `$ sudo graduate --guest "Cả nhà"` with a blinking block cursor,
   and a large button **"[ Enter ] Mở thiệp"** (tap = run + music).
1. **Output — lời mời**: `> Xác thực khách mời: Cả nhà ✓` then a highlighted box:
   "Trân trọng kính mời **Cả nhà** đến dự Lễ Tốt Nghiệp của **Nguyễn Anh Tuấn** — Kỹ sư Công nghệ Thông tin".
2. **`$ cat thoi-gian.txt`** → "16:00 · Thứ Bảy, 27/12/2026" big; then `$ uptime --until le-tot-nghiep` →
   countdown "còn 27 ngày 06:59:34" with a progress bar `[██████████░░░░] 72%`.
3. **`$ cat dia-diem.txt`** → venue lines + button `[ Mở Google Maps ↗ ]`.
4. **`$ ls ./bai-giu-xe/`** → 3 rows formatted like a file listing (index, name, address, `đi bộ X phút`),
   each with `[ Bản đồ ↗ ]`.
5. **`$ ./rsvp.sh`** → prompt "Bạn sẽ tham dự chứ? [Y/n]"; input field prefilled "Cả nhà";
   buttons **"[ Y ] Có, mình sẽ đến"** (primary) and "[ n ] Không đến được".
6. **`$ exit`** → "Hẹn gặp Cả nhà tại buổi lễ! ♥", contact line, `Process completed with exit code 0`.
- A small fixed sound toggle bottom-right styled as `[♪ ON]`.

## Visual language
- Background #0b0f14; terminal surface #0f1620 with 1px border #1f2a37, radius 12px, title bar #151e2a with
  three muted dots. Subtle scanline + faint glow; no neon overload.
- Colors (use ONLY these): green prompt #3fdc7a, amber highlight #ffb547, cyan for commands/links #5cc8ff,
  text #e6edf3, muted #8b98a5, error/accent red #ff6b6b, highlight box background #132235.
- Fonts (Google Fonts): **"JetBrains Mono"** (400/500/600/700) for EVERYTHING — commands, prompts, labels and every
  Vietnamese information line (it includes the Vietnamese glyph range). The graduate wants the whole card in a terminal font.
  No other fonts. Vietnamese info lines ≥ 16px; key facts (time, place, guest name) 20–26px, amber.
- Buttons: bracketed text buttons `[ ... ]`, 1px border, filled on primary (#3fdc7a with dark text), ≥ 48px tall.
- Motion: typewriter reveal of each command (steps), blinking cursor, sections print in as you scroll.
  Respect prefers-reduced-motion (print instantly).
