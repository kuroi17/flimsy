import React from 'react';

export function OrderSummary() {
  return (
    <aside className="flex flex-col gap-4 p-5 rounded-lg border border-border bg-accent">
      <div className="flex items-baseline justify-between">
        <h2 className="text-base font-semibold tracking-tight">Order 0041</h2>
        <span className="font-mono text-xs text-muted">DRAFT</span>
      </div>
      <dl className="grid grid-cols-2 gap-y-2 text-sm">
        <dt className="text-muted">Size</dt>
        <dd className="text-right font-mono">A4</dd>
        <dt className="text-muted">Paper</dt>
        <dd className="text-right font-mono">270 gsm uncoated</dd>
        <dt className="text-muted">Ink</dt>
        <dd className="text-right font-mono">Black</dd>
        <dt className="text-muted">Run</dt>
        <dd className="text-right font-mono">50 prints</dd>
      </dl>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="font-mono text-lg font-medium">$180.00</span>
        <button className="h-10 px-4 rounded-md bg-primary text-background text-sm font-medium transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2">
          Place order
        </button>
      </div>
    </aside>
  );
}
