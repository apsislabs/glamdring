function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/['’]/g, "").replace(/[^a-z]/g, "");
}

function isVowelLetter(char: string | undefined): boolean {
  return !!char && /[aeiouy]/.test(char);
}

const EXCEPTIONS: Record<string, string> = {
  one: "wʌn",
  once: "wʌns",
  two: "tuː",
  who: "huː",
  said: "sɛd",
  says: "sɛz",
  busy: "bɪzi",
  women: "wɪmɪn",
  choir: "kwaɪɚ",
  colonel: "kɝnəl",
  yacht: "jɑt",
  queue: "kjuː",
  laugh: "læf",
  cough: "kɔf",
  though: "ðoʊ",
  through: "θɹuː",
  rough: "ɹʌf",
  enough: "ɪnʌf",
  thought: "θɔt",
};

const MULTI_GRAPHEMES = [
  "ation",
  "tion",
  "sion",
  "ture",
  "eigh",
  "igh",
  "ough",
  "dge",
  "tch",
  "ph",
  "sh",
  "ch",
  "th",
  "gh",
  "ng",
  "ck",
  "qu",
  "ee",
  "oo",
  "ea",
  "ai",
  "ay",
  "oa",
  "ow",
  "ou",
  "oi",
  "oy",
  "au",
  "aw",
  "ew",
].sort((a, b) => b.length - a.length);

function tokenizeGraphemes(word: string): string[] {
  const out: string[] = [];
  let i = 0;

  while (i < word.length) {
    let matched: string | null = null;

    for (const grapheme of MULTI_GRAPHEMES) {
      if (word.startsWith(grapheme, i)) {
        matched = grapheme;
        break;
      }
    }

    if (matched) {
      out.push(matched);
      i += matched.length;
    } else {
      out.push(word[i]);
      i += 1;
    }
  }

  return out;
}

function collapseIpa(ipa: string): string {
  return ipa
    .replace(/(.)\1{2,}/g, "$1")
    .replace(/jj/g, "j")
    .replace(/kk/g, "k")
    .replace(/ss/g, "s")
    .replace(/tt/g, "t")
    .trim();
}

