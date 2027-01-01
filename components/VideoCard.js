'use client';

import { useState } from 'react';
import { LuPlay } from 'react-icons/lu';

/** Shows the cover first. YouTube only loads once someone presses play. */
export default function VideoCard({ id, title, img, vertical = false }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={vertical ? 'clip' : 'shot film'}>
      {!vertical && (
        <span className="shot-bar">
          <i />
          <i />
          <i />
          <span>{title}</span>
        </span>
      )}
      <div className="video">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" aria-label={`Play video: ${title}`} onClick={() => setPlaying(true)}>
            <img src={img} alt="" width={vertical ? 540 : 1280} height={vertical ? 960 : 720} loading="lazy" />
            <span className="play" aria-hidden>
              <LuPlay />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
