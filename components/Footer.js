import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="siteFooter">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="logo" href="/#top">
              <img
                className="logo-img"
                src="/images/logo.png"
                alt="Suman's Academy logo — gold circle with black SA monogram and graduation cap"
              />
              <span className="logo-text">
                <b>
                  Suman&apos;s <em>Academy</em>
                </b>
                <small>Learn AI • Create More</small>
              </span>
            </Link>
            <p style={{ color: 'var(--muted-fg)', fontSize: '14px', maxWidth: '320px', margin: '12px 0 0' }}>
              The tutorials and prompts of Suman&apos;s Academy in one place — watch, open the prompt, and create more.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/#prompts">Prompts</Link>
            <Link href="/#videos">Videos</Link>
            <Link href="/#upcoming">Coming soon</Link>
            <Link href="/#about">About</Link>
          </div>
          <div>
            <h4>Tutorials</h4>
            <a href="https://youtu.be/SIsJE0KXxUY" target="_blank" rel="noopener noreferrer">
              Viral Stickman Shorts ↗
            </a>
            <a href="https://youtu.be/6aRdUltayaM" target="_blank" rel="noopener noreferrer">
              3D Toon Animations ↗
            </a>
            <a href="https://youtu.be/jlcKll_vODg" target="_blank" rel="noopener noreferrer">
              3D Motion Graphics ↗
            </a>
          </div>
        </div>
        <div
          style={{
            borderTop: '1px solid var(--border)',
            marginTop: '24px',
            paddingTop: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            color: 'var(--muted-fg)',
            fontSize: '13px',
          }}
        >
          <span>© 2026 Suman&apos;s Academy — Learn AI • Create More</span>
          <span>3 tutorials live • 1 coming soon</span>
        </div>
      </div>
    </footer>
  );
}
