// Phone layout, terminal font, readability
const layout = async () => {
  document.getElementById('enterBtn').click(); await sleep(150);
  const fonts = [...new Set([...document.querySelectorAll('body *')].filter(e => e.textContent.trim()).map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g, '').trim()))];
  const bar = document.getElementById('titlebar');
  scrollTo(0, 600); await sleep(50);
  const taps = [...document.querySelectorAll('#out a, #out button')].filter(e => e.offsetParent).every(e => e.offsetHeight >= 44);
  return {
    noOverflow: document.documentElement.scrollWidth <= innerWidth,
    pageScrolls: document.documentElement.scrollHeight > innerHeight * 2 && scrollY > 0,
    sticky: Math.abs(bar.getBoundingClientRect().top) < 1,
    fonts,
    infoSize: parseFloat(getComputedStyle(document.getElementById('inviteGuest')).fontSize) >= 20
      && parseFloat(getComputedStyle(document.querySelector('#s-time .big')).fontSize) >= 20,
    taps,
  };
};
const ok = { noOverflow: true, pageScrolls: true, sticky: true, fonts: ['JetBrains Mono'], infoSize: true, taps: true };
export default [
  { name: 'layout small phone', viewport: [360, 640], reducedMotion: true, expect: ok, code: layout },
  { name: 'layout iPhone', viewport: [375, 812], reducedMotion: true, expect: ok, code: layout },
  { name: 'layout large phone', viewport: [430, 932], reducedMotion: true, expect: ok, code: layout },
  {
    name: 'desktop: terminal column capped at 640px and centred',
    viewport: [1440, 900], reducedMotion: true,
    expect: true,
    code: async () => { const r = document.getElementById('term').getBoundingClientRect(); return r.width <= 640 && Math.abs(r.left + r.width / 2 - innerWidth / 2) < 2; },
  },
  {
    name: 'JetBrains Mono renders Vietnamese (font loaded for the Vietnamese range)',
    expect: true,
    code: async () => document.fonts.check('16px "JetBrains Mono"', 'Lễ Tốt Nghiệp ạộữ'),
  },
];
