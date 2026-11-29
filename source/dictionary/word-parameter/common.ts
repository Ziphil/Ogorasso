//

import {Inflection} from "../../function";
import {Word} from "../entry";


export abstract class WordParameter {

  public abstract match(word: Word): Array<WordMatch>;

}


export const WORD_MODES = ["spelling", "term", "both"] as const;
export type WordMode = (typeof WORD_MODES)[number];

export const WORD_TYPES = ["exact", "prefix", "suffix", "part", "regular"] as const;
export type WordType = (typeof WORD_TYPES)[number];

export type WordIgnoreOptions = Readonly<Record<"case" | "diacritic" | "space" | "wave", boolean>>;

export type DirectWordMatch = {
  kind: "direct"
};
export type InflectionWordMatch = {
  kind: "inflection",
  inflection: Inflection
};
export type WordMatch = DirectWordMatch | InflectionWordMatch;