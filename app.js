/* Terminal graduation invitation — all content comes from config.js (window.CONFIG). */
(function () {
  const C = window.CONFIG;
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);

  /* ─── content ─── */
  const guest = (() => {
    const raw = new URLSearchParams(location.search).get('to');
    const t = raw ? raw.trim().slice(0, 40) : '';
    return t || 'Bạn';
  })();
  document.querySelectorAll('[data-guest]').forEach(el => { el.textContent = guest; });
  document.querySelectorAll('[data-fill]').forEach(el => { const v = get(el.dataset.fill); if (v != null) el.textContent = v; });
  $('shellUser').textContent = C.shellUser || 'guest';
  document.title = 'Thiệp mời tốt nghiệp — ' + C.graduate.name;
  $('placeMap').href = C.ceremony.mapUrl;
  $('rsvpName').value = guest === 'Bạn' ? '' : guest;

  const list = $('parkingList');
  if (!C.parking || !C.parking.length) {
    $('s-parking').remove();   // no spots yet: leave the section out rather than show an unfinished one
  } else {
    C.parking.forEach(p => {
      const li = document.createElement('li');
      const n = document.createElement('p'); n.className = 'p-name'; n.textContent = p.name;
      const s = document.createElement('p'); s.className = 'p-sub'; s.textContent = p.address + ' — ' + p.walk;
      const a = document.createElement('a'); a.className = 'btn btn-link'; a.href = p.mapUrl; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = '[ Bản đồ ↗ ]';
      li.append(n, s, a); list.appendChild(li);
    });
  }

  // contacts: tap-to-call links
  const contacts = $('contacts'); contacts.textContent = 'Liên hệ:';
  (C.contacts || []).forEach(c => {
    const a = document.createElement('a'); a.className = 'btn btn-link'; a.href = 'tel:' + c.phone.replace(/\s/g, '');
    a.textContent = '[ Gọi ' + c.name + ' · ' + c.phone + ' ]';
    contacts.append(a);
  });

  // personal note from the graduate; {guest} becomes the guest's name
  if (!C.message || !C.message.length) $('s-note').remove();
  else C.message.forEach(line => {
    const p = document.createElement('p'); p.textContent = line.replace(/\{guest\}/g, guest); $('note').appendChild(p);
  });

  // ceremony time in Vietnam, whatever the visitor's timezone
  const start = new Date(C.ceremony.datetime), end = new Date(start.getTime() + (C.ceremony.durationHours || 3) * 36e5);
  const vn = new Date(start.getTime() + (7 * 60 + start.getTimezoneOffset()) * 6e4), p2 = n => String(n).padStart(2, '0');
  $('teaser').textContent = '> ' + p2(vn.getDate()) + '.' + p2(vn.getMonth() + 1) + ' · ' + p2(vn.getHours()) + ':' + p2(vn.getMinutes())
    + (C.ceremony.venueShort ? ' · ' + C.ceremony.venueShort : '');

  // add to calendar: Google Calendar link + an .ics file for phone calendars
  const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const title = 'Lễ Tốt Nghiệp — ' + C.graduate.name, where = C.ceremony.venue + ', ' + C.ceremony.address;
  const gcal = new URL('https://calendar.google.com/calendar/render');
  gcal.searchParams.set('action', 'TEMPLATE'); gcal.searchParams.set('text', title);
  gcal.searchParams.set('dates', utc(start) + '/' + utc(end)); gcal.searchParams.set('location', where);
  gcal.searchParams.set('details', 'Thiệp mời: ' + location.origin + location.pathname);
  $('calGoogle').href = gcal.toString();
  const esc = t => t.replace(/([,;\\])/g, '\\$1');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//graduation.sh//VI', 'BEGIN:VEVENT',
    'UID:' + utc(start) + '-graduation@' + (location.hostname || 'local'), 'DTSTAMP:' + utc(new Date()),
    'DTSTART:' + utc(start), 'DTEND:' + utc(end), 'SUMMARY:' + esc(title), 'LOCATION:' + esc(where),
    'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  $('calIcs').href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));

  /* photo: shown as ASCII art first, then decoded row by row into the real image (see decodePhoto) */
  let photoImg = null;
  const photoReady = new Promise(resolve => {
    if (!C.photo) { resolve(null); return; }
    const img = new Image(); img.alt = 'Ảnh tốt nghiệp của ' + C.graduate.name; img.decoding = 'async';
    img.onload = () => {
      const f = $('photoFrame'); f.textContent = ''; f.appendChild(img);
      if (!reduced.matches) img.style.clipPath = 'inset(0 0 100% 0)';
      photoImg = img; resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = C.photo;
  });

  /* ─── countdown ─── */
  window.tickCountdown = function () {
    const end = Date.parse(C.ceremony.datetime), now = Date.now();
    const left = end - now;
    if (left <= 0) {
      $('cdText').textContent = 'Buổi lễ đã diễn ra. Cảm ơn bạn đã ghé thăm ♥';
      $('cdBar').textContent = '[' + '█'.repeat(16) + ']'; $('cdPct').textContent = '100%';
      return;
    }
    const d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5), m = Math.floor(left % 36e5 / 6e4), s = Math.floor(left % 6e4 / 1e3);
    const pad = n => String(n).padStart(2, '0');
    $('cdText').textContent = 'còn ' + d + ' ngày ' + pad(h) + ':' + pad(m) + ':' + pad(s);
    const start = Date.parse(C.ceremony.countdownFrom || '') || end - 60 * 864e5;
    const pct = Math.max(0, Math.min(1, (now - start) / (end - start)));
    const filled = Math.round(pct * 16);
    $('cdBar').textContent = '[' + '█'.repeat(filled) + '░'.repeat(16 - filled) + ']';
    $('cdPct').textContent = Math.round(pct * 100) + '%';
  };
  window.tickCountdown();
  setInterval(() => window.tickCountdown(), 1000);

  /* ─── music ─── */
  const audio = $('bgm'), musicBtn = $('musicBtn');
  if (!C.music) document.documentElement.classList.add('no-music');
  let userOff = false, wasPlaying = false;
  const syncMusic = () => {
    const on = !audio.paused;
    musicBtn.setAttribute('aria-pressed', String(on));
    musicBtn.textContent = on ? '[♪ ON]' : '[♪ OFF]';
  };
  audio.addEventListener('play', syncMusic);
  audio.addEventListener('pause', syncMusic);
  function playMusic() {
    if (!C.music) return;
    if (!audio.getAttribute('src')) audio.src = C.music;
    audio.volume = 0.6;
    const p = audio.play();
    if (p && p.then) p.then(syncMusic, syncMusic); else syncMusic();
  }
  musicBtn.addEventListener('click', () => {
    if (audio.paused) { userOff = false; playMusic(); } else { userOff = true; audio.pause(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { wasPlaying = !audio.paused; if (wasPlaying) audio.pause(); }
    else if (wasPlaying && !userOff) { wasPlaying = false; playMusic(); }
  });

  /* ─── Enter: print the sections one by one ─── */
  const secs = [...document.querySelectorAll('#out .sec')];
  const SPEED = Math.min(1, Math.max(0.05, Number(C.speed) || 1));   // 1 = normal; tests lower it
  const sleep = ms => new Promise(r => setTimeout(r, ms * SPEED));
  let opened = false;

  function follow(el) {
    const r = el.getBoundingClientRect();
    if (r.bottom > innerHeight - 70) scrollBy({ top: r.bottom - innerHeight + 90, behavior: reduced.matches ? 'auto' : 'smooth' });
  }

  /* ─── idea 1: code rain that resolves into the guest's name ─── */
  function codeRain(name) {
    return new Promise(done => {
      const ov = document.createElement('div'); ov.id = 'rain'; ov.className = 'rain'; ov.setAttribute('aria-hidden', 'true');
      const cv = document.createElement('canvas'), label = document.createElement('div'); label.id = 'rainName'; label.className = 'rain-name';
      ov.append(cv, label); document.body.appendChild(ov);
      const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
      const FS = 15, cols = Math.ceil(W / FS), drops = Array.from({ length: cols }, () => Math.random() * H / FS * 0.6 - 8);
      const speed = Array.from({ length: cols }, () => 0.7 + Math.random() * 0.8);
      const CH = '01{}[]<>/\\;:=+-*#$%&abcdef0123456789';
      const rnd = () => CH[Math.floor(Math.random() * CH.length)];
      g.font = '600 ' + FS + 'px "JetBrains Mono", monospace'; g.textBaseline = 'top';
      label.style.fontSize = Math.min(46, (W - 48) / (Math.max(4, name.length) * 0.6)) + 'px';
      const RAIN = 2600 * SPEED, START = 700 * SPEED, STEP = Math.min(90, 900 / Math.max(1, name.length)) * SPEED;
      const t0 = performance.now();
      (function frame(now) {
        const t = now - t0;
        g.fillStyle = 'rgba(11, 15, 20, 0.16)'; g.fillRect(0, 0, W, H);
        for (let i = 0; i < cols; i++) {
          const y = drops[i] * FS;
          g.fillStyle = '#c9ffd9'; g.fillText(rnd(), i * FS, y);
          g.fillStyle = '#3fdc7a'; g.fillText(rnd(), i * FS, y - FS);
          drops[i] += speed[i];
          if (y > H && Math.random() > 0.95) drops[i] = -Math.random() * 10;
        }
        // the guest's name "decrypts": random characters settle into the real letters one by one
        if (t > START) {
          label.classList.add('on');
          label.textContent = [...name].map((c, i) => c === ' ' || t > START + 400 * SPEED + i * STEP ? c : rnd()).join('');
        }
        if (t < RAIN) requestAnimationFrame(frame);
        else {
          label.textContent = name;
          ov.classList.add('out');
          setTimeout(() => { ov.style.display = 'none'; ov.remove(); done(); }, 420);
        }
      })(t0);
    });
  }

  /* ─── idea 2: the photo appears as ASCII art, then decodes into the real image ─── */
  async function decodePhoto() {
    const img = await Promise.race([photoReady, sleep(3000).then(() => photoImg)]);
    if (!img) return;
    const frame = $('photoFrame'), status = $('decodeStatus');
    if (reduced.matches) { img.style.clipPath = 'none'; return; }
    const W = frame.clientWidth, H = frame.clientHeight;
    const COLS = 58, fs = W / (COLS * 0.6), ROWS = Math.floor(H / fs);
    // sample the photo like object-fit: cover into a COLS x ROWS grid of brightness values
    const c = document.createElement('canvas'); c.width = COLS; c.height = ROWS;
    const g = c.getContext('2d');
    const ir = img.naturalWidth / img.naturalHeight, fr = COLS * 0.6 / ROWS;
    let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
    if (ir > fr) { sw = sh * fr; sx = (img.naturalWidth - sw) / 2; } else { sh = sw / fr; sy = (img.naturalHeight - sh) / 2; }
    g.drawImage(img, sx, sy, sw, sh, 0, 0, COLS, ROWS);
    let text = '';
    try {
      const d = g.getImageData(0, 0, COLS, ROWS).data, RAMP = ' .:-=+*#%@';
      const lum = new Float32Array(COLS * ROWS);
      for (let i = 0; i < lum.length; i++) lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
      // stretch contrast between the 2nd and 98th percentile, so dark (night) photos still read clearly
      const sorted = Float32Array.from(lum).sort();
      const lo = sorted[Math.floor(sorted.length * 0.02)], hi = sorted[Math.floor(sorted.length * 0.98)];
      const span = Math.max(0.04, hi - lo);
      for (let y = 0; y < ROWS; y++) {
        let line = '';
        for (let x = 0; x < COLS; x++) {
          const v = Math.min(1, Math.max(0, (lum[y * COLS + x] - lo) / span));
          line += RAMP[Math.min(RAMP.length - 1, Math.floor(Math.pow(v, 0.8) * RAMP.length))];
        }
        text += line + '\n';
      }
    } catch (e) { img.style.clipPath = 'none'; return; }   // pixels not readable (other host): just show the photo
    const pre = document.createElement('pre'); pre.id = 'asciiPhoto'; pre.className = 'ascii-photo'; pre.setAttribute('aria-hidden', 'true');
    pre.style.fontSize = fs + 'px'; pre.textContent = text;
    frame.insertBefore(pre, img);
    status.hidden = false; status.textContent = '> decoding... 0%';
    await sleep(900);
    const DUR = 1900 * SPEED, t0 = performance.now();
    await new Promise(res => (function step(now) {
      const p = Math.min(1, (now - t0) / DUR), rows = Math.floor(p * ROWS);
      img.style.clipPath = 'inset(0 0 ' + ((1 - rows / ROWS) * 100).toFixed(2) + '% 0)';
      status.textContent = '> decoding... ' + Math.round(p * 100) + '%';
      if (p < 1) requestAnimationFrame(step); else res();
    })(t0));
    img.style.clipPath = 'none';
    status.textContent = '> decoding... 100% ✓';
  }

  async function printAll() {
    for (const sec of secs) {
      const t = sec.querySelector('.cmd-text'), cmd = sec.dataset.cmd;
      if (reduced.matches) { t.textContent = cmd; sec.classList.add('printed'); if (sec.id === 's-photo') decodePhoto(); continue; }
      t.textContent = '';
      sec.classList.add('typing', 'printed');
      const cur = document.createElement('span'); cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
      t.after(cur);
      follow(sec);
      for (const ch of cmd) { t.textContent += ch; await sleep(32); }
      await sleep(180);
      cur.remove();
      sec.classList.remove('typing');
      await sleep(60);
      follow(sec);
      if (sec.id === 's-photo') await decodePhoto();
      await sleep(320);
    }
  }

  function open() {
    if (opened) return;
    opened = true;
    document.documentElement.classList.add('opened');
    $('enterBtn').style.display = 'none';
    const pc = document.querySelector('#prompt .cursor'); if (pc) pc.remove();
    playMusic();
    if (reduced.matches) printAll();
    else codeRain(guest).then(printAll);
  }
  $('enterBtn').addEventListener('click', open);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !opened && !(e.target.closest && e.target.closest('input, button, a'))) open();
  });

  /* ─── RSVP → Google Form, shown as a CI/CD pipeline ─── */
  const yes = $('rsvpYes'), no = $('rsvpNo'), nameEl = $('rsvpName'), result = $('rsvpResult'), err = $('rsvpErr'), pipe = $('pipeline');
  let sending = false;
  const SPIN = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';
  const when = (() => {
    const d = new Date(C.ceremony.datetime), p2 = n => String(n).padStart(2, '0');
    // show the ceremony's own Vietnam time, whatever the visitor's timezone
    const v = new Date(d.getTime() + (7 * 60 + d.getTimezoneOffset()) * 6e4);
    return { day: p2(v.getDate()) + '/' + p2(v.getMonth() + 1), time: p2(v.getHours()) + ':' + p2(v.getMinutes()) };
  })();

  function addStep(label) {
    const el = document.createElement('p'); el.className = 'step run';
    const icon = document.createElement('span'); icon.className = 'st-icon'; icon.textContent = SPIN[0];
    const lab = document.createElement('span'); lab.className = 'st-label'; lab.textContent = label;
    const dots = document.createElement('span'); dots.className = 'st-dots'; dots.setAttribute('aria-hidden', 'true'); dots.textContent = '.'.repeat(60);
    const val = document.createElement('span'); val.className = 'st-val';
    el.append(icon, lab, dots, val); pipe.appendChild(el);
    let k = 0; const timer = reduced.matches ? 0 : setInterval(() => { icon.textContent = SPIN[++k % SPIN.length]; }, 80);
    const end = (cls, mark, v) => { clearInterval(timer); el.classList.remove('run'); el.classList.add(cls); icon.textContent = mark; val.textContent = v; };
    if (!reduced.matches) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return { ok: v => end('ok', '✓', v), fail: v => end('fail', '✗', v), warn: v => end('warn', '!', v) };
  }
  function line(cls, text) {
    const el = document.createElement('p'); el.className = cls; el.textContent = text; pipe.appendChild(el);
    if (!reduced.matches) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return el;
  }

  function send(attend, name) {
    const R = C.rsvp || {};
    if (!R.action || !R.nameEntry) return Promise.resolve();   // no form configured: confirm locally
    const body = new URLSearchParams();
    // no "Tham dự" question in the form: mark a decline in the name so it can't be read as a yes
    body.set(R.nameEntry, !attend && !R.answerEntry ? name + ' (không tham dự)' : name);
    if (R.guestEntry) body.set(R.guestEntry, guest);
    if (R.answerEntry) body.set(R.answerEntry, attend ? 'Có' : 'Không');
    // Google Forms has no CORS: the reply is opaque, so "no network error" counts as sent
    return fetch(R.action, { method: 'POST', mode: 'no-cors', body: body });
  }

  async function answer(attend) {
    if (sending) return;
    const name = nameEl.value.trim();
    if (!name) { nameEl.classList.add('invalid'); nameEl.focus(); return; }
    nameEl.classList.remove('invalid');
    sending = true; yes.disabled = no.disabled = true; err.style.display = 'none'; result.textContent = '';
    const wait = ms => reduced.matches ? Promise.resolve() : sleep(ms);
    pipe.textContent = ''; pipe.hidden = false;
    line('pl-cmd', '$ ./rsvp.sh ' + (attend ? '--yes' : '--no'));

    const s1 = addStep('kiểm tra tên khách'); await wait(380); s1.ok(name);
    const s2 = addStep('gửi xác nhận');
    try { await Promise.all([send(attend, name), wait(450)]); }
    catch (e) {
      s2.fail('LỖI MẠNG');
      err.style.display = 'block'; yes.disabled = no.disabled = false; sending = false;
      return;
    }
    s2.ok('OK');

    if (attend) {
      const s3 = addStep('đặt chỗ ở buổi lễ'); await wait(420); s3.ok('OK');
      const s4 = addStep('deploy: ' + name + ' → ' + when.day); await wait(520); s4.ok(when.time);
      await wait(150);
      line('build-ok', 'BUILD SUCCESSFUL 🎉');
      if (!reduced.matches) codeConfetti(yes);
      result.textContent = '> Đã ghi nhận: ' + name + ' sẽ tham dự ✓';
    } else {
      const s3 = addStep('deploy: ' + name + ' → ' + when.day); await wait(420); s3.warn('huỷ');
      line('build-cancel', '⚠ deploy bị huỷ: hẹn gặp ' + name + ' dịp khác ♥');
      result.textContent = '> Đã ghi nhận. Cảm ơn ' + name + ' ♥';
    }
    nameEl.readOnly = true; sending = false;
  }

  /* code confetti: brackets, semicolons and bits burst out of the button */
  function codeConfetti(fromEl) {
    const cv = document.createElement('canvas'); cv.id = 'codeConfetti'; cv.className = 'code-confetti'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
    const r = fromEl.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    const CH = ['{', '}', '[', ']', '<', '/', '>', ';', '0', '1', '=>', '()', '#', '$', '*', '&&'];
    const COL = ['#3fdc7a', '#ffb547', '#5cc8ff', '#ff6b6b', '#e6edf3'];
    const parts = Array.from({ length: 110 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3, v = 5 + Math.random() * 9;
      return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
        s: 12 + Math.random() * 10, c: CH[Math.floor(Math.random() * CH.length)], col: COL[Math.floor(Math.random() * COL.length)] };
    });
    const DUR = 2300, t0 = performance.now();
    (function frame(now) {
      const t = now - t0, fade = Math.max(0, Math.min(1, (DUR - t) / 500));
      g.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.globalAlpha = fade; g.translate(p.x, p.y); g.rotate(p.r);
        g.font = '700 ' + p.s + 'px "JetBrains Mono", monospace'; g.fillStyle = p.col; g.fillText(p.c, 0, 0); g.restore();
      }
      if (t < DUR) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }
  yes.addEventListener('click', () => answer(true));
  no.addEventListener('click', () => answer(false));
  nameEl.addEventListener('input', () => nameEl.classList.remove('invalid'));
})();
