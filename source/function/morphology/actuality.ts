//

import type {EquivalentTypeOf} from "../../dictionary";
import {assertNever} from "../../util/misc";
import {AdverbType, Gender} from "./type";


export type SubstantInflectionForActuality = {
  sort: "substant",
  category: "base",
  gender: Gender
} | {
  sort: "substant",
  category: "adjective"
} | {
  sort: "substant",
  category: "adverb",
  type: AdverbType
} | {
  sort: "substant",
  category: "prepositional"
};
export type VerbantInflectionForActuality = {
  sort: "verbant"
};
export type InflectionForActuality = SubstantInflectionForActuality | VerbantInflectionForActuality;

/** 与えられた語義欄の種類の配列に対して、与えられた屈折種が実際に使われ得るものかどうかを判定します。 */
export function isInflectionActual(equivalentTypes: ReadonlyArray<EquivalentTypeOf["word"]>, inflection: InflectionForActuality): boolean {
  if (inflection.sort === "substant") {
    if (inflection.category === "base") {
      return equivalentTypes.some((type) => type[0] === "adjective" || (type[0] === "noun" && (type[1] === inflection.gender || type[1] === "biclass")));
    } else if (inflection.category === "adjective") {
      return true;
    } else if (inflection.category === "adverb") {
      return equivalentTypes.some((type) => type[0] === "adverb" && type[1] === inflection.type);
    } else if (inflection.category === "prepositional") {
      return equivalentTypes.some((type) => type[0] === "adpredicative" || type[0] === "omnimodic");
    } else {
      return assertNever(inflection);
    }
  } else if (inflection.sort === "verbant") {
    return true;
  } else {
    return assertNever(inflection);
  }
}