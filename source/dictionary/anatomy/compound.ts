//

import type {CompoundAnatomy} from "../../function/anatomy";
import type {Kind} from "../../util/misc";
import type {Word} from "../entry";


export class CompoundAnatomyRelation implements Kind<"compound"> {

  public readonly kind: "compound";
  public readonly constituents: ReadonlyArray<Word>;

  public constructor(initializer: Pick<CompoundAnatomyRelation, "constituents">) {
    this.kind = "compound";
    this.constituents = initializer.constituents;
  }

  public toPlain(): CompoundAnatomy | null {
    const constituents = this.constituents.map((constituent) => constituent.anatomy?.toPlain() ?? null);
    if (constituents.every((constituent) => constituent !== null)) {
      return {
        kind: "compound",
        constituents
      };
    } else {
      return null;
    }
  }

}
