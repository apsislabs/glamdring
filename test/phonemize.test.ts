import { describe, expect, test } from "bun:test";
import { phonemize } from "../src/index";

describe("phonemize", () => {
  test("uses dictionary pronunciations and preserves punctuation", () => {
    expect(phonemize("Hello, world!")).toBe("həlˈoʊ, wˈɜːld!");
  });

  test("falls back to lowercase dictionary lookup for contractions", () => {
    expect(phonemize("Can't")).toBe("kænt");
  });

  test("falls back to grapheme rules for out-of-dictionary words", () => {
    expect(phonemize("xyz")).toBe("zjz");
  });

  test("normalizes repeated whitespace without splitting IPA graphemes", () => {
    expect(phonemize("  hi...  ")).toBe("hˈaɪ...");
  });
});
