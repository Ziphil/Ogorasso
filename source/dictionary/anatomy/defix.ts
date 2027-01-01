//

import type {DefixAnatomy} from "../../function/anatomy";


export class DefixAnatomyRelation {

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