export function phonemizeGrapheme(rawWord: string): string {
  const word = normalizeWord(rawWord);

  if (!word) return rawWord;
  if (EXCEPTIONS[word]) return EXCEPTIONS[word];

  const tokens = tokenizeGraphemes(word);
  const phonemes: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const cur = tokens[i];
    const next = tokens[i + 1] ?? "";
    const next2 = tokens[i + 2] ?? "";
    const atStart = i === 0;
    const atEnd = i === tokens.length - 1;

    if (cur === "ation") {
      phonemes.push("eɪ", "ʃ", "ə", "n");
      continue;
    }

    if (cur === "tion") {
      phonemes.push("ʃ", "ə", "n");
      continue;
    }

    if (cur === "sion") {
      phonemes.push("ʒ", "ə", "n");
      continue;
    }

    if (cur === "ture") {
      phonemes.push("t", "ʃ", "ɚ");
      continue;
    }

    if (cur === "ph") {
      phonemes.push("f");
      continue;
    }

    if (cur === "sh") {
      phonemes.push("ʃ");
      continue;
    }

    if (cur === "ch") {
      phonemes.push("tʃ");
      continue;
    }

    if (cur === "th") {
      phonemes.push("θ");
      continue;
    }

    if (cur === "ng") {
      phonemes.push("ŋ");
      continue;
    }

    if (cur === "ck") {
      phonemes.push("k");
      continue;
    }

    if (cur === "qu") {
      phonemes.push("k", "w");
      continue;
    }

    if (cur === "ee") {
      phonemes.push("iː");
      continue;
    }

    if (cur === "oo") {
      phonemes.push("uː");
      continue;
    }

    if (cur === "ea") {
      phonemes.push("iː");
      continue;
    }

    if (cur === "ai" || cur === "ay") {
      phonemes.push("eɪ");
      continue;
    }

    if (cur === "oa") {
      phonemes.push("oʊ");
      continue;
    }

    if (cur === "oi" || cur === "oy") {
      phonemes.push("ɔɪ");
      continue;
    }

    if (cur === "au" || cur === "aw") {
      phonemes.push("ɔ");
      continue;
    }

    if (cur === "ew") {
      phonemes.push("juː");
      continue;
    }

    if (cur === "ow") {
      phonemes.push(atEnd ? "oʊ" : "aʊ");
      continue;
    }

    if (cur === "ou") {
      phonemes.push("aʊ");
      continue;
    }

    if (cur === "igh") {
      phonemes.push("aɪ");
      continue;
    }

    if (cur === "eigh") {
      phonemes.push("eɪ");
      continue;
    }

    if (cur === "dge") {
      phonemes.push("dʒ");
      continue;
    }

    if (cur === "tch") {
      phonemes.push("tʃ");
      continue;
    }

    if (cur === "ough") {
      phonemes.push("ʌ", "f");
      continue;
    }

    if (cur === "gh") {
      if (atEnd) continue;
      phonemes.push("g");
      continue;
    }

    if (cur === "c") {
      phonemes.push(["e", "i", "y"].includes(next) ? "s" : "k");
      continue;
    }

    if (cur === "g") {
      phonemes.push(["e", "i", "y"].includes(next) ? "dʒ" : "g");
      continue;
    }

    if (cur === "x") {
      phonemes.push(...(atStart ? ["z"] : ["k", "s"]));
      continue;
    }

    if (cur === "y") {
      phonemes.push(atEnd ? "i" : "j");
      continue;
    }

    if (cur === "a") {
      const silentEPattern =
        next && !isVowelLetter(next) && next2 === "e" && i + 2 === tokens.length - 1;

      phonemes.push(silentEPattern ? "eɪ" : "æ");
      continue;
    }

    if (cur === "e") {
      if (atEnd) continue;
      phonemes.push("ɛ");
      continue;
    }

    if (cur === "i") {
      const silentEPattern =
        next && !isVowelLetter(next) && next2 === "e" && i + 2 === tokens.length - 1;

      phonemes.push(silentEPattern ? "aɪ" : "ɪ");
      continue;
    }

    if (cur === "o") {
      const silentEPattern =
        next && !isVowelLetter(next) && next2 === "e" && i + 2 === tokens.length - 1;

      phonemes.push(silentEPattern ? "oʊ" : "ɑ");
      continue;
    }

    if (cur === "u") {
      const silentEPattern =
        next && !isVowelLetter(next) && next2 === "e" && i + 2 === tokens.length - 1;

      phonemes.push(silentEPattern ? "juː" : "ʌ");
      continue;
    }

    if (cur === "b") {
      phonemes.push("b");
      continue;
    }

    if (cur === "d") {
      phonemes.push("d");
      continue;
    }

    if (cur === "f") {
      phonemes.push("f");
      continue;
    }

    if (cur === "h") {
      phonemes.push("h");
      continue;
    }

    if (cur === "j") {
      phonemes.push("dʒ");
      continue;
    }

    if (cur === "k") {
      if (!(atStart && next === "n")) {
        phonemes.push("k");
      }
      continue;
    }

    if (cur === "l") {
      phonemes.push("l");
      continue;
    }

    if (cur === "m") {
      phonemes.push("m");
      continue;
    }

    if (cur === "n") {
      phonemes.push("n");
      continue;
    }

    if (cur === "p") {
      if (!(atStart && next === "s")) {
        phonemes.push("p");
      }
      continue;
    }

    if (cur === "q") {
      phonemes.push("k");
      continue;
    }

    if (cur === "r") {
      phonemes.push("ɹ");
      continue;
    }

    if (cur === "s") {
      phonemes.push("s");
      continue;
    }

    if (cur === "t") {
      phonemes.push("t");
      continue;
    }

    if (cur === "v") {
      phonemes.push("v");
      continue;
    }

    if (cur === "w") {
      if (!(atStart && next === "r")) {
        phonemes.push("w");
      }
      continue;
    }

    if (cur === "z") {
      phonemes.push("z");
      continue;
    }
  }

  return collapseIpa(phonemes.join(""));
}
