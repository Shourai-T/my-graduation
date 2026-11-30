// Countdown, RSVP to Google Form, music
const formSetup = `
  window.CONFIG.rsvp.action = 'https://docs.google.com/forms/d/e/TEST/formResponse';
  window.CONFIG.rsvp.nameEntry = 'entry.1';
  window.CONFIG.rsvp.guestEntry = 'entry.2';
  window.CONFIG.rsvp.answerEntry = 'entry.3';
`;
export default [
  {
    name: 'countdown shows days and hh:mm:ss and ticks',
    expect: { format: true, ticks: true },
    code: async () => {
      const a = document.getElementById('cdText').textContent;
      await sleep(1100);
      const b = document.getElementById('cdText').textContent;
      return { format: /^còn \d+ ngày \d{2}:\d{2}:\d{2}$/.test(a), ticks: a !== b };
    },
  },
  {
    name: 'after the ceremony time the countdown says it has happened',
    expect: true,
    code: async () => { window.CONFIG.ceremony.datetime = '2020-01-01T16:00:00+07:00'; window.tickCountdown(); return /Buổi lễ đã diễn ra/.test(document.getElementById('cdText').textContent); },
  },
  {
    name: 'RSVP Y posts name, guest and answer to the Google Form, then confirms and locks',
    query: '?to=Anh%20Tu%E1%BA%A5n',
    reducedMotion: true,
    expect: { url: true, name: true, guest: true, answer: true, noCors: true, result: true, locked: true },
    code: new Function(`return (async () => { ${formSetup}
      const calls = []; window.fetch = (url, opt) => { calls.push({ url, opt }); return Promise.resolve(new Response(null)); };
      document.getElementById('enterBtn').click(); await new Promise(r => setTimeout(r, 100));
      document.getElementById('rsvpName').value = 'Ngọc Hân';
      document.getElementById('rsvpYes').click(); await new Promise(r => setTimeout(r, 80));
      const c = calls[0] || { opt: {} }, b = new URLSearchParams(String(c.opt.body || ''));
      return { url: c.url === window.CONFIG.rsvp.action, name: b.get('entry.1') === 'Ngọc Hân', guest: b.get('entry.2') === 'Anh Tuấn',
        answer: b.get('entry.3') === 'Có', noCors: c.opt.mode === 'no-cors' && c.opt.method === 'POST',
        result: /Đã ghi nhận: Ngọc Hân sẽ tham dự/.test(document.getElementById('rsvpResult').textContent),
        locked: document.getElementById('rsvpYes').disabled && document.getElementById('rsvpNo').disabled };
    })()`),
  },
  {
    name: 'RSVP network error: retry message, buttons usable, second try succeeds',
    reducedMotion: true,
    expect: { err: true, usable: true, ok: true },
    code: new Function(`return (async () => { ${formSetup}
      let fail = true; window.fetch = () => fail ? Promise.reject(new TypeError('offline')) : Promise.resolve(new Response(null));
      document.getElementById('enterBtn').click(); await new Promise(r => setTimeout(r, 100));
      document.getElementById('rsvpName').value = 'Khách';   // no name in the link: the guest types one
      document.getElementById('rsvpNo').click(); await new Promise(r => setTimeout(r, 80));
      const err = getComputedStyle(document.getElementById('rsvpErr')).display !== 'none';
      const usable = !document.getElementById('rsvpNo').disabled;
      fail = false; document.getElementById('rsvpNo').click(); await new Promise(r => setTimeout(r, 80));
      return { err, usable, ok: /Cảm ơn/.test(document.getElementById('rsvpResult').textContent) && getComputedStyle(document.getElementById('rsvpErr')).display === 'none' };
    })()`),
  },
  {
    name: 'RSVP with no form configured: confirms locally, sends nothing; empty name blocked',
    reducedMotion: true,
    expect: { blocked: true, sent: 0, result: true },
    code: async () => {
      let sent = 0; window.fetch = () => { sent++; return Promise.resolve(new Response(null)); };
      window.CONFIG.rsvp.action = '';
      document.getElementById('enterBtn').click(); await sleep(100);
      const n = document.getElementById('rsvpName'); n.value = '  ';
      document.getElementById('rsvpYes').click(); await sleep(50);
      const blocked = !document.getElementById('rsvpResult').textContent.trim();
      n.value = 'Khách'; document.getElementById('rsvpYes').click(); await sleep(50);
      return { blocked, sent, result: /Khách sẽ tham dự/.test(document.getElementById('rsvpResult').textContent) };
    },
  },
  {
    name: 'music: Enter starts it, toggle pauses/resumes, label follows real state, pauses when hidden',
    reducedMotion: true,
    expect: { startOnEnter: true, offLabel: true, paused: true, onAgain: true, hiddenPause: true },
    code: async () => {
      const a = document.getElementById('bgm'), btn = document.getElementById('musicBtn');
      if (!a || !btn) return {};
      window.CONFIG.music = 'audio/test.m4a';   // no real file yet: the page reads this when playing
      a.play = function () { Object.defineProperty(a, 'paused', { value: false, configurable: true }); a.dispatchEvent(new Event('play')); return Promise.resolve(); };
      a.pause = function () { Object.defineProperty(a, 'paused', { value: true, configurable: true }); a.dispatchEvent(new Event('pause')); };
      Object.defineProperty(a, 'paused', { value: true, configurable: true });
      document.getElementById('enterBtn').click(); await sleep(60);
      const startOnEnter = !a.paused && /ON/.test(btn.textContent);
      btn.click(); await sleep(30);
      const offLabel = /OFF/.test(btn.textContent), paused = a.paused;
      btn.click(); await sleep(30);
      const onAgain = !a.paused;
      Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
      return { startOnEnter, offLabel, paused, onAgain, hiddenPause: a.paused };
    },
  },
  {
    name: 'no music file configured: no music button',
    expect: true,
    code: async () => !window.CONFIG.music ? getComputedStyle(document.getElementById('musicBtn')).display === 'none' : true,
  },
  {
    name: 'form without a "Tham dự" question: a decline is marked in the name so it never looks like a yes',
    reducedMotion: true,
    expect: { yes: 'Hân', no: 'Hân (không tham dự)' },
    code: async () => {
      Object.assign(window.CONFIG.rsvp, { action: 'https://docs.google.com/forms/d/e/TEST/formResponse', nameEntry: 'entry.1', guestEntry: 'entry.2', answerEntry: '' });
      const bodies = []; window.fetch = (u, o) => { bodies.push(new URLSearchParams(String(o.body))); return Promise.resolve(new Response(null)); };
      document.getElementById('enterBtn').click(); await sleep(100);
      const n = document.getElementById('rsvpName'), y = document.getElementById('rsvpYes'), no = document.getElementById('rsvpNo');
      n.value = 'Hân'; y.click(); await sleep(50);
      y.disabled = no.disabled = false; n.readOnly = false;     // second guest on the same page, for the test
      no.click(); await sleep(50);
      return { yes: bodies[0]?.get('entry.1'), no: bodies[1]?.get('entry.1') };
    },
  },
];
