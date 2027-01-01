//

import type {CompoundAnatomyRelation} from "./compound";
import type {DefixAnatomyRelation} from "./defix";
import type {ExceptionalAnatomyRelation} from "./exceptional";
import type {LoanAnatomyRelation} from "./loan";
import type {SimplexAnatomyRelation} from "./simplex";

export * from "./compound";
export * from "./defix";
export * from "./exceptional";
export * from "./loan";
export * from "./simplex";


export type AnatomyRelation = SimplexAnatomyRelation | CompoundAnatomyRelation | ExceptionalAnatomyRelation | LoanAnatomyRelation | DefixAnatomyRelation;