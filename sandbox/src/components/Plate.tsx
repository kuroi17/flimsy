import React from 'react';

export function Plate() {
  return (
    <figure className="flex flex-col gap-3">
      <svg viewBox="0 0 320 320" role="img" aria-label="Halftone proof of a circle" className="w-full rounded-lg border border-border bg-accent text-foreground">
        <defs>
          <pattern id="dots-fine" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="5" cy="5" r="1.1" fill="currentColor" />
          </pattern>
          <pattern id="dots-mid" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="5" cy="5" r="2.4" fill="currentColor" />
          </pattern>
          <pattern id="dots-heavy" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="5" cy="5" r="3.9" fill="currentColor" />
          </pattern>
        </defs>
        <rect x="24" y="24" width="272" height="272" fill="url(#dots-fine)" />
        <circle cx="160" cy="160" r="112" fill="var(--accent)" />
        <circle cx="160" cy="160" r="112" fill="url(#dots-mid)" />
        <circle cx="184" cy="136" r="64" fill="var(--accent)" />
        <circle cx="184" cy="136" r="64" fill="url(#dots-heavy)" />
        <circle cx="200" cy="120" r="24" fill="currentColor" />
        <path d="M12 24h8M16 20v8M300 296h8M304 292v8" stroke="currentColor" strokeWidth="1" />
      </svg>
      <figcaption className="flex justify-between font-mono text-xs text-muted">
        <span>PLATE 01</span>
        <span>45 DEG / 85 LPI / K</span>
      </figcaption>
    </figure>
  );
}
