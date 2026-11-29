//

import {Kind} from "../../util/misc";
import {Word} from "../entry";
import {WordMatch} from "./type";


export class ExactWordParameter implements Kind<"exact"> {

  public readonly kind: "exact";
  public readonly number: number;

  public constructor(number: number) {
    this.kind = "exact";
    this.number = number;
  }

  public match(word: Word): Array<WordMatch> {
    const matches = [] as Array<WordMatch>;
    if (word.number === this.number) {
      matches.push({kind: "direct"});
    }
    return matches;
  }

}