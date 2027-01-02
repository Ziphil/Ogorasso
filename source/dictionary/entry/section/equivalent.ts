//

import type {SectionKind} from "./section";


export interface Equivalent<K extends SectionKind = SectionKind> {

  readonly type: EquivalentTypeOf[K];
  readonly genre: string | null;
  readonly terms: ReadonlyArray<string>;
  readonly termString: string;
  readonly fozinic: boolean;
  readonly hidden: boolean;

}


export type EquivalentTypeOf = {
  word: ["noun", "water" | "fire" | "biclass"] | ["adjective"] | ["adverb", "simple" | "k"] | ["adpredicative"] | ["omnimodic"] | ["verb"] | ["interjection"] | ["preposition"] | ["particle"] | ["conjunction"] | ["functional"] | [],
  root: ["root"] | [],
  affix: ["affix"] | []
};
export type EquivalentType = EquivalentTypeOf[keyof EquivalentTypeOf];