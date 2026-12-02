import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header>
      <div className="container nav">
        <Link className="logo" href="/#top" aria-label="Suman's Academy — home">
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
        <nav className="nav-links" aria-label="Main">
          <Link href="/#prompts">Prompts</Link>
          <Link href="/#videos">Videos</Link>
          <Link href="/#about">About</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
