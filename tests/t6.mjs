// Idea 1 — code rain: Enter fills the screen with falling code that resolves into the guest's name, then the card prints
export default [
  {
    name: 'Enter starts a full-screen code rain that resolves into the guest name, then fades before printing',
    query: '?to=C%E1%BA%A3%20nh%C3%A0',
    expect: { shown: true, fullScreen: true, drawing: true, nameResolved: true, gone: true, printedAfter: true },
    code: async () => {
      document.getElementById('enterBtn').click();
      await sleep(150);
      const ov = document.getElementById('rain');
      const shown = !!ov && getComputedStyle(ov).display !== 'none' && parseFloat(getComputedStyle(ov).opacity) > 0.5;
      const r = ov ? ov.getBoundingClientRect() : {};
      const fullScreen = r.width >= innerWidth - 1 && r.height >= innerHeight - 1 && getComputedStyle(ov).position === 'fixed';
      const cv = ov && ov.querySelector('canvas');
      await sleep(400);
      // something has been drawn on the canvas (green characters)
      const px = cv ? cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data : [];
      let lit = 0; for (let i = 1; i < px.length; i += 4 * 37) if (px[i] > 120) lit++;
      const drawing = lit > 20;
      const firstSecBefore = document.getElementById('s-invite').classList.contains('printed');
      let nameResolved = false;
      for (let i = 0; i < 40 && !nameResolved; i++) { await sleep(100); nameResolved = document.getElementById('rainName')?.textContent === 'Mời Cả nhà'; }
      for (let i = 0; i < 40 && document.getElementById('rain') && getComputedStyle(document.getElementById('rain')).display !== 'none'; i++) await sleep(100);
      const gone = !document.getElementById('rain') || getComputedStyle(document.getElementById('rain')).display === 'none';
      await sleep(300);
      return { shown, fullScreen, drawing, nameResolved, gone, printedAfter: !firstSecBefore && document.getElementById('s-invite').classList.contains('printed') };
    },
  },
  {
    name: 'code rain is decorative: hidden from screen readers and from the tab order',
    expect: true,
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(100);
      const ov = document.getElementById('rain');
      return !!ov && ov.getAttribute('aria-hidden') === 'true' && !ov.querySelector('button, a, input');
    },
  },
  {
    name: 'reduced motion: no code rain, card prints straight away',
    reducedMotion: true,
    expect: { noRain: true, printed: true },
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(100);
      const ov = document.getElementById('rain');
      return { noRain: !ov || getComputedStyle(ov).display === 'none', printed: document.getElementById('s-exit').classList.contains('printed') };
    },
  },
];
