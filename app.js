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
    const li = document.createElement('li'); li.className = 'muted empty'; li.textContent = '(đang cập nhật)'; list.appendChild(li);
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

  $('contacts').textContent = 'Liên hệ: ' + (C.contacts || []).map(c => c.phone + ' (' + c.name + ')').join(' · ');

  if (C.photo) {
    const img = new Image(); img.alt = 'Ảnh tốt nghiệp của ' + C.graduate.name; img.decoding = 'async';
    img.onload = () => { const f = $('photoFrame'); f.textContent = ''; f.appendChild(img); };
    img.src = C.photo;
  }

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
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let opened = false;

  function follow(el) {
    const r = el.getBoundingClientRect();
    if (r.bottom > innerHeight - 70) scrollBy({ top: r.bottom - innerHeight + 90, behavior: reduced.matches ? 'auto' : 'smooth' });
  }

  async function printAll() {
    for (const sec of secs) {
      const t = sec.querySelector('.cmd-text'), cmd = sec.dataset.cmd;
      if (reduced.matches) { t.textContent = cmd; sec.classList.add('printed'); continue; }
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
      await sleep(320);
    }
  }

  function open() {
    if (opened) return;
    opened = true;
    $('enterBtn').style.display = 'none';
    const pc = document.querySelector('#prompt .cursor'); if (pc) pc.remove();
    playMusic();
    printAll();
  }
  $('enterBtn').addEventListener('click', open);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !opened && !(e.target.closest && e.target.closest('input, button, a'))) open();
  });

  /* ─── RSVP → Google Form ─── */
  const yes = $('rsvpYes'), no = $('rsvpNo'), nameEl = $('rsvpName'), result = $('rsvpResult'), err = $('rsvpErr');
  let sending = false;
  function answer(attend) {
    if (sending) return;
    const name = nameEl.value.trim();
    if (!name) { nameEl.classList.add('invalid'); nameEl.focus(); return; }
    nameEl.classList.remove('invalid');
    const done = () => {
      result.textContent = attend ? '> Đã ghi nhận: ' + name + ' sẽ tham dự ✓' : '> Đã ghi nhận. Cảm ơn ' + name + ' ♥';
      err.style.display = 'none';
      yes.disabled = no.disabled = true; nameEl.readOnly = true;
    };
    const R = C.rsvp || {};
    if (!R.action || !R.nameEntry) { done(); return; }
    const body = new URLSearchParams();
    // no "Tham dự" question in the form: mark a decline in the name so it can't be read as a yes
    body.set(R.nameEntry, !attend && !R.answerEntry ? name + ' (không tham dự)' : name);
    if (R.guestEntry) body.set(R.guestEntry, guest);
    if (R.answerEntry) body.set(R.answerEntry, attend ? 'Có' : 'Không');
    sending = true; yes.disabled = no.disabled = true; err.style.display = 'none';
    result.textContent = '> Đang gửi ...';
    // Google Forms has no CORS: the reply is opaque, so "no network error" counts as sent
    fetch(R.action, { method: 'POST', mode: 'no-cors', body: body })
      .then(done)
      .catch(() => { result.textContent = ''; err.style.display = 'block'; yes.disabled = no.disabled = false; })
      .finally(() => { sending = false; });
  }
  yes.addEventListener('click', () => answer(true));
  no.addEventListener('click', () => answer(false));
  nameEl.addEventListener('input', () => nameEl.classList.remove('invalid'));
})();
