export const EMAIL = 'samislayer743@gmail.com';

export const PHONE = '+880 1903 735589';
export const PHONE_RAW = '+8801903735589';

export const WHATSAPP =
  'https://wa.me/8801903735589?text=' +
  encodeURIComponent("Hi Sami, I saw your portfolio and I'd like to talk about a project.");

export const YOUTUBE = 'https://www.youtube.com/@Cosmora-Zzz';

export const MYSPEND = 'https://play.google.com/store/apps/details?id=io.MySpend.app';

// Posters and banners. Put the image in public/work/posters/, then set `img`
// to its path, e.g. '/work/posters/eid-offer.webp', and describe it in `alt`.
// Slots a and d are tall (4:5), b and c are wide (16:9).
export const POSTERS = [
  { slot: 'a', kind: 'Ad poster', img: '', alt: '' },
  { slot: 'b', kind: 'Offer banner', img: '', alt: '' },
  { slot: 'c', kind: 'Offer banner', img: '', alt: '' },
  { slot: 'd', kind: 'Ad poster', img: '', alt: '' },
];

// The first video is the wide one, the other three are Shorts.
export const VIDEOS = [
  { id: 'Cdypnv3Sa6g', title: "How We Find Planets We Can't See", img: '/work/videos/planets.jpg' },
  { id: '8Inb1mKeZKM', title: 'Three Moons Locked in Perfect Rhythm', img: '/work/videos/moons.jpg' },
  { id: 'fZS8n3e-vU8', title: "Jupiter's Red Potato Moon", img: '/work/videos/potato-moon.jpg' },
  { id: 'mSXw91xpEKw', title: "Jupiter Has Rings You've Never Seen", img: '/work/videos/rings.jpg' },
];

export const STACK = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Web design & CMS', items: ['Responsive layouts', 'UI design', 'WordPress'] },
  { group: 'Databases & hosting', items: ['MySQL', 'Supabase', 'Firebase', 'Vercel', 'cPanel'] },
  { group: 'Design & video', items: ['Ad and marketing posters', 'Video editing', 'Motion graphics'] },
];
