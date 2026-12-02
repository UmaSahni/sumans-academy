import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllPrompts, getPrompt, ytId } from '../../../lib/prompts';
import VideoPlayer from '../../../components/VideoPlayer';
import CopyButtons from '../../../components/CopyButtons';

export function generateStaticParams() {
  return getAllPrompts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const prompt = getPrompt(params.slug);
  if (!prompt) return {};
  return {
    title: `${prompt.promptName} — Suman's Academy`,
    description: prompt.desc,
  };
}

export default function PromptPage({ params }) {
  const it = getPrompt(params.slug);
  if (!it) notFound();

  const isSoon = it.status === 'soon';
  const vid = ytId(it.yt);
  const related = getAllPrompts().filter((o) => o.id !== it.id);

  return (
    <div id="promptView">
      <div className="container">
        <Link className="pv-back" href="/#prompts">
          ← Back to all prompts
        </Link>

        <div className="pv-hero">
          <div>
            {vid ? (
              <VideoPlayer
                videoId={vid}
                shortTitle={it.shortTitle}
                poster={it.img}
                imgAlt={it.imgAlt}
              />
            ) : (
              <div className="pv-video">
                <img src={it.img} alt={it.imgAlt} />
                <span className="pv-soon-badge">🎬 Video coming soon</span>
              </div>
            )}
          </div>

          <div>
            <div className="pv-meta">
              <span className="badge badge-gold">{it.cat}</span>
              <span className="badge">{it.tools}</span>
              {isSoon ? (
                <span className="badge badge-soon">UPCOMING</span>
              ) : (
                <span className="badge">● PROMPT LIVE</span>
              )}
            </div>
            <h1>{it.promptName}</h1>
            <p className="lead">{it.overview}</p>
            <div className="pv-facts">
              <div className="pv-fact">
                <small>From the video</small>
                <b>{it.shortTitle}</b>
              </div>
              <div className="pv-fact">
                <small>Tools used</small>
                <b>{it.tools}</b>
              </div>
              <div className="pv-fact">
                <small>Category</small>
                <b>{it.cat}</b>
              </div>
              <div className="pv-fact">
                <small>Price</small>
                <b>100% Free</b>
              </div>
            </div>
            <div className="pv-actions">
              {isSoon ? (
                <span className="btn btn-outline" aria-disabled="true">
                  🎬 Video coming soon
                </span>
              ) : (
                <a className="btn btn-dark" href={it.yt} target="_blank" rel="noopener noreferrer">
                  ▶ Watch on YouTube
                </a>
              )}
              <a className="btn btn-primary" href="#full-prompt">
                Read the full prompt ↓
              </a>
            </div>
          </div>
        </div>

        <div className="pv-card" id="full-prompt" style={{ marginTop: '26px', scrollMarginTop: '84px' }}>
          <div className="md-toolbar">
            <div className="md-toolbar-left">
              <span className="badge badge-gold">FULL PROMPT</span>
              <span className="md-file">{it.id}.md</span>
            </div>
            <CopyButtons markdown={it.markdown} slug={it.id} variant="top" />
          </div>

          <div className="md-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                table: ({ children }) => (
                  <div className="md-table-wrap">
                    <table>{children}</table>
                  </div>
                ),
                img: ({ src, alt }) => (
                  <img className="md-img" src={src} alt={alt || ''} loading="lazy" />
                ),
              }}
            >
              {it.markdown}
            </ReactMarkdown>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              marginTop: '18px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border)',
            }}
          >
            <CopyButtons markdown={it.markdown} slug={it.id} variant="bottom" />
          </div>
        </div>

        <div className="pv-grid">
          <div>
            <div className="pv-card">
              <h2>How to use this prompt</h2>
              <ol className="pv-steps">
                {it.steps.map((s, i) => (
                  <li key={s[0]}>
                    <span className="n">{i + 1}</span>
                    <span>
                      <b>{s[0]} — </b>
                      {s[1]}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div>
            <div className="pv-card">
              <h3>What&apos;s included</h3>
              <ul className="pv-list">
                {it.includes.map((x) => (
                  <li key={x}>
                    <span className="check">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pv-card">
              <h3>Tips for best results</h3>
              <ul className="pv-list">
                {it.tips.map((x) => (
                  <li key={x}>
                    <span className="check">✦</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pv-card">
              <h3>About this tutorial</h3>
              <p>{it.desc}</p>
              <p>
                <b style={{ color: 'var(--fg)' }}>Video:</b> {it.title}
              </p>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '22px', letterSpacing: '-.02em', margin: '30px 0 0' }}>
          More prompts
        </h2>
        <div className="pv-related">
          {related.map((o) => (
            <Link key={o.id} className="pv-rel" href={`/prompt/${o.slug}`}>
              <img src={o.img} alt={o.imgAlt} loading="lazy" />
              <div>
                <b>{o.shortTitle}</b>
                <small>
                  {o.cat} • {o.tools}
                </small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
