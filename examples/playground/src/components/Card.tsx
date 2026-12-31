import React from 'react';

interface CardProps {
  title: string;
  description: string;
  className?: string;
}

export function Card({ title, description, className }: CardProps) {
  return (
    <div className={`p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200 transition hover:border-zinc-300 ${className || ''}`.trim()}>
      <h3 className="text-base font-semibold tracking-tight text-zinc-950">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-500">{description}</p>
    </div>
  );
}
