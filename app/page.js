import Link from 'next/link';
import { FAQS, TOOLS, getPromptSummaries } from '../lib/prompts';
import HeroEffects from '../components/HeroEffects';
import FeaturedCarousel from '../components/FeaturedCarousel';
import VideosRail from '../components/VideosRail';
import PromptFilter from '../components/PromptFilter';
import FaqAccordion from '../components/FaqAccordion';

function MarqueeChips() {
  return (
    <>
      {TOOLS.map((t) => (
        <span key={t} className="tool-chip">
          <i />
          {t}
        </span>
      ))}
      <span className="tool-chip" style={{ borderStyle: 'dashed', color: 'var(--gold-deep)' }}>
        Works with your favourite AI tools
      </span>
    </>
  );
}

export default function Home() {
  const items = getPromptSummaries();

  return (
    <main id="top">
      {/* HERO + CAROUSEL */}
      <div className="hero">
        <HeroEffects />
        <div className="container hero-inner">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="badge badge-dark">
                ● &nbsp;Suman&apos;s Academy — watch the video, grab its prompt, create your own
              </span>
              <h1>
                <span className="word" style={{ '--wi': 0 }}>Every</span>{' '}
                <span className="word" style={{ '--wi': 1 }}>tutorial.</span>{' '}
                <span className="word" style={{ '--wi': 2 }}>Every</span>{' '}
                <span className="word" style={{ '--wi': 3 }}>prompt.</span>
                <br />
                <span className="word" style={{ '--wi': 4 }}>One</span>{' '}
                <span className="word" style={{ '--wi': 5 }}>place</span>{' '}
                <span className="word" style={{ '--wi': 6 }}>—</span>{' '}
                <span className="hl word" style={{ '--wi': 7 }}>ready to use.</span>
                <svg
                  className="squiggle"
                  width="210"
                  height="12"
                  viewBox="0 0 210 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9 C 40 2, 70 12, 105 6 S 175 3, 207 8"
                    stroke="#FFC91A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </h1>
              <p className="lead">
                No more digging through descriptions. Each Suman&apos;s Academy video comes with its
                exact prompt page — open it, copy the prompt, and make your own version with free
                AI tools.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary btn-lg" href="#prompts">
                  Browse the prompts ↓
                </a>
                <a className="btn btn-outline btn-lg" href="#videos">
                  ▶ Watch the videos
                </a>
              </div>
              <div className="hero-steps" aria-label="How it works">
                <span className="hstep">
                  <i>1</i> Watch the video
                </span>
                <span className="harrow" aria-hidden="true">
                  →
                </span>
                <span className="hstep">
                  <i>2</i> Open its prompt
                </span>
                <span className="harrow" aria-hidden="true">
                  →
                </span>
                <span className="hstep">
                  <i>3</i> Create your version
                </span>
              </div>
              <div className="stats stagger reveal">
                <div className="stat" style={{ '--d': '0s' }}>
                  <b>
                    <span className="count-up" data-target="3">
                      0
                    </span>
                  </b>
                  <small>Tutorials live</small>
                </div>
                <div className="stat" style={{ '--d': '.08s' }}>
                  <b>
                    <span className="count-up" data-target="4">
                      0
                    </span>
                  </b>
                  <small>Prompt pages — 3 live, 1 upcoming</small>
                </div>
                <div className="stat" style={{ '--d': '.16s' }}>
                  <b>
                    <span className="count-up" data-target="1">
                      0
                    </span>
                  </b>
                  <small>Coming soon</small>
                </div>
                <div className="stat" style={{ '--d': '.24s' }}>
                  <b>
                    <span className="count-up" data-target="100" data-suffix="% Free">
                      0
                    </span>
                  </b>
                  <small>Tools used in the videos</small>
                </div>
              </div>
            </div>

            <div className="hero-showcase" aria-label="Featured tutorial">
              <span className="sparkle" style={{ top: '6px', left: '8px', fontSize: '20px' }} aria-hidden="true">
                ✦
              </span>
              <span
                className="sparkle"
                style={{ bottom: '52px', right: '2px', fontSize: '15px', animationDelay: '1.1s' }}
                aria-hidden="true"
              >
                ✦
              </span>
              <span
                className="sparkle"
                style={{ top: '44%', left: '-8px', fontSize: '13px', animationDelay: '.6s' }}
                aria-hidden="true"
              >
                ✦
              </span>
              <div className="show-card tilt" data-parallax="5">
                <img
                  src="/images/thumb-stickman.jpeg"
                  alt="Video thumbnail — stickman character bursting through a phone screen, text: 1 Prompt, 26M+ views, Master Prompt, 100% Free"
                />
                <span className="badge badge-gold live-tag">● FEATURED TUTORIAL</span>
                <a
                  className="play"
                  href="https://youtu.be/SIsJE0KXxUY"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch: Viral Stickman Shorts — 1 Free Prompt"
                >
                  ▶
                </a>
                <div className="show-caption">
                  <div>
                    <b>Viral Stickman Shorts — 1 Free Prompt</b>
                    <small>Made with Google Gemini</small>
                  </div>
                  <a
                    className="btn btn-primary btn-sm"
                    href="https://youtu.be/SIsJE0KXxUY"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ▶ Watch
                  </a>
                </div>
              </div>
              <div className="float-card float-top" aria-hidden="true">
                <b>86K subs</b>
                <small>in just 12 videos</small>
              </div>
              <div className="float-card float-prompt">
                <span>Prompt page included</span>
                <b>Cinematic Stickman VS Comparison Animation System</b>
                <Link href="/prompt/stickman">Open the prompt →</Link>
              </div>
            </div>
          </div>

          {/* Generated hero artwork — gold film-strip strip, revealed with a mask wipe on scroll */}
          <figure
            className="hero-art reveal reveal-mask"
            style={{ marginLeft: 0, marginRight: 0 }}
            data-parallax="6"
          >
            <img src="/images/hero-art.webp" alt="" />
            <figcaption>✦ Made with the prompts on this page</figcaption>
          </figure>

          {/* Featured carousel */}
          <FeaturedCarousel items={items} />

          {/* Tools marquee */}
          <div className="marquee-wrap" aria-label="Works with your favourite AI tools">
            <div className="marquee" id="toolsMarquee">
              <MarqueeChips />
              <MarqueeChips />
            </div>
          </div>
        </div>
      </div>

      {/* VIDEOS */}
      <VideosRail items={items} />

      <svg className="wave-divider" viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,26 C240,44 420,4 720,18 C1020,32 1200,44 1440,14 L1440,44 L0,44 Z" />
      </svg>

      {/* PROMPTS */}
      <PromptFilter items={items} />

      {/* UPCOMING SPOTLIGHT */}
      <section id="upcoming" className="fog-wrap">
        <div className="fog-layer" aria-hidden="true" />
        <div className="fog-layer fog-2" aria-hidden="true" />
        <div className="fog-blob" style={{ top: '8px', left: '-40px' }} aria-hidden="true" />
        <div
          className="fog-blob"
          style={{ bottom: '20px', right: '-30px', animationDelay: '3s' }}
          aria-hidden="true"
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-head reveal">
            <div>
              <div className="eyebrow">Coming next</div>
              <h2>One more in the making</h2>
            </div>
          </div>
          <div className="spotlight reveal reveal-scale">
            <div className="spot-media">
              <img
                src="/images/thumb-mythology.webp"
                alt="Flat 2D animation illustration of a young warrior with a bow at the centre of a circular Chakravyuh formation at sunset"
              />
              <span className="badge badge-soon tag">
                <span className="pulse" /> UPCOMING
              </span>
            </div>
            <div className="spot-body">
              <span className="badge">2D Animation • Mythology</span>
              <h3>2D Animation — Mythological Video</h3>
              <p>
                The next tutorial is in production: a mythological story told as a flat 2D
                animation. Its prompt page is already live right here on this website — take an
                early look, and the video will join it as soon as it is published.
              </p>
              <ul className="checklist">
                <li>
                  <span className="check">✓</span> Flat 2D animation style, scene by scene
                </li>
                <li>
                  <span className="check">✓</span> Mythological storytelling — the Chakravyuh world
                </li>
                <li>
                  <span className="check">✓</span> Both full prompts are already live on its prompt
                  page — only the video is pending
                </li>
              </ul>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link className="btn btn-primary btn-lg" href="/prompt/mythology">
                  Preview the prompt page →
                </Link>
              </div>
            </div>
          </div>

          {/* How it works */}
          <div className="steps reveal stagger" style={{ marginTop: '22px' }}>
            <div className="step-card tilt" style={{ '--d': '0s' }}>
              <div className="step-num">1</div>
              <h3>Watch the tutorial</h3>
              <p>
                Pick any video above and watch how the result is made, step by step, with free
                tools.
              </p>
            </div>
            <div className="step-card tilt" style={{ '--d': '.12s' }}>
              <div className="step-num">2</div>
              <h3>Open its prompt</h3>
              <p>
                Every video has its exact prompt page linked right next to it — no searching, no
                typing it out by hand.
              </p>
            </div>
            <div className="step-card tilt" style={{ '--d': '.24s' }}>
              <div className="step-num">3</div>
              <h3>Create your version</h3>
              <p>
                Paste the prompt into Gemini, Google Flow, ChatGPT or Claude, swap in your own idea,
                and publish.
              </p>
            </div>
          </div>

          {/* Generated workflow illustration */}
          <figure className="workflow-banner reveal reveal-left" style={{ marginLeft: 0, marginRight: 0 }}>
            <img
              src="/images/workflow-banner.webp"
              alt="Illustration in three panels: a learner watching a tutorial on a laptop, opening a glowing prompt book, then drawing animation frames on a tablet"
              loading="lazy"
            />
            <figcaption>
              <b>Watch → Open the prompt → Create</b>
              <span>The whole Suman&apos;s Academy flow, in one picture.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ABOUT */}
      <div className="academy-strip" id="about">
        <div className="container academy-strip-inner">
          <img src="/images/logo.png" alt="Suman's Academy logo" />
          <div style={{ flex: 1, minWidth: '240px' }}>
            <b>About Suman&apos;s Academy</b>
            <p>
              Video tutorials that teach you to create with AI — viral Shorts, 3D animations and
              motion graphics — with every prompt shared openly so you can recreate each result
              yourself. New tutorials and prompts are added here one by one.
            </p>
          </div>
          <a className="btn btn-primary btn-lg" href="#videos">
            Start watching →
          </a>
        </div>
      </div>

      {/* FAQ */}
      <section id="faq">
        <div className="container faq">
          <div className="eyebrow reveal">Good to know</div>
          <h2 style={{ fontSize: '30px', letterSpacing: '-.03em', margin: '6px 0 18px' }} className="reveal">
            Questions, answered
          </h2>
          <FaqAccordion faqs={FAQS} />
        </div>
      </section>
    </main>
  );
}
