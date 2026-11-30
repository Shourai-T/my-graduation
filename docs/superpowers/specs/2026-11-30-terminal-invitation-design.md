# Terminal graduation invitation — design (short)

## Intent
A web invitation to an IT graduate's own graduation, with personality from the IT major: the card is a
terminal session. Built from the approved Superdesign sketch "Ý tưởng 1 – Terminal" (v3, all text in JetBrains Mono).
Sent to each guest as a personal link `?to=<Tên>`.

## Goals
- Same proven features as the first invitation (graduation repo): personal guest name from the link,
  RSVP sent to a Google Form, background music, live countdown, venue + parking map links, phone-first.
- One tap on `[ Enter ] Mở thiệp` both "runs" the invitation and starts the music (fixes the first invitation's
  "scrolling does not start the music" problem).
- Readable for older relatives: commands are decoration, information lines are large.

## Non-goals / anti-goals
- No build tools or frameworks; no backend. A failed RSVP must never look like it succeeded.
- Not a real shell: guests never have to type.

## Approaches considered
1. **Terminal (chosen by the graduate)** — most "IT"; risk of being hard to read, handled by big info lines.
2. macOS desktop — prettiest, but closer to a generic theme.
3. 8-bit game — most playful, most asset work (pixel art).

## Decisions
- Static site in `my-graduation`: `index.html`, `style.css`, `app.js`, and **`config.js` holding all content**
  (graduate, ceremony time/place, contacts, parking, photo, music file, Google Form ids), so the card can be
  re-used by editing one file. (Builder's call, from the earlier finding that hard-coded content blocks reuse.)
- Font: JetBrains Mono for everything (Google Fonts, has Vietnamese glyphs).
- Colours from `.superdesign/design-system-terminal.md`.
- Before Enter: boot lines, title, prompt, Enter button. After Enter: sections print in order with a typewriter
  command line + fade-in output, auto-scrolling; instant when reduced motion is on. Without JavaScript every
  section is simply shown.
- Page scrolls normally; the title bar is sticky.
- RSVP: Y/n buttons; POST (no-cors) to the configured Google Form, then a confirmation line; network error keeps
  the buttons with a retry message; if no form is configured, only the local confirmation shows.
- Music: plays from Enter; `[♪ ON]/[♪ OFF]` toggle; pauses while the tab is hidden; hidden when no music file.
- Countdown: live, to the ceremony time; after it passes, "Buổi lễ đã diễn ra".
- Tests: headless Chrome runner (copied from the first invitation), test-first.

## Left open (content the graduate will send)
Real name/school/major, date/time, venue, contacts, parking spots, photo, Google Form link, music file.
Until then `config.js` holds clearly marked placeholders; RSVP and music stay off.
