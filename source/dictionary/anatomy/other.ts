//

import type {OtherAnatomy} from "../../function/anatomy";
import type {Kind} from "../../util/misc";


export class OtherAnatomyRelation implements Kind<"preposition" | "particle"> {

  public readonly kind: "preposition" | "particle";
  public readonly spelling: string;

  public constructor(initializer: Pick<OtherAnatomyRelation, "kind" | "spelling">) {
    this.kind = initializer.kind;
    this.spelling = initializer.spelling;
  }

  public toPlain(): OtherAnatomy {
    return {
      kind: this.kind,
      spelling: this.spelling
    };
  }

}
