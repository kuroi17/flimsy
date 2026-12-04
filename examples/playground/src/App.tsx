import React from 'react';
import { Hero } from './components/Hero.tsx';
import { Card } from './components/Card.tsx';

export default function App() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <Hero />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        <Card
          title="Instant Visual Feedback"
          description="Click any element on localhost to adjust layout, spacing, and Tailwind variants live."
        />
        <Card
          title="Deterministic AST Sync"
          description="No AI tokens or screenshots required. Changes write cleanly back to your TSX files."
        />
      </div>
    </main>
  );
}
