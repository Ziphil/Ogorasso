//

import {Word} from "../entry";


export abstract class WordParameter {

  public abstract match(word: Word): boolean;

}


export function createCandidates(word: Word, mode: WordMode): ReadonlyArray<string> {
  if (mode === "spelling") {
    return [word.spelling];
  } else if (mode === "term") {
    return word.sections.flatMap((section) => section.equivalents.flatMap((equivalent) => equivalent.terms));
  } else if (mode === "both") {
    return [word.spelling, ...word.sections.flatMap((section) => section.equivalents.flatMap((equivalent) => equivalent.terms))];
  } else {
    throw new Error("cannot happen");
  }
}

export function createMatcher(text: string, type: WordType, ignoreOptions: WordIgnoreOptions): Matcher {
  if (type === "exact") {
    const normalizedText = normalizeString(text, ignoreOptions);
    const matcher = function (candidate: string): boolean {
      return normalizeString(candidate, ignoreOptions) === normalizedText;
    };
    return matcher;
  } else if (type === "prefix") {
    const normalizedText = normalizeString(text, ignoreOptions);
    const matcher = function (candidate: string): boolean {
      return normalizeString(candidate, ignoreOptions).startsWith(normalizedText);
    };
    return matcher;
  } else if (type === "suffix") {
    const normalizedText = normalizeString(text, ignoreOptions);
    const matcher = function (candidate: string): boolean {
      return normalizeString(candidate, ignoreOptions).endsWith(normalizedText);
    };
    return matcher;
  } else if (type === "part") {
    const normalizedText = normalizeString(text, ignoreOptions);
    const matcher = function (candidate: string): boolean {
      return normalizeString(candidate, ignoreOptions).includes(normalizedText);
    };
    return matcher;
  } else if (type === "regular") {
    const regexp = createRegExp(normalizeString(text, {...ignoreOptions, case: false}), ignoreOptions.case);
    const matcher = function (candidate: string): boolean {
      if (regexp !== null) {
        return regexp.test(normalizeString(candidate, ignoreOptions));
      } else {
        return false;
      }
    };
    return matcher;
  } else {
    throw new Error("cannot happen");
  }
}

function createRegExp(pattern: string, ignoreCase: boolean): RegExp | null {
  try {
    return new RegExp(pattern, (ignoreCase) ? "mi" : "m");
  } catch (error) {
    return null;
  }
}

function normalizeString(string: string, ignoreOptions?: WordIgnoreOptions): string {
  if (ignoreOptions !== undefined) {
    if (ignoreOptions.case) {
      string = string.toLowerCase();
    }
    if (ignoreOptions.diacritic) {
      string = string.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }
    if (ignoreOptions.space) {
      string = string.replace(/\s/g, "");
    }
    if (ignoreOptions.wave) {
      string = string.replace(/～/g, "");
    }
  }
  return string;
}

export const WORD_MODES = ["spelling", "term", "both"] as const;
export type WordMode = (typeof WORD_MODES)[number];

export const WORD_TYPES = ["exact", "prefix", "suffix", "part", "regular"] as const;
export type WordType = (typeof WORD_TYPES)[number];

export type WordIgnoreOptions = Readonly<Record<"case" | "diacritic" | "space" | "wave", boolean>>;

export type Matcher = (candidate: string) => boolean;