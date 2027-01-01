//

import type {ExceptionalAnatomy} from "../../function/anatomy";


export class ExceptionalAnatomyRelation {

  public readonly kind: "exceptional";
  public readonly spelling: string;

  public constructor(initializer: Pick<ExceptionalAnatomyRelation, "spelling">) {
    this.kind = "exceptional";
    this.spelling = initializer.spelling;
  }

  public toPlain(): ExceptionalAnatomy {
    return {
      kind: "exceptional",
      spelling: this.spelling
    };
  }

}
