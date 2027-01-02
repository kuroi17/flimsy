import React from 'react';

interface SizeCardProps {
  name: string;
  dimensions: string;
  price: string;
  note: string;
  className?: string;
}

export function SizeCard({ name, dimensions, price, note, className }: SizeCardProps) {
  return (
    <article className={`flex flex-col gap-4 p-5 rounded-lg border border-border bg-background transition hover:border-foreground ${className ?? ''}`.trim()}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
        <span className="font-mono text-xs text-muted">{dimensions}</span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{note}</p>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
        <span className="font-mono text-sm">{price}</span>
        <button className="h-8 px-3 rounded-md border border-border text-sm font-medium transition hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-foreground">
          Select
        </button>
      </div>
    </article>
  );
}
