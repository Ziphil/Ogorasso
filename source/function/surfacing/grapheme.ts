//


const VOWEL_CODES = createCodeSet(["е", "и", "о", "у", "а"]);
const WEAK_CONSONANT_CODES = createCodeSet(["й", "ў", "ъ"]);
const LONG_DIACRITIC_CODES = createCodeSet(["\u0302", "\u0300"]);

export type Grapheme = string;

export function toGraphemes(text: string): Array<Grapheme> {
  const result = [] as Array<Grapheme>;
  for (let index = 0 ; index < text.length ; index ++) {
    if (LONG_DIACRITIC_CODES.has(text.charCodeAt(index + 1))) {
      result.push(text.substring(index, index + 2));
      index ++;
    } else {
      result.push(text[index]);
    }
  }
  return result;
}

export function isVowel(grapheme: Grapheme): boolean {
  return VOWEL_CODES.has(grapheme.charCodeAt(0));
}

export function isLongVowel(grapheme: Grapheme): boolean {
  return isVowel(grapheme) && LONG_DIACRITIC_CODES.has(grapheme.charCodeAt(1));
}

export function isCircumflexVowel(grapheme: Grapheme): boolean {
  return isVowel(grapheme) && grapheme[1] === "\u0302";
}

export function isSolidLongVowel(grapheme: Grapheme): boolean {
  return isLongVowel(grapheme) && grapheme !== "а";
}

export function isSolidCircumflexVowel(grapheme: Grapheme): boolean {
  return isCircumflexVowel(grapheme) && grapheme !== "а";
}

export function isConsonant(grapheme: Grapheme): boolean {
  return !isVowel(grapheme);
}

export function isWeakConsonant(grapheme: Grapheme | undefined): boolean {
  return grapheme !== undefined && grapheme.length === 1 && WEAK_CONSONANT_CODES.has(grapheme.charCodeAt(0));
}

export function isSolidWeakConsonant(grapheme: Grapheme): boolean {
  return isWeakConsonant(grapheme) && grapheme !== "ъ";
}

export function extractLetter(grapheme: Grapheme): string {
  return grapheme[0];
}

export function extractDiacritic(grapheme: Grapheme): string | null {
  return grapheme[1] ?? null;
}

function createCodeSet(chars: ReadonlyArray<string>): ReadonlySet<number> {
  return new Set(chars.map((char) => char.charCodeAt(0)));
}