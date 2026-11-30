// Title banner: "graduation.sh" drawn in figlet-style ASCII art (_ / \ |), fitting the screen without wrapping
const fits = async () => {
  const pre = document.querySelector('#title .banner');
  if (!pre) return {};
  const title = document.getElementById('title').getBoundingClientRect(), r = pre.getBoundingClientRect();
  const lines = pre.textContent.split('\n');
  return {
    ascii: /\|___\//.test(pre.textContent) && /^[ _\/\\|()'`,.<>-]+$/.test(pre.textContent.replace(/\n/g, '')),
    oneLinePerRow: lines.length === 6 && Math.round(r.height / parseFloat(getComputedStyle(pre).lineHeight)) === 6,
    fits: pre.scrollWidth <= pre.clientWidth + 1 && r.right <= title.right + 1 && document.documentElement.scrollWidth <= innerWidth,
    readableSize: parseFloat(getComputedStyle(pre).fontSize) >= 8,
    label: document.getElementById('title').textContent.includes('graduation.sh v2026') && pre.getAttribute('aria-hidden') === 'true',
    version: /v2026/.test(document.querySelector('#title .ver')?.textContent ?? ''),
  };
};
const ok = { ascii: true, oneLinePerRow: true, fits: true, readableSize: true, label: true, version: true };
export default [
  { name: 'banner small phone', viewport: [360, 640], expect: ok, code: fits },
  { name: 'banner iPhone', viewport: [375, 812], expect: ok, code: fits },
  { name: 'banner large phone', viewport: [430, 932], expect: ok, code: fits },
  { name: 'banner desktop', viewport: [1440, 900], expect: ok, code: fits },
];
