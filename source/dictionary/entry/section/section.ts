//

import type {Equivalent} from "./equivalent";
import type {Information} from "./information";
import type {Phrase} from "./phrase";
import type {Relation} from "./relation";


export interface Section<K extends SectionKind = SectionKind> {

  readonly equivalents: ReadonlyArray<Equivalent<K>>;
  readonly informations: ReadonlyArray<Information>;
  readonly phrases: ReadonlyArray<Phrase>;
  readonly relations: ReadonlyArray<Relation<K>>;

}


export type SectionKind = "word" | "root" | "affix";