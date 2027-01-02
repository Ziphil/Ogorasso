//

import type {SimpleWord} from "../word";
import type {SectionKind} from "./section";


export interface Relation<K extends SectionKind = SectionKind> {

  readonly type: RelationTypeOf[K];
  readonly word: SimpleWord;

}


export type RelationTypeOf = {
  word: "synonymous" | "antonymous" | "interchangeable" | "other",
  root: "other",
  affix: "other"
};
export type RelationType = RelationTypeOf[keyof RelationTypeOf];