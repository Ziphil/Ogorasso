//

import type {SimpleWord} from "../word";
import type {SectionKind} from "./section";


export interface Relation<K extends SectionKind = SectionKind> {

  readonly type: RelationTypeMap[K];
  readonly word: SimpleWord;

}


export type RelationTypeMap = {
  word: "synonymous" | "antonymous" | "interchangeable" | "other",
  root: "other",
  affix: "other"
};