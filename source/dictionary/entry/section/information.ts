//

import type {Kind} from "../../../util/misc";
import type{SimpleWord} from "../word";


export interface ComparisonInformation extends Kind<"comparison"> {

  readonly kind: "comparison";
  readonly comparedWords: ReadonlyArray<SimpleWord>;
  readonly text: string;
  readonly hidden: boolean;

}


export interface OtherInformation extends Kind<"meaning" | "usage" | "etymology" | "note" | "other"> {

  readonly kind: "meaning" | "usage" | "etymology" | "note" | "other";
  readonly text: string;
  readonly hidden: boolean;

}


export type Information = ComparisonInformation | OtherInformation;