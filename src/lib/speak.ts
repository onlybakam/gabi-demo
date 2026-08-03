// Speech uses the browser's built-in Web Speech API — no audio files, no
// network, no backend. This keeps the whole app static and demo-safe. When we
// add a backend later, this is where pre-rendered neural audio would slot in.

const LANG = "en-US";

// Voices we actively want, best first. Names differ per browser and OS, so this
// is a preference list rather than a single choice: the first one present wins.
// "Google ..." voices ship with Chrome, "Microsoft ... (Natural)" with Edge,
// and Samantha is the good macOS system voice Safari exposes.
const PREFERRED = [
  "Google US English",
  "Microsoft Aria Online (Natural) - English (United States)",
  "Microsoft Emma Online (Natural) - English (United States)",
  "Samantha",
  "Karen",
  "Moira",
  "Daniel",
];

// macOS installs a set of joke voices (singing, robotic, sound effects) that
// are unusable for teaching a child to read but sort alphabetically ahead of
// the real ones — "Bad News" would win a naive first-match search. Skip them.
const NOVELTY = new Set([
  "Albert",
  "Bad News",
  "Bahh",
  "Bells",
  "Boing",
  "Bubbles",
  "Cellos",
  "Good News",
  "Jester",
  "Organ",
  "Superstar",
  "Trinoids",
  "Whisper",
  "Wobble",
  "Zarvox",
]);

function pickVoice(voices: SpeechSynthesisVoice[]) {
  for (const name of PREFERRED) {
    const match = voices.find((v) => v.name === name);
    if (match) return match;
  }
  // Nothing from the list is installed: fall back to any English voice that
  // isn't a novelty one, preferring en-US.
  const english = voices.filter(
    (v) => v.lang.startsWith("en") && !NOVELTY.has(v.name),
  );
  return english.find((v) => v.lang.replace("_", "-") === LANG) ?? english[0];
}

function say(text: string, voices: SpeechSynthesisVoice[]) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LANG;
  utterance.rate = 0.8;
  const voice = pickVoice(voices);
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

export function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const synth = window.speechSynthesis;
  synth.cancel();

  // getVoices() is empty on first call in Chrome and Edge — the list loads
  // asynchronously and arrives via `voiceschanged`. Without this wait the very
  // first word ignores our choice and speaks in the browser default voice,
  // which is the whole problem we're fixing. Later calls hit the cached list
  // and speak immediately.
  const voices = synth.getVoices();
  if (voices.length > 0) {
    say(text, voices);
    return;
  }

  const onVoicesChanged = () => {
    synth.removeEventListener("voiceschanged", onVoicesChanged);
    say(text, synth.getVoices());
  };
  synth.addEventListener("voiceschanged", onVoicesChanged);
}
