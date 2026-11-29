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

export function createMatcher(type: WordType, ignoreOptions?: WordIgnoreOptions): Matcher {
  if (type === "exact") {
    const matcher = function (text: string, candidate: string): boolean {
      return candidate === text;
    };
    return matcher;
  } else if (type === "prefix") {
    const matcher = function (text: string, candidate: string): boolean {
      return candidate.startsWith(text);
    };
    return matcher;
  } else if (type === "suffix") {
    const matcher = function (text: string, candidate: string): boolean {
      return candidate.endsWith(text);
    };
    return matcher;
  } else if (type === "part") {
    const matcher = function (text: string, candidate: string): boolean {
      return candidate.includes(text);
    };
    return matcher;
  } else if (type === "regular") {
    const matcher = function (text: string, candidate: string): boolean {
      try {
        const regexp = new RegExp(text, (ignoreOptions?.case) ? "mi" : "m");
        return candidate.match(regexp) !== null;
      } catch (error) {
        return false;
      }
    };
    return matcher;
  } else {
    throw new Error("cannot happen");
  }
}

export function normalizeString(string: string, ignoreOptions?: WordIgnoreOptions): string {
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

export type Matcher = (text: string, candidate: string) => boolean;