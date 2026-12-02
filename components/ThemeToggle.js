'use client';

import { useEffect, useState } from 'react';
import { showToast } from '../lib/toast';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute('data-theme') === 'dark');
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    setDark(next === 'dark');
    try {
      localStorage.setItem('sa-theme', next);
    } catch {}
    showToast(next === 'dark' ? '🌙 Dark mode is on' : '☀️ Light mode is on');
  }

  return (
    <button
      className="theme-toggle"
      id="themeToggle"
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between dark and light mode"
      aria-pressed={dark}
      title="Switch dark / light mode"
    >
      <span className="knob">
        <span className="moon" aria-hidden="true">🌙</span>
        <span className="sun" aria-hidden="true">☀️</span>
      </span>
      <span className="lbl label-light">Dark mode</span>
      <span className="lbl label-dark">Light mode</span>
    </button>
  );
}
