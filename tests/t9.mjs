// Review fixes: personal note, calendar, tappable phones, opening teaser, date/time lines, name size, parking, link preview
// calendar times: 13:00–16:00 Vietnam time = 06:00–09:00 UTC
export default [
  {
    name: 'personal note from config prints after the invitation, readable',
    reducedMotion: true,
    expect: { exists: true, after: true, lines: true, size: true },
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(100);
      const n = document.getElementById('s-note'), lines = window.CONFIG.message || [];
      if (!n) return {};
      return {
        exists: n.dataset.cmd === 'cat loi-nhan.txt',
        after: n.previousElementSibling?.id === 's-invite',
        lines: lines.length > 0 && lines.every(l => n.textContent.includes(l.replace('{guest}', 'Bạn'))),
        size: parseFloat(getComputedStyle(n.querySelector('.note')).fontSize) >= 15,
      };
    },
  },
  {
    name: 'no message in config: no note section',
    config: { message: [] },
    expect: true,
    code: async () => !document.getElementById('s-note'),
  },
  {
    name: 'time section: date and time on their own lines, plus Google Calendar and .ics buttons',
    reducedMotion: true,
    expect: { dateLine: true, timeLine: true, gcal: true, ics: true, taps: true },
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(100);
      const C = window.CONFIG.ceremony;
      const g = document.getElementById('calGoogle'), i = document.getElementById('calIcs');
      const u = g ? new URL(g.href) : null;
      let ics = '';
      if (i) ics = await (await fetch(i.href)).text();
      return {
        dateLine: document.getElementById('dateLine')?.textContent.trim() === C.dateLabel,
        timeLine: document.getElementById('timeLine')?.textContent.trim() === C.timeLabel,
        gcal: !!u && u.hostname === 'calendar.google.com' && u.searchParams.get('dates') === '20261227T060000Z/20261227T090000Z'
          && u.searchParams.get('location').includes(C.address) && g.target === '_blank',
        ics: !!i && i.getAttribute('download').endsWith('.ics') && /BEGIN:VEVENT/.test(ics) && ics.includes('DTSTART:20261227T060000Z') && ics.includes('DTEND:20261227T090000Z'),
        taps: !!g && !!i && g.offsetHeight >= 44 && i.offsetHeight >= 44,
      };
    },
  },
  {
    name: 'phone numbers are tap-to-call links',
    reducedMotion: true,
    expect: true,
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(100);
      const links = [...document.querySelectorAll('#contacts a[href^="tel:"]')];
      return links.length === window.CONFIG.contacts.length
        && links.every((a, k) => a.getAttribute('href') === 'tel:' + window.CONFIG.contacts[k].phone.replace(/\s/g, ''));
    },
  },
  {
    name: 'opening screen: teaser with date, time and place; boot block fills the screen; no ASCII cap doodle',
    expect: { teaser: true, centred: true, noDoodle: true },
    code: async () => {
      const t = document.getElementById('teaser')?.textContent || '';
      const boot = document.getElementById('boot').getBoundingClientRect();
      // centred: the boot block fills the screen under the 44px title bar
      return { teaser: /27\.12/.test(t) && /13:00/.test(t) && /UTH/.test(t), centred: boot.height >= innerHeight - 44 - 40, noDoodle: !document.querySelector('.doodle') };
    },
  },
  {
    name: 'graduate name is the largest line after the guest name',
    reducedMotion: true,
    expect: true,
    code: async () => {
      document.getElementById('enterBtn').click(); await sleep(100);
      const px = sel => parseFloat(getComputedStyle(document.querySelector(sel)).fontSize);
      return px('#s-invite .grad') >= 22 && px('#s-invite .grad') >= px('#s-place .big');
    },
  },
  {
    name: 'no parking spots in config: the parking section is left out',
    config: { parking: [] },
    expect: true,
    code: async () => !document.getElementById('s-parking'),
  },
  {
    name: 'link preview: Open Graph title, description and a 1200x630 image',
    expect: { title: true, desc: true, image: true },
    code: async () => {
      const m = p => document.querySelector(`meta[property="${p}"]`)?.content || '';
      const src = m('og:image');
      const img = new Image(); img.src = new URL(src, location.href).pathname.replace(/^\/my-graduation/, '');
      await new Promise(r => { img.onload = img.onerror = r; });
      return { title: /Tốt Nghiệp/.test(m('og:title')), desc: /27\/12/.test(m('og:description')) && /13:00/.test(m('og:description')),
        image: /^https:\/\//.test(src) && img.naturalWidth === 1200 && img.naturalHeight === 630 };
    },
  },
];
