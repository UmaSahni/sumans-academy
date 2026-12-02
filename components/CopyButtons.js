'use client';

import { useState } from 'react';
import { showToast } from '../lib/toast';

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {}
  document.body.removeChild(ta);
}

export default function CopyButtons({ markdown, slug, variant = 'top' }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    const done = () => {
      setCopied(true);
      showToast('✓ Prompt copied — paste it into your AI tool');
      setTimeout(() => setCopied(false), 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(markdown)
        .then(done)
        .catch(() => {
          fallbackCopy(markdown);
          done();
        });
    } else {
      fallbackCopy(markdown);
      done();
    }
  }

  function handleDownload() {
    const name = `${slug}-prompt.md`;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 800);
    showToast(`⬇ Downloaded ${name}`);
  }

  const copyLabel = variant === 'bottom' ? '⧉ Copy full prompt' : '⧉ Copy prompt';
  const downloadLabel = variant === 'bottom' ? '⬇ Download as .md file' : '⬇ Download .md';

  return (
    <div className="md-actions">
      <button className="btn btn-primary btn-sm" type="button" onClick={handleCopy}>
        {copied ? '✓ Copied!' : copyLabel}
      </button>
      <button className="btn btn-outline btn-sm" type="button" onClick={handleDownload}>
        {downloadLabel}
      </button>
    </div>
  );
}
