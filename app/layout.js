import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SiteChrome from '../components/SiteChrome';

export const metadata = {
  title: "Suman's Academy — AI Prompts & Video Tutorials | Learn AI, Create More",
  description:
    "Suman's Academy — watch the tutorial, open its exact prompt, and create your own viral stickman shorts, 3D toon animations and motion graphics. 3 tutorials live, 1 coming soon.",
  icons: {
    icon: '/images/logo.png',
  },
  openGraph: {
    title: "Suman's Academy — AI Prompts & Video Tutorials | Learn AI, Create More",
    description:
      "Suman's Academy — watch the tutorial, open its exact prompt, and create your own viral stickman shorts, 3D toon animations and motion graphics.",
    type: 'website',
  },
};

const THEME_SCRIPT = `(function(){try{var saved=localStorage.getItem('sa-theme');var prefersDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var theme=(saved==='dark'||saved==='light')?saved:(prefersDark?'dark':'light');document.documentElement.setAttribute('data-theme',theme);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <SiteChrome />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
