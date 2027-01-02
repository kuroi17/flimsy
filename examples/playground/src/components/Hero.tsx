import React from 'react';

export function Hero() {
  return (
    <div className="flex flex-col items-start gap-5">
      <span className="font-mono text-xs tracking-wide text-muted">RISOGRAPH AND SCREEN PRINT</span>
      <h1 className="text-5xl font-semibold tracking-tight leading-none">Plates that hold a line.</h1>
      <p className="text-base leading-relaxed text-muted">
        Send a file by noon. We burn the plate, pull a proof, and ship fifty prints on heavy uncoated stock the same week.
      </p>
      <div className="flex items-center gap-3">
        <button className="h-10 px-4 rounded-md bg-primary text-background text-sm font-medium whitespace-nowrap transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2">
          Start an order
        </button>
        <a href="#sizes" className="inline-flex items-center h-10 px-4 rounded-md border border-border text-sm font-medium whitespace-nowrap transition hover:bg-secondary">
          See sizes
        </a>
      </div>
    </div>
  );
}
