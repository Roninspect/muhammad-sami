import { POSTERS } from '@/lib/content';
import Reveal from './Reveal';

// Stand-ins for posters that have no image yet. They only show while running
// `npm run dev`, so a sample can never end up on the live site.
const SAMPLES = {
  a: { tone: 'ink', name: 'Shosthy', line: 'Book the right doctor.' },
  b: { tone: 'yellow', name: 'GardenSpect', line: '370+ garden guides' },
  c: { tone: 'paper', name: 'Fireside Folks', line: 'Camping, kept simple' },
  d: { tone: 'soft', name: 'MySpend', line: 'Say it. Snap it. Track it.' },
};
const SHOW_SAMPLES = process.env.NODE_ENV !== 'production';

function Poster({ slot, kind, img, alt, delay }) {
  const style = { '--d': `${delay}ms` };

  if (img) {
    return (
      <a className="poster rv" data-slot={slot} style={style} href={img} target="_blank" rel="noopener noreferrer">
        <span className="poster-art">
          <img src={img} alt={alt} loading="lazy" />
        </span>
        <span className="poster-tag">{kind}</span>
      </a>
    );
  }

  const s = SAMPLES[slot];
  return (
    <div className="poster rv" data-slot={slot} style={style}>
      <span className="poster-art sample" data-tone={s.tone}>
        <small>{s.name}</small>
        <b>{s.line}</b>
      </span>
      <span className="poster-tag">Sample · {kind}</span>
    </div>
  );
}

/** Left out of the page completely until there is a real poster to show. */
export default function Posters() {
  const posters = POSTERS.filter((p) => p.img || SHOW_SAMPLES);
  if (posters.length === 0) return null;

  return (
    <section id="posters" className="section">
      <div className="wrap">
        <Reveal className="rv-head">
          <div className="rv">
            <p className="label">
              Posters &amp; banners <span className="label-line" />
            </p>
            <h2 className="h2">
              And what goes <em>on the site</em>
            </h2>
          </div>
        </Reveal>
        <Reveal className="wall" threshold={0.15}>
          {posters.map((p, i) => (
            <Poster key={p.slot} {...p} delay={i * 90} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
