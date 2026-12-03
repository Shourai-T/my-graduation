// Idea: RSVP "Có" runs a CI/CD-style pipeline that ends in BUILD SUCCESSFUL + code confetti
const setup = `
  Object.assign(window.CONFIG.rsvp, { action: 'https://docs.google.com/forms/d/e/TEST/formResponse', nameEntry: 'entry.1', guestEntry: 'entry.2', answerEntry: 'entry.3' });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const openCard = async () => { document.getElementById('enterBtn').click(); const s = document.getElementById('s-rsvp');
    for (let i = 0; i < 300 && !(s.classList.contains('printed') && !s.classList.contains('typing')); i++) await sleep(100); };
  const steps = () => [...document.querySelectorAll('#pipeline .step')];
`;
export default [
  {
    name: 'Có: steps print one by one with ✓, deploy line names the guest, BUILD SUCCESSFUL, confetti bursts then clears',
    query: '?to=C%E1%BA%A3%20nh%C3%A0',
    config: { speed: 0.1 },
    expect: { progressive: true, allOk: true, deploy: true, banner: true, confetti: true, confettiGone: true, result: true, locked: true },
    code: new Function(`return (async () => { ${setup}
      window.fetch = () => new Promise(r => setTimeout(() => r(new Response(null)), 300));
      await openCard();
      document.getElementById('rsvpYes').click();
      await sleep(15);
      const early = steps().length, earlyOk = steps().filter(s => s.classList.contains('ok')).length;
      let cv = null;
      for (let i = 0; i < 60 && !(cv = document.getElementById('codeConfetti')); i++) await sleep(100);
      const all = steps();
      const banner = /BUILD SUCCESSFUL/.test(document.getElementById('pipeline').textContent);
      const pe = cv ? getComputedStyle(cv).pointerEvents : '';   // read while it is still on screen
      let lit = 0;
      if (cv) { await sleep(250); const px = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 3; i < px.length; i += 4 * 3) if (px[i] > 0) lit++; }
      for (let i = 0; i < 50 && document.getElementById('codeConfetti'); i++) await sleep(100);
      return {
        progressive: early >= 1 && earlyOk < 4,
        allOk: all.length === 4 && all.every(s => s.classList.contains('ok') && s.textContent.includes('✓')),
        deploy: all[3] && all[3].textContent.includes('Cả nhà') && all[3].textContent.includes('13:00'),
        banner,
        confetti: !!cv && lit > 15 && cv.getAttribute('aria-hidden') === 'true' && pe === 'none',
        confettiGone: !document.getElementById('codeConfetti'),
        result: /Đã ghi nhận: Cả nhà sẽ tham dự/.test(document.getElementById('rsvpResult').textContent),
        locked: document.getElementById('rsvpYes').disabled,
      };
    })()`),
  },
  {
    name: 'network error: the send step fails with ✗, no BUILD SUCCESSFUL, no confetti, buttons usable again',
    config: { speed: 0.1 },
    expect: { failed: true, noBanner: true, noConfetti: true, err: true, usable: true },
    code: new Function(`return (async () => { ${setup}
      window.fetch = () => Promise.reject(new TypeError('offline'));
      await openCard();
      document.getElementById('rsvpName').value = 'Khách';
      document.getElementById('rsvpYes').click();
      await sleep(800);
      const s = steps();
      return {
        failed: s.some(x => x.classList.contains('fail') && x.textContent.includes('✗')),
        noBanner: !/BUILD SUCCESSFUL/.test(document.getElementById('pipeline').textContent),
        noConfetti: !document.getElementById('codeConfetti'),
        err: getComputedStyle(document.getElementById('rsvpErr')).display !== 'none',
        usable: !document.getElementById('rsvpYes').disabled,
      };
    })()`),
  },
  {
    name: 'Không: a short pipeline that cancels the deploy kindly — no success banner, no confetti',
    config: { speed: 0.1 },
    expect: { cancelled: true, noBanner: true, noConfetti: true, result: true },
    code: new Function(`return (async () => { ${setup}
      window.fetch = () => Promise.resolve(new Response(null));
      await openCard();
      document.getElementById('rsvpName').value = 'Khách';
      document.getElementById('rsvpNo').click();
      await sleep(800);
      const t = document.getElementById('pipeline').textContent;
      return { cancelled: /deploy bị huỷ/.test(t), noBanner: !/BUILD SUCCESSFUL/.test(t), noConfetti: !document.getElementById('codeConfetti'),
        result: /Cảm ơn Khách/.test(document.getElementById('rsvpResult').textContent) };
    })()`),
  },
  {
    name: 'reduced motion: pipeline shows complete at once, banner shown, no confetti',
    reducedMotion: true,
    expect: { allOk: 4, banner: true, noConfetti: true },
    code: new Function(`return (async () => { ${setup}
      window.fetch = () => Promise.resolve(new Response(null));
      document.getElementById('enterBtn').click(); await sleep(100);
      document.getElementById('rsvpName').value = 'Khách';
      document.getElementById('rsvpYes').click(); await sleep(150);
      return { allOk: steps().filter(s => s.classList.contains('ok')).length, banner: /BUILD SUCCESSFUL/.test(document.getElementById('pipeline').textContent),
        noConfetti: !document.getElementById('codeConfetti') };
    })()`),
  },
];
