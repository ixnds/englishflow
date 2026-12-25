/**
 * Human-first Web Speech API helper.
 * Scores device voices to prioritize Neural / Natural / Enhanced voices
 * (e.g., iOS Samantha/Ava/Daniel, Edge Online Natural, Chrome Google US English)
 * and supports multi-speaker contrast for realistic Listening dialogues.
 */

function scoreVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  const lang = v.lang.toLowerCase();
  if (!lang.startsWith("en")) return -1;

  let score = 0;
  if (lang === "en-us" || lang === "en-ca") score += 25;
  else if (lang.startsWith("en-gb")) score += 20;
  else score += 10;

  if (
    name.includes("natural") ||
    name.includes("neural") ||
    name.includes("premium") ||
    name.includes("enhanced")
  ) {
    score += 100;
  }
  if (
    name.includes("ava") ||
    name.includes("samantha") ||
    name.includes("allison") ||
    name.includes("daniel") ||
    name.includes("arthur") ||
    name.includes("karen") ||
    name.includes("jenny") ||
    name.includes("aria") ||
    name.includes("google us english") ||
    name.includes("google uk english")
  ) {
    score += 65;
  }
  if (name.includes("compact") || name.includes("espeak")) {
    score -= 40;
  }
  return score;
}

function getRankedEnglishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const all = window.speechSynthesis.getVoices();
  return all
    .filter((v) => v.lang.toLowerCase().startsWith("en"))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));
}

export function speakEnglish(
  text: string,
  options?: { rate?: number; speakerIndex?: number; onEnd?: () => void }
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options?.onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = options?.rate ?? 0.96;

    const ranked = getRankedEnglishVoices();
    const spIdx = options?.speakerIndex ?? 0;
    if (ranked.length > 0) {
      utterance.voice = ranked[spIdx % ranked.length];
    }
    // Slight natural pitch variation between speakers if only 1 voice is installed
    utterance.pitch = spIdx % 2 === 1 ? 1.06 : 0.98;

    if (options?.onEnd) {
      utterance.onend = options.onEnd;
      utterance.onerror = options.onEnd;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onEnd?.();
  }
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
