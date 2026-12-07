'use client';

import { useState } from 'react';

export function PrintButton() {
  const [preparing, setPreparing] = useState(false);

  const printPortfolio = async () => {
    setPreparing(true);
    try {
      // Load the hidden case-study images before opening the print dialog.
      const images = document.querySelectorAll<HTMLImageElement>(
        '.print-projects img',
      );
      await Promise.all([
        document.fonts.ready,
        ...Array.from(images, (image) => {
          image.loading = 'eager';
          return image.decode().catch(() => {});
        }),
      ]);
      window.print();
    } finally {
      setPreparing(false);
    }
  };

  return (
    <button
      className="print-button"
      type="button"
      onClick={printPortfolio}
      disabled={preparing}
      aria-busy={preparing}
    >
      {preparing ? 'Preparing PDF…' : 'Print / Save PDF'}
    </button>
  );
}
