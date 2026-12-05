//

import {Grapheme, toGraphemes} from "./grapheme";


const MERGER_MAP = createCodeMap([
  ["ҫ", "с"],
  ["ҙ", "з"],
  ["ӟ", "з"],
  ["ӝ", "ж"]
]);

export function surfaceMerger(text: string): string {
  return surfaceMergerOnGraphemes(toGraphemes(text)).join("");
}

export function surfaceMergerOnGraphemes(sourceGraphemes: ReadonlyArray<Grapheme>): Array<Grapheme> {
  const graphemes = [...sourceGraphemes];
  let index = 0;
  while (index < graphemes.length) {
    const grapheme = graphemes[index];
    const replacement = (grapheme.length === 1) ? MERGER_MAP.get(grapheme.charCodeAt(0)) : undefined;
    if (replacement !== undefined) {
      graphemes.splice(index, 1, replacement);
    }
    index ++;
  }
  return graphemes;
}

function createCodeMap(entries: ReadonlyArray<[string, string]>): ReadonlyMap<number, string> {
  return new Map(entries.map(([char, replacement]) => [char.charCodeAt(0), replacement]));
}
