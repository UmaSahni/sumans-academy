'use client';

import Link from 'next/link';
import { useRef } from 'react';

export default function VideosRail({ items }) {
  const railRef = useRef(null);

  function scrollRail(dir) {
    if (railRef.current) {
      railRef.current.scrollBy({ left: dir * 370, behavior: 'smooth' });
    }
  }

  return (
    <section id="videos">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Watch &amp; create along</div>
            <h2>Videos</h2>
            <p>
              Slide through the tutorials — every video is paired with its prompt page, so you can
              pause, copy and build alongside.
            </p>
          </div>
          <div className="rail-nav">
            <button
              className="car-arrow"
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll videos left"
            >
              ‹
            </button>
            <button
              className="car-arrow"
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll videos right"
            >
              ›
            </button>
          </div>
        </div>
        <div className="rail-wrap reveal reveal-right">
          <div className="rail" id="videoRail" ref={railRef}>
            {items.map((it) => {
              const isSoon = it.status === 'soon';
              return (
                <article key={it.id} className="vcard tilt">
                  <div className="vthumb">
                    <img src={it.img} alt={it.imgAlt} loading="lazy" />
                    <span className={`badge ${isSoon ? 'badge-soon' : 'badge-gold'} tag`}>
                      {isSoon ? 'UPCOMING' : 'VIDEO'}
                    </span>
                    {!isSoon && (
                      <a
                        className="play"
                        href={it.yt}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch: ${it.shortTitle}`}
                      >
                        ▶
                      </a>
                    )}
                  </div>
                  <div className="vbody">
                    <span className="badge" style={{ alignSelf: 'flex-start' }}>
                      {it.cat}
                    </span>
                    <h3>{it.title}</h3>
                    <p>{it.desc}</p>
                    <div className="row">
                      {isSoon ? (
                        <span className="btn btn-outline btn-sm" aria-disabled="true">
                          Video coming soon
                        </span>
                      ) : (
                        <a
                          className="btn btn-dark btn-sm"
                          href={it.yt}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ▶ Watch
                        </a>
                      )}
                      <Link className="btn btn-primary btn-sm" href={`/prompt/${it.slug}`}>
                        {isSoon ? 'Preview prompt page' : 'Get the prompt'} →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
