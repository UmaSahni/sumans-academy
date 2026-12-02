'use client';

import { useState } from 'react';

export default function VideoPlayer({ videoId, shortTitle, poster, imgAlt }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="pv-video" data-ytid={videoId}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
          title={`Play the tutorial video here: ${shortTitle}`}
          loading="eager"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="pv-video" data-ytid={videoId}>
      <img className="pv-video-poster" src={poster} alt={imgAlt} />
      <button
        className="pv-play-trigger"
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play the tutorial video here: ${shortTitle}`}
      >
        <span className="pv-play-circle" aria-hidden="true">
          ▶
        </span>
        <span className="pv-play-label">
          <span>
            <b>{shortTitle}</b>
            <small>Tap play — the video plays right here on this page</small>
          </span>
          <span className="pv-play-badge" aria-hidden="true">
            ▶ Play here
          </span>
        </span>
      </button>
    </div>
  );
}
