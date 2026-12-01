import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16">
      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 sm:p-12">
        <p className="mb-4 text-sm font-semibold tracking-widest text-emerald-300">THINKBLOX / DEVELOPMENT</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Code Auditor</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">A foundation for privacy-first source code analysis. The scanner is not available yet.</p>
        <div className="mt-8 rounded-lg border border-slate-700 p-4 text-sm text-slate-300">Prelaunch development only. No source files or payments are accepted. Optional hackathon traffic verification is described below.</div>
        <Link className="mt-8 inline-flex rounded-lg border border-emerald-400 px-4 py-3 font-semibold text-emerald-300 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4" href="/scan">Scanner status</Link>
      </div>
      <footer className="mt-6 text-sm text-slate-400">Development build TBCA-WEB-DEV-002 · Tracker candidate</footer>
    </main>
  );
}
