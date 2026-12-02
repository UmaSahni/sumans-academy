'use client';

import { useEffect, useRef } from 'react';

export default function HeroEffects() {
  const particlesRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia?.('(hover:hover) and (pointer:fine)').matches;

    // 1. Floating particles in the hero
    const host = particlesRef.current;
    if (host && !reduced && host.childElementCount === 0) {
      let html = '';
      for (let i = 0; i < 14; i++) {
        const size = 3 + Math.round(Math.random() * 4);
        const col = i % 5 === 0 ? 'background:#14B8A6;' : '';
        html += `<span class="particle" style="left:${(Math.random() * 97).toFixed(2)}%;top:${(18 + Math.random() * 72).toFixed(2)}%;width:${size}px;height:${size}px;${col}animation-duration:${(6 + Math.random() * 7).toFixed(2)}s;animation-delay:${(Math.random() * 6).toFixed(2)}s"></span>`;
      }
      host.innerHTML = html;
    }

    // 2. Count-up stats
    const nums = document.querySelectorAll('.count-up');
    function runCountUp(el) {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      if (reduced) {
        el.textContent = target + suffix;
        return;
      }
      let start = null;
      function tick(ts) {
        if (!start) start = ts;
        const p = Math.min(1, (ts - start) / 1100);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    let cio = null;
    if ('IntersectionObserver' in window) {
      cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              runCountUp(en.target);
              cio.unobserve(en.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      nums.forEach((n) => cio.observe(n));
    } else {
      nums.forEach(runCountUp);
    }

    // 3. Magnetic pull + Hero mouse parallax (fine pointers only)
    const cleanups = [];
    let rafId = 0;

    if (fine && !reduced) {
      document.querySelectorAll('.hero-cta .btn').forEach((btn) => {
        const onMove = (e) => {
          const r = btn.getBoundingClientRect();
          btn.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.14).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1)}px)`;
        };
        const onLeave = () => {
          btn.style.transform = '';
        };
        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });

      const heroEl = document.querySelector('.hero');
      if (heroEl) {
        const heroLayers = [
          { el: heroEl.querySelector('.blob-1'), d: 6 },
          { el: heroEl.querySelector('.blob-2'), d: -8 },
          { el: heroEl.querySelector('.blob-3'), d: 5 },
          { el: particlesRef.current, d: 4 },
          { el: heroEl.querySelector('.float-top'), d: -5 },
          { el: heroEl.querySelector('.float-prompt'), d: 4 },
        ].filter((l) => !!l.el);

        let htx = 0,
          hty = 0,
          hcx = 0,
          hcy = 0;

        const onHeroMove = (e) => {
          const r = heroEl.getBoundingClientRect();
          htx = (e.clientX - r.left) / r.width - 0.5;
          hty = (e.clientY - r.top) / r.height - 0.5;
        };
        const onHeroLeave = () => {
          htx = 0;
          hty = 0;
        };
        heroEl.addEventListener('mousemove', onHeroMove, { passive: true });
        heroEl.addEventListener('mouseleave', onHeroLeave);
        cleanups.push(() => {
          heroEl.removeEventListener('mousemove', onHeroMove);
          heroEl.removeEventListener('mouseleave', onHeroLeave);
        });

        function heroLoop() {
          hcx += (htx - hcx) * 0.08;
          hcy += (hty - hcy) * 0.08;
          for (let i = 0; i < heroLayers.length; i++) {
            const l = heroLayers[i];
            l.el.style.translate = `${(hcx * l.d).toFixed(1)}px ${(hcy * l.d).toFixed(1)}px`;
          }
          rafId = requestAnimationFrame(heroLoop);
        }
        rafId = requestAnimationFrame(heroLoop);
      }
    }

    return () => {
      if (cio) cio.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="hero-grid-pattern" />
      <div id="particles" ref={particlesRef} />
    </div>
  );
}
