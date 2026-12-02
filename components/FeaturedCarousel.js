'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { showToast } from '../lib/toast';

const SLIDE_MS = 5500;

export default function FeaturedCarousel({ items }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const progressBarRef = useRef(null);
  const touchXRef = useRef(null);

  const goToSlide = useCallback(
    (i) => {
      setSlideIdx(((i % items.length) + items.length) % items.length);
    },
    [items.length]
  );

  const moveSlide = useCallback(
    (dir) => {
      setSlideIdx((prev) => (((prev + dir) % items.length) + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    if (progressBarRef.current) progressBarRef.current.style.width = '0%';
    if (!autoplay || hovered) return;

    const start = Date.now();
    const progressTimer = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / SLIDE_MS) * 100);
      if (progressBarRef.current) progressBarRef.current.style.width = `${pct}%`;
    }, 50);

    const carTimer = setTimeout(() => {
      moveSlide(1);
    }, SLIDE_MS);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(carTimer);
    };
  }, [slideIdx, autoplay, hovered, moveSlide]);

  function toggleAutoplay() {
    setAutoplay((prev) => {
      const next = !prev;
      showToast(next ? 'Carousel auto-play on' : 'Carousel paused');
      return next;
    });
  }

  return (
    <div
      className="carousel reveal reveal-scale"
      id="heroCarousel"
      aria-label="Featured tutorials carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={(e) => {
        touchXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchXRef.current === null) return;
        const dx = e.changedTouches[0].clientX - touchXRef.current;
        if (Math.abs(dx) > 45) moveSlide(dx < 0 ? 1 : -1);
        touchXRef.current = null;
      }}
    >
      <div className="progress" aria-hidden="true">
        <i id="carProgress" ref={progressBarRef} />
      </div>
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          id="carTrack"
          style={{ transform: `translateX(-${slideIdx * 100}%)` }}
        >
          {items.map((it, i) => {
            const isSoon = it.status === 'soon';
            const isActive = i === slideIdx;
            return (
              <article
                key={it.id}
                className={`slide${isActive ? ' active' : ''}`}
                aria-hidden={!isActive}
              >
                <div className="slide-media">
                  <img src={it.img} alt={it.imgAlt} />
                  <span className={`badge ${isSoon ? 'badge-soon' : 'badge-gold'} live-tag`}>
                    {isSoon ? '◷ UPCOMING' : '● TUTORIAL'}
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
                <div className="slide-body">
                  <span className="badge" style={{ alignSelf: 'flex-start' }}>
                    {it.cat} • {it.tools}
                  </span>
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                  <div className="prompt-name">
                    <span>Prompt page</span>
                    {it.promptName}
                  </div>
                  <div className="slide-actions">
                    {isSoon ? (
                      <span className="btn btn-outline" aria-disabled="true">
                        Video coming soon
                      </span>
                    ) : (
                      <a
                        className="btn btn-dark"
                        href={it.yt}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ▶ Watch on YouTube
                      </a>
                    )}
                    <Link className="btn btn-primary" href={`/prompt/${it.slug}`}>
                      Get the prompt →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="carousel-bar">
        <div className="car-btns">
          <button
            className="car-arrow"
            type="button"
            onClick={() => moveSlide(-1)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            className="car-arrow"
            type="button"
            id="playPauseBtn"
            onClick={toggleAutoplay}
            aria-label={autoplay ? 'Pause auto-play' : 'Resume auto-play'}
          >
            {autoplay ? '❚❚' : '▶'}
          </button>
          <button
            className="car-arrow"
            type="button"
            onClick={() => moveSlide(1)}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
        <div className="dots" id="carDots" role="tablist" aria-label="Choose slide">
          {items.map((it, i) => (
            <button
              key={it.id}
              className={`dot${i === slideIdx ? ' active' : ''}`}
              type="button"
              role="tab"
              aria-selected={i === slideIdx}
              aria-label={`Slide ${i + 1}: ${it.shortTitle}`}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>
        <span className="slide-count" id="carCount">
          {slideIdx + 1} / {items.length} — {items[slideIdx]?.shortTitle}
        </span>
      </div>
    </div>
  );
}
