"use client";

import { useState } from "react";

const TRACKER_SRC = "https://www.ship-or-die.com/hackathon/verify.js";
const SITE_ID = "2f20361c4b90f3504b8f96a9dfdf3359b749626e";
const SCRIPT_ID = "tbca-hackathon-tracker";

type Status = "undecided" | "declined" | "loading" | "loaded" | "failed";

// Prelaunch placeholder only. Do not mount on a document handling source code.
export default function HackathonTracker() {
  const [status, setStatus] = useState<Status>("undecided");

  function allow() {
    if (document.getElementById(SCRIPT_ID)) return;
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.defer = true;
    script.src = TRACKER_SRC;
    script.setAttribute("data-site", SITE_ID);
    script.onload = () => setStatus("loaded");
    script.onerror = () => {
      script.remove();
      setStatus("failed");
    };
    setStatus("loading");
    document.head.appendChild(script);
  }

  const active = status === "loading" || status === "loaded";

  return (
    <section aria-label="Optional traffic verification" className="mx-auto max-w-4xl px-6 pb-8 text-sm text-slate-300">
      <div className="rounded-lg border border-slate-700 p-4">
        <h2 className="font-semibold text-slate-100">Hackathon traffic verification</h2>
        <p className="mt-2">With your permission, this page loads a third-party Ship or Die script to verify contest traffic. The provider may receive visit and browser information, including your IP address. See the <a className="underline" href="https://www.ship-or-die.com/privacy" target="_blank" rel="noreferrer">organizer privacy policy</a>. No source files or payments are accepted by this prelaunch application.</p>
        <p className="mt-2">Your choice applies to this page session; reloading the page resets it. You can continue without tracking.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {active ? (
            <button type="button" className="rounded border border-slate-500 px-3 py-2 focus-visible:outline-2" onClick={() => window.location.reload()}>Stop tracking and reload</button>
          ) : (
            <>
              <button type="button" className="rounded border border-emerald-400 px-3 py-2 text-emerald-300 focus-visible:outline-2" onClick={allow}>Allow traffic verification</button>
              <button type="button" className="rounded border border-slate-500 px-3 py-2 focus-visible:outline-2" onClick={() => setStatus("declined")}>Continue without tracking</button>
            </>
          )}
        </div>
        <p role="status" className="mt-2 text-slate-400">{status === "loaded" ? "Tracker script loaded; contest verification is separate." : status === "loading" ? "Loading tracker..." : status === "failed" ? "Tracker failed to load. You may retry or continue without it." : status === "declined" ? "Tracker not requested." : "Tracker not loaded."}</p>
      </div>
    </section>
  );
}
