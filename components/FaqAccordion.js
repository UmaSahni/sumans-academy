'use client';

import { useState } from 'react';

export default function FaqAccordion({ faqs }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="acc reveal" id="faqAcc">
      {faqs.map((f, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={f.q} className={`acc-item${isOpen ? ' open' : ''}`}>
            <button
              className="acc-btn"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
            >
              {f.q}
              <span className="chev">▾</span>
            </button>
            <div className="acc-panel">{f.a}</div>
          </div>
        );
      })}
    </div>
  );
}
