//

import type {LoanAnatomy} from "../../function/anatomy";


export class LoanAnatomyRelation {

  public readonly kind: "loan";
  public readonly spelling: string;

  public constructor(initializer: Pick<LoanAnatomyRelation, "spelling">) {
    this.kind = "loan";
    this.spelling = initializer.spelling;
  }

  public toPlain(): LoanAnatomy {
    return {
      kind: "loan",
      spelling: this.spelling
    };
  }

}
