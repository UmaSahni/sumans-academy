'use client';

import Link from 'next/link';
import { useState } from 'react';

const FILTERS = ['All', 'Stickman & Shorts', '3D Animation', 'Motion Graphics', 'Coming Soon'];

export default function PromptFilter({ items }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const list = items.filter((it) => activeFilter === 'All' || it.cat === activeFilter);

  return (
    <section id="prompts" style={{ paddingTop: '34px' }}>
      <div className="container">
        <div className="section-head reveal">
          <div>
            <div className="eyebrow">Prompt library</div>
            <h2>Prompts</h2>
            <p>
              Every prompt opens as its own page right here on this website, with the complete prompt
              text rendered as a formatted article — read it, copy it or download it as a .md file,
              without leaving Suman&apos;s Academy.
            </p>
          </div>
          <span className="badge badge-gold" id="promptCount">
            {list.length} {list.length === 1 ? 'prompt page' : 'prompt pages'}
          </span>
        </div>

        <div className="filters reveal" id="promptFilters" role="group" aria-label="Filter prompts">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter${f === activeFilter ? ' active' : ''}`}
              type="button"
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="pgrid reveal" id="promptGrid">
          {list.map((it) => {
            const isSoon = it.status === 'soon';
            return (
              <article key={it.id} className="pcard tilt">
                <div className="pcard-top">
                  <div className="pcard-thumb">
                    <img src={it.img} alt={it.imgAlt} loading="lazy" />
                  </div>
                  <div className="pcard-main">
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className="badge badge-gold">{it.cat}</span>
                      <span className="badge">{it.tools}</span>
                      {isSoon && <span className="badge badge-soon">UPCOMING</span>}
                    </div>
                    <h3>{it.promptName}</h3>
                    <p>From the video: “{it.title}”</p>
                    <div className="link-box">
                      <span>📄</span>
                      <span>
                        <b>Prompt page:</b> Opens right here on this website — video, steps &amp; the
                        full prompt on one page.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="pcard-foot">
                  <Link className="btn btn-primary btn-sm" href={`/prompt/${it.slug}`}>
                    Get the prompt →
                  </Link>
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
                      ▶ Watch video
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
