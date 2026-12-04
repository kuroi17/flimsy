import React from 'react';

export function Hero() {
  return (
    <section className="py-10 text-center">
      <span className="inline-block px-3 py-1 text-xs font-medium tracking-wide text-zinc-600 bg-zinc-100 rounded-full border border-zinc-200">
        Localhost Visual Sync Studio
      </span>
      <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
        Build UI at the speed of sight
      </h1>
      <p className="mt-4 max-w-xl mx-auto text-base text-zinc-500">
        Visual editing synced directly to your React codebase without AI token overhead.
      </p>
      <div className="mt-7 flex items-center justify-center gap-3">
        <button className="px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-medium rounded-lg transition">
          Get Started
        </button>
        <a
          href="#docs"
          className="px-6 py-3 bg-white hover:bg-zinc-50 text-zinc-900 text-sm font-medium rounded-lg border border-zinc-200 transition"
        >
          Learn More
        </a>
      </div>
    </section>
  );
}
