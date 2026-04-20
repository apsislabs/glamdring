import { lookupDictionary } from "./dictionary";
import { phonemizeGrapheme } from "./graphemes";

type TextToken =
  | { type: "word"; value: string }
  | { type: "nonword"; value: string };

function splitText(text: string): TextToken[] {
  const rawTokens = text.match(/[A-Za-z']+|[^A-Za-z']+/g) ?? [];

  return rawTokens.map((token) => {
    if (/^[A-Za-z']+$/.test(token)) {
      return { type: "word", value: token } as const;
    }

    return { type: "nonword", value: token } as const;
  });
}

function normalizePhonemeStream(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function phonemizeWord(word: string): string {
  const dictResult = lookupDictionary(word);
  if (dictResult != null) {
    return dictResult;
  }

  return phonemizeGrapheme(word);
}

export function phonemize(text: string): string {
  const tokens = splitText(text);
  const parts: string[] = [];

  for (const token of tokens) {
    if (token.type === "word") {
      parts.push(phonemizeWord(token.value));
    } else {
      parts.push(token.value);
    }
  }

  return normalizePhonemeStream(parts.join(""));
}
