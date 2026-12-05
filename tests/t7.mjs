// Idea 2 — the graduation photo first appears as ASCII art, then decodes row by row into the real photo
const PHOTO = { photo: 'tests/fixtures/portrait.jpg' };
export default [
  {
    name: 'with a photo: ASCII art of it shows first (fits the frame), then decodes to the full photo with a progress line',
    config: PHOTO,
    expect: { ascii: true, fits: true, progress: true, decoded: true, done: true },
    code: async () => {
      document.getElementById('enterBtn').click();
      const sec = document.getElementById('s-photo');
      for (let i = 0; i < 120 && !(sec.classList.contains('printed') && !sec.classList.contains('typing')); i++) await sleep(100);
      await sleep(200);
      const pre = document.getElementById('asciiPhoto'), frame = document.getElementById('photoFrame');
      const lines = pre ? pre.textContent.split('\n').filter(Boolean) : [];
      const ascii = lines.length >= 20 && lines.every(l => /^[ .:\-=+*#%@]+$/.test(l)) && new Set(pre.textContent).size >= 5;
      const fits = !!pre && pre.scrollWidth <= frame.clientWidth + 1 && pre.getBoundingClientRect().right <= frame.getBoundingClientRect().right + 1;
      let sawProgress = false;
      for (let i = 0; i < 60; i++) {
        const t = document.getElementById('decodeStatus')?.textContent || '';
        if (/decoding\.\.\. ([1-9]\d?)%/.test(t)) sawProgress = true;
        if (/100%/.test(t)) break;
        await sleep(100);
      }
      await sleep(300);
      const img = frame.querySelector('img');
      const clip = img ? getComputedStyle(img).clipPath : '';
      return { ascii, fits, progress: sawProgress, decoded: !!img && img.naturalWidth > 0 && (clip === 'none' || /inset\(0(px)?\)|inset\(0px 0px 0px 0px\)|inset\(0% 0% 0% 0%\)/.test(clip)),
        done: /100%/.test(document.getElementById('decodeStatus').textContent) };
    },
  },
  {
    name: 'reduced motion with a photo: the real photo shows directly, no ASCII step',
    config: PHOTO,
    reducedMotion: true,
    expect: { img: true, noAscii: true },
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(400);
      const img = document.querySelector('#photoFrame img'), pre = document.getElementById('asciiPhoto');
      return { img: !!img && img.naturalWidth > 0 && getComputedStyle(img).clipPath === 'none', noAscii: !pre || getComputedStyle(pre).display === 'none' };
    },
  },
  {
    name: 'no photo configured: empty frame placeholder, no ASCII, no status line',
    reducedMotion: true,
    config: { photo: '' },
    expect: { placeholder: true, noAscii: true },
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(200);
      return { placeholder: /\[ ảnh \]/.test(document.getElementById('photoFrame').textContent), noAscii: !document.getElementById('asciiPhoto') || !document.getElementById('asciiPhoto').textContent };
    },
  },
  {
    name: 'a dark photo (night shot) still gives a clear ASCII figure: contrast is stretched',
    config: { photo: 'tests/fixtures/portrait-dark.jpg', speed: 0.3 },
    expect: { levels: true, filled: true },
    code: async () => {
      document.getElementById('enterBtn').click();
      let pre = null;
      for (let i = 0; i < 200 && !(pre = document.getElementById('asciiPhoto')); i++) await sleep(50);
      if (!pre) return {};
      const t = pre.textContent.replace(/\n/g, '');
      const ink = [...t].filter(c => c !== ' ').length / t.length;
      return { levels: new Set(t).size >= 7, filled: ink > 0.35 };
    },
  },
];
