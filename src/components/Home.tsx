"use client";

// The home screen. Same component as before, with two additions passed down
// from the server: `firstName` (from Omega's access-control cookie) and `env`
// (which environment and deployment is serving this page). Both are plain props
// here — this component has no idea where they came from, and no way to read
// either one itself.

import { useEffect, useState } from "react";
import { curriculum } from "@/lib/curriculum";
import { loadProgress, type Progress } from "@/lib/progress";
import type { EnvBadge } from "@/lib/environment";
import Player from "@/components/Player";
import EnvBanner from "@/components/EnvBanner";

export default function Home({
  firstName,
  env,
}: {
  firstName: string | null;
  env: EnvBadge;
}) {
  const [progress, setProgress] = useState<Progress>({});
  const [activeSet, setActiveSet] = useState<string | null>(null);

  // Reload progress whenever we return from a round.
  useEffect(() => {
    if (!activeSet) setProgress(loadProgress());
  }, [activeSet]);

  // Suggest the set shown the fewest times, so one tap starts the right round.
  const nextSet = [...curriculum].sort(
    (a, b) => (progress[a.id] ?? 0) - (progress[b.id] ?? 0),
  )[0];

  // Rounds finished across every set, so the footer has something to show for
  // the practice rather than only explaining where progress is kept.
  const totalRounds = Object.values(progress).reduce((sum, n) => sum + n, 0);

  if (activeSet) {
    return <Player setId={activeSet} onExit={() => setActiveSet(null)} />;
  }

  return (
    <div className={`${env.wash} min-h-screen`}>
      <EnvBanner env={env} firstName={firstName} />
      <main className="mx-auto w-full max-w-xl px-6 py-14">
        <header className="mb-12 text-center">
          {/* The greeting is its own line in normal dark text. It used to be
              folded into the grey subtitle, where it disappeared on a
              projector. */}
          {firstName && (
            <p className="mb-2 text-lg font-semibold">Hi, {firstName}.</p>
          )}
          <h1 className="text-4xl font-bold tracking-tight">Gabi Lee</h1>
          <p className="mt-2 text-muted">
            First words, five seconds at a time.
          </p>
        </header>

        <section className="mb-14 rounded-3xl border border-line bg-white p-8 text-center">
          <p className="text-sm uppercase tracking-widest text-muted">Tap to start</p>
          <p className="mt-3 text-2xl font-semibold">{nextSet.title}</p>
          <button
            onClick={() => setActiveSet(nextSet.id)}
            className="mt-6 rounded-full bg-word px-10 py-4 text-lg font-semibold text-white transition hover:opacity-90"
          >
            Start round
          </button>
        </section>

        <section>
          <h2 className="mb-4 text-sm uppercase tracking-widest text-muted">The word sets</h2>
          <ul className="divide-y divide-line">
            {curriculum.map((set) => (
              <li key={set.id} className="flex items-center justify-between py-4">
                <div>
                  <p className="text-lg font-medium">{set.title}</p>
                  <p className="text-sm text-muted">
                    {set.words.map((w) => w.show).join(" · ")}
                  </p>
                </div>
                <button
                  onClick={() => setActiveSet(set.id)}
                  className="shrink-0 rounded-full border border-line px-5 py-2 text-sm font-medium transition hover:border-word hover:text-word"
                >
                  {progress[set.id] ? `Round ${progress[set.id] + 1}` : "Start"}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-16 text-center text-xs text-muted">
          {totalRounds > 0 && (
            <p className="mb-1 font-semibold text-word">
              {totalRounds} {totalRounds === 1 ? "round" : "rounds"} so far.
            </p>
          )}
          Progress is saved on this device.
        </footer>
      </main>
    </div>
  );
}
