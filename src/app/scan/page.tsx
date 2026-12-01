import Link from "next/link";

export default function ScanStatus() {
  return <main className="mx-auto max-w-3xl px-6 py-16"><h1 className="text-3xl font-bold">Scanner unavailable</h1><p className="mt-4 leading-relaxed text-slate-300">Secure archive processing and analysis have not been implemented. Do not submit customer source code.</p><Link className="mt-8 inline-block text-emerald-300 underline focus-visible:outline-2 focus-visible:outline-offset-4" href="/">Return home</Link></main>;
}
