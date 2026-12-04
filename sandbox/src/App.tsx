export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-white text-zinc-950">
      <div className="max-w-2xl w-full text-center">
        <span className="inline-block px-3 py-1 text-xs font-medium tracking-wide text-zinc-600 bg-zinc-100 rounded-full border border-zinc-200">
          Press Alt + X to open flimsy studio
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
          Build UI at the speed of sight
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-base text-zinc-500">
          Click any element to drag, resize, insert components, or style variants. Press Shift + S to sync clean Tailwind edits straight back into src/App.tsx.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <button className="px-6 py-3 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-medium transition">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-lg bg-white hover:bg-zinc-50 text-zinc-900 text-sm font-medium border border-zinc-200 transition">
            Learn More
          </button>
        </div>
      </div>

      <div className="mt-14 max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200">
          <h2 className="text-base font-semibold tracking-tight text-zinc-950">Deterministic AST Sync</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Visual edits reconcile cleanly into source files without AI token overhead.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-zinc-50/70 border border-zinc-200">
          <h2 className="text-base font-semibold tracking-tight text-zinc-950">Insert &amp; Variants</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Press I to insert starter elements or switch sm:, md:, hover:, and dark: targets live.
          </p>
        </div>
      </div>
    </main>
  );
}
