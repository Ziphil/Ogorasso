//

import type {SimpleWord} from "../word";


export interface ComparisonInformation {

  readonly type: "comparison";
  readonly comparedWords: ReadonlyArray<SimpleWord>;
  readonly text: string;
  readonly hidden: boolean;

}


export interface OtherInformation {

  readonly type: "meaning" | "usage" | "etymology" | "note" | "other";
  readonly text: string;
  readonly hidden: boolean;

}


export type Information = ComparisonInformation | OtherInformation;