//

import type {Equivalent} from "./equivalent";
import type {Information} from "./information";
import type {Phrase} from "./phrase";
import type {Relation} from "./relation";


export interface Section {

  readonly equivalents: ReadonlyArray<Equivalent>;
  readonly informations: ReadonlyArray<Information>;
  readonly phrases: ReadonlyArray<Phrase>;
  readonly relations: ReadonlyArray<Relation>;

}
