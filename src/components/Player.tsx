"use client";

import { useEffect, useState } from "react";
import { curriculum } from "@/lib/curriculum";
import { recordRound } from "@/lib/progress";
import { speak } from "@/lib/speak";

const PASSES = 3;
const MS_PER_WORD = 1100;

export default function Player({
  setId,
  onExit,
}: {
  setId: string;
  onExit: () => void;
}) {
  const set = curriculum.find((s) => s.id === setId)!;
  // The round is three passes through the five words, one word at a time.
  const sequence = Array.from({ length: PASSES }, () => set.words).flat();
  const [index, setIndex] = useState(0);
  const done = index >= sequence.length;

  useEffect(() => {
    if (done) {
      recordRound(setId);
      const timer = setTimeout(onExit, 900);
      return () => clearTimeout(timer);
    }
    speak(sequence[index].say);
    const timer = setTimeout(() => setIndex((i) => i + 1), MS_PER_WORD);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center">
      <button
        onClick={onExit}
        aria-label="Salir"
        className="absolute top-6 right-8 text-3xl text-muted hover:text-foreground"
      >
        ✕
      </button>
      {done ? (
        <span className="text-4xl text-muted">¡Muy bien! 🎉</span>
      ) : (
        <span className="flash-word select-none">{sequence[index].show}</span>
      )}
    </div>
  );
}
