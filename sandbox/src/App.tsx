export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-slate-950 text-slate-100">
      <div className="max-w-2xl w-full text-center">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-950/60 rounded-full border border-sky-800">
          Press Alt + X to open Flimsy Studio
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Flimsy Live Sandbox
        </h1>
        <p className="mt-4 text-base text-slate-400">
          Click any element to drag, resize, style variants, or insert new elements. Press Shift + S to write clean Tailwind edits straight back into src/App.tsx.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-medium shadow-md transition">
            Edit Me Visually
          </button>
          <button className="px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 font-medium border border-slate-800 transition">
            Secondary Action
          </button>
        </div>
      </div>

      <div className="mt-14 max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <h2 className="text-lg font-semibold text-white">Deterministic AST Sync</h2>
          <p className="mt-2 text-sm text-slate-400">
            Visual edits reconcile cleanly into source files without AI token overhead.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <h2 className="text-lg font-semibold text-white">Insert &amp; Variants</h2>
          <p className="mt-2 text-sm text-slate-400">
            Press I to insert starter elements or switch sm:, md:, hover:, and dark: targets live.
          </p>
        </div>
      </div>
    </main>
  );
}
