'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function SiteChrome() {
  const pathname = usePathname();
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const toastTimer = useRef(null);
  const barRef = useRef(null);
  const glowRef = useRef(null);

  // Toast listener
  useEffect(() => {
    function onToast(e) {
      setToastMsg(e.detail || '');
      setToastShow(true);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastShow(false), 2600);
    }
    window.addEventListener('sa-toast', onToast);
    return () => {
      window.removeEventListener('sa-toast', onToast);
      clearTimeout(toastTimer.current);
    };
  }, []);

  // Scroll progress, header shadow, back-to-top, and [data-parallax]
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const header = document.querySelector('header');
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      }
      setShowBackTop(y > 520);
      if (header) header.classList.toggle('scrolled', y > 8);
      if (!reduced) {
        document.querySelectorAll('[data-parallax]').forEach((el) => {
          const r = el.parentElement?.getBoundingClientRect();
          if (!r || r.bottom < -100 || r.top > window.innerHeight + 100) return;
          const speed = parseFloat(el.getAttribute('data-parallax')) || 6;
          const offset =
            (((r.top + r.height / 2) - window.innerHeight / 2) / window.innerHeight) *
            -speed *
            0.5;
          el.style.translate = `0 ${offset.toFixed(1)}px`;
        });
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Cursor glow on fine pointers
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(hover:hover) and (pointer:fine)').matches;
    if (!fine || reduced) return;

    let gx = -400,
      gy = -400,
      tx = -400,
      ty = -400,
      rafId = 0;

    function onMove(e) {
      tx = e.clientX;
      ty = e.clientY;
    }

    function loop() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.left = `${gx}px`;
        glowRef.current.style.top = `${gy}px`;
      }
      rafId = requestAnimationFrame(loop);
    }

    document.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(loop);
    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Reveal on scroll + 3D tilt on cards (re-runs on route change)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(hover:hover) and (pointer:fine)').matches;

    let io = null;
    if ('IntersectionObserver' in window && !reduced) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
      );
      document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    }

    function bindTilt() {
      if (!fine || reduced) return;
      document.querySelectorAll('.tilt').forEach((card) => {
        if (card.__tiltBound) return;
        card.__tiltBound = true;
        if (!card.querySelector('.shine')) {
          const s = document.createElement('span');
          s.className = 'shine';
          s.setAttribute('aria-hidden', 'true');
          card.appendChild(s);
        }
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', `${x * 100}%`);
          card.style.setProperty('--my', `${y * 100}%`);
          card.style.transform = `perspective(900px) rotateY(${((x - 0.5) * 6).toFixed(2)}deg) rotateX(${((0.5 - y) * 6).toFixed(2)}deg) translateY(-2px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    bindTilt();
    const mo = new MutationObserver(bindTilt);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (io) io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <div id="scrollProgress" ref={barRef} aria-hidden="true" />
      <div id="cursorGlow" ref={glowRef} aria-hidden="true" />
      <button
        id="backTop"
        type="button"
        className={showBackTop ? 'show' : ''}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
      <div id="toast" className={toastShow ? 'show' : ''} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
