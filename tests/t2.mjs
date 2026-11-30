// Content: guest name from the link, everything else from config.js
export default [
  {
    name: 'guest from ?to= fills the prompt, invite line and RSVP name',
    query: '?to=C%E1%BA%A3%20nh%C3%A0',
    expect: { prompt: true, invite: true, rsvp: 'Cả nhà' },
    code: async () => ({
      prompt: document.getElementById('prompt').textContent.includes('--guest "Cả nhà"'),
      invite: document.getElementById('inviteGuest').textContent === 'Cả nhà',
      rsvp: document.getElementById('rsvpName').value,
    }),
  },
  {
    name: 'no name in the link: "Bạn"; markup in the link is text; long names capped at 40',
    query: '?to=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E' + 'x'.repeat(60),
    expect: { noImg: true, capped: true },
    code: async () => {
      const g = document.getElementById('inviteGuest');
      return { noImg: !document.querySelector('#out img[src="x"]') && g.textContent.startsWith('<img'), capped: g.textContent.length === 40 };
    },
  },
  {
    name: 'default guest is "Bạn"',
    expect: 'Bạn',
    code: async () => document.getElementById('inviteGuest').textContent,
  },
  {
    name: 'graduate, time, venue, parking and contact come from CONFIG',
    reducedMotion: true,
    expect: { grad: true, time: true, place: true, parking: true, contact: true, title: true },
    code: async () => {
      const C = window.CONFIG, t = id => document.getElementById(id).textContent.replace(/\s+/g, ' ');
      const rows = [...document.querySelectorAll('#parkingList li')];
      return {
        grad: t('s-invite').includes(C.graduate.name) && t('s-invite').includes(C.graduate.major),
        time: t('s-time').includes(C.ceremony.timeLabel),
        place: t('s-place').includes(C.ceremony.venue) && t('s-place').includes(C.ceremony.address)
          && document.querySelector('#s-place a').href === C.ceremony.mapUrl,
        parking: !C.parking.length ? rows.length === 1 && /đang cập nhật/.test(rows[0].textContent) && !rows[0].querySelector('a') : rows.length === C.parking.length && rows.every((r, i) => r.textContent.includes(C.parking[i].name)
          && r.querySelector('a').href === C.parking[i].mapUrl && r.querySelector('a').target === '_blank'
          && r.querySelector('a').rel.includes('noopener')),
        contact: C.contacts.every(c => t('s-exit').includes(c.phone)),
        title: document.title.includes(C.graduate.name),
      };
    },
  },
];
