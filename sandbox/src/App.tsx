import React from 'react';
import { Hero } from './components/Hero.tsx';
import { OrderSummary } from './components/OrderSummary.tsx';
import { Plate } from './components/Plate.tsx';
import { SizeCard } from './components/SizeCard.tsx';

export default function App() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <header className="flex items-center justify-between h-16 border-b border-border">
        <span className="text-base font-semibold tracking-tight">Halftone</span>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a href="#sizes" className="transition hover:text-foreground">Sizes</a>
          <a href="#order" className="transition hover:text-foreground">Order</a>
          <span className="font-mono text-xs">EST. 2019</span>
        </nav>
      </header>

      <main className="py-12">
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-10 items-center">
          <Hero />
          <Plate />
        </section>

        <section id="sizes" className="mt-16">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="text-base font-semibold tracking-tight">Choose a size</h2>
            <span className="font-mono text-xs text-muted">3 FORMATS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SizeCard name="A5" dimensions="148 x 210 mm" price="$2.40 / print" note="Zines, inserts and postcards." />
            <SizeCard name="A4" dimensions="210 x 297 mm" price="$3.60 / print" note="Our most ordered format for posters." className="border-foreground" />
            <SizeCard name="A3" dimensions="297 x 420 mm" price="$6.20 / print" note="Large editions with a full bleed." />
          </div>
        </section>

        <section id="order" className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">One proof before the run.</h2>
            <p className="text-sm leading-relaxed text-muted">
              Every order starts with a single pulled proof. Approve it and the rest of the run prints that day.
            </p>
          </div>
          <OrderSummary />
        </section>
      </main>

      <footer className="flex items-center justify-between h-16 border-t border-border font-mono text-xs text-muted">
        <span>HALFTONE PRINT STUDIO</span>
        <span>BUILT TO BE EDITED WITH FLIMSY</span>
      </footer>
    </div>
  );
}
