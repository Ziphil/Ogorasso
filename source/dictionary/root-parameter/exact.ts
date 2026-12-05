//

import {Kind} from "../../util/misc";
import {RootEntry} from "../entry";
import {RootMatch} from "./type";


export class ExactRootParameter implements Kind<"exact"> {

  public readonly kind: "exact";
  public readonly number: number;

  public constructor(number: number) {
    this.kind = "exact";
    this.number = number;
  }

  public match(root: RootEntry): Array<RootMatch> {
    const matches = [] as Array<RootMatch>;
    if (root.number === this.number) {
      matches.push({kind: "direct"});
    }
    return matches;
  }

}