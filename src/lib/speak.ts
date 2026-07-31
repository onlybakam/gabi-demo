// Speech uses the browser's built-in Web Speech API — no audio files, no
// network, no backend. This keeps the whole app static and demo-safe. When we
// add a backend later, this is where pre-rendered neural audio would slot in.

export function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-MX";
  utterance.rate = 0.8;
  const spanishVoice = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang.startsWith("es"));
  if (spanishVoice) utterance.voice = spanishVoice;
  window.speechSynthesis.speak(utterance);
}
