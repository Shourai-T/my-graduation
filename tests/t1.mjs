// Opening: boot screen + Enter; Enter prints every section in order; no-JS shows everything
export default [
  {
    name: 'before Enter: boot lines, title, prompt and Enter button visible; sections hidden',
    expect: { boot: true, title: true, enter: true, hidden: true },
    code: async () => {
      const vis = el => !!el && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().height > 0;
      return {
        boot: vis(document.getElementById('boot')),
        title: /Lễ Tốt Nghiệp/.test(document.getElementById('title')?.textContent ?? ''),
        enter: vis(document.getElementById('enterBtn')) && document.getElementById('enterBtn').offsetHeight >= 48,
        hidden: [...document.querySelectorAll('#out .sec')].length >= 7 && [...document.querySelectorAll('#out .sec')].every(s => !vis(s)),
      };
    },
  },
  {
    name: 'Enter (reduced motion): button goes away, every section prints instantly in order',
    reducedMotion: true,
    expect: { order: true, allShown: true, btnGone: true, cmdsTyped: true },
    code: async () => {
      document.getElementById('enterBtn').click();
      await sleep(150);
      const secs = [...document.querySelectorAll('#out .sec')];
      return {
        // the note and parking sections only exist when config.js has a message / parking spots
        order: secs.map(s => s.id).join() === ['s-invite', ...(window.CONFIG.message?.length ? ['s-note'] : []), 's-photo', 's-time', 's-uptime', 's-place',
          ...(window.CONFIG.parking.length ? ['s-parking'] : []), 's-rsvp', 's-exit'].join(),
        allShown: secs.every(s => getComputedStyle(s).display !== 'none' && s.classList.contains('printed')),
        btnGone: getComputedStyle(document.getElementById('enterBtn')).display === 'none',
        cmdsTyped: secs.every(s => s.querySelector('.cmd-text').textContent === s.dataset.cmd),
      };
    },
  },
  {
    name: 'Enter with motion: commands type out one by one and everything is printed within 25s (incl. code rain)',
    expect: { midway: true, done: true },
    code: async () => {
      document.getElementById('enterBtn').click();
      await sleep(3400);   // after the code rain
      const secs = [...document.querySelectorAll('#out .sec')];
      const midway = !secs.at(-1).classList.contains('printed');
      const fin = s => s.classList.contains('printed') && !s.classList.contains('typing');
      for (let i = 0; i < 250 && !secs.every(fin); i++) await sleep(100);
      return { midway, done: secs.every(s => fin(s) && s.querySelector('.cmd-text').textContent === s.dataset.cmd) };
    },
  },
  {
    name: 'keyboard Enter also opens the card',
    reducedMotion: true,
    expect: true,
    code: async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      await sleep(150);
      return document.getElementById('s-exit').classList.contains('printed');
    },
  },
  {
    name: 'without JavaScript every section is readable',
    noJS: true,
    expect: true,
    code: async () => [...document.querySelectorAll('#out .sec')].length >= 8
      && [...document.querySelectorAll('#out .sec')].every(s => getComputedStyle(s).display !== 'none'),
  },
];
