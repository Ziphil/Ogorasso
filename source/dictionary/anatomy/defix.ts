//

import type {DefixAnatomy} from "../../function/anatomy";
import type {Kind} from "../../util/misc";


export class DefixAnatomyRelation implements Kind<"preposition" | "particle"> {

  public readonly kind: "preposition" | "particle";
  public readonly spelling: string;

  public constructor(initializer: Pick<DefixAnatomyRelation, "kind" | "spelling">) {
    this.kind = initializer.kind;
    this.spelling = initializer.spelling;
  }

  public toPlain(): DefixAnatomy {
    return {
      kind: this.kind,
      spelling: this.spelling
    };
  }

}
