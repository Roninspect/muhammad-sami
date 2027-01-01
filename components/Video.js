import { LuArrowUpRight } from 'react-icons/lu';
import { SiYoutube } from 'react-icons/si';
import { VIDEOS, YOUTUBE } from '@/lib/content';
import MotionEditor from './MotionEditor';
import Reveal from './Reveal';
import VideoCard from './VideoCard';

/** Part 1. Pure black with film-strip edges, so it stands apart from the charcoal sections. */
export default function Video() {
  const [film, ...clips] = VIDEOS;

  return (
    <section id="video" className="section edit">
      <div className="wrap">
        <Reveal className="rv-head">
          <div className="rv">
            <p className="label">
              Part 1 · Video editing <span className="label-line" />
            </p>
            <h2 className="h2">
              Videos I edit <em>and animate</em>
            </h2>
          </div>
        </Reveal>

        <Reveal threshold={0.15}>
          <div className="rv">
            <MotionEditor />
          </div>
        </Reveal>

        <Reveal className="reel" threshold={0.15}>
          <div className="reel-head rv">
            <p>Every video on my channel is edited and animated by me.</p>
            <a className="btn" href={YOUTUBE} target="_blank" rel="noopener noreferrer">
              <SiYoutube aria-hidden style={{ color: '#e62117' }} /> See the channel <LuArrowUpRight aria-hidden />
            </a>
          </div>
          <div className="rv" style={{ '--d': '90ms' }}>
            <VideoCard {...film} />
          </div>
          <div className="clips rv" style={{ '--d': '180ms' }}>
            {clips.map((v) => (
              <VideoCard key={v.id} {...v} vertical />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
