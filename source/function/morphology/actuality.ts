//

import type {EquivalentTypeOf} from "../../dictionary";
import {assertNever} from "../../util/misc";
import {AdverbType, Case, Definiteness, Gender, Person, Phoricity, Tense, Voice} from "./type";


/** 与えられた語義欄の種類の配列に対して、与えられた屈折種が実際に使われ得るものかどうか (実在性) を判定します。
 * 引数の `InflectionForActuality` 型には省略可能プロパティが含まれていますが、これらのプロパティの値は文法的可能性に関与しないことを意味しています。
 * ここに `Inflection` 型の値をそのまま渡せるようになっています。 */
export function isInflectionActual(equivalentTypes: ReadonlyArray<EquivalentTypeOf["word"]>, inflection: InflectionForActuality): boolean {
  if (inflection.sort === "substant") {
    if (inflection.category === "base") {
      return equivalentTypes.some((type) => type[0] === "adjective" || (type[0] === "noun" && (type[1] === inflection.gender || type[1] === "biclass")));
    } else if (inflection.category === "adjective") {
      return equivalentTypes.some((type) => type[0] === "adjective" || type[0] === "noun");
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

export type SubstantInflectionForActuality = {
  sort: "substant",
  category: "base",
  phoricity?: Phoricity,
  gender: Gender,
  case?: Case,
  definiteness?: Definiteness,
  short?: boolean
} | {
  sort: "substant",
  category: "adjective",
  phoricity?: Phoricity,
  gender?: Gender,
  case?: Case,
  definiteness?: Definiteness
} | {
  sort: "substant",
  category: "adverb",
  type: AdverbType
} | {
  sort: "substant",
  category: "prepositional",
  gender?: Gender
};
export type VerbantInflectionForActuality = {
  sort: "verbant",
  category?: "base",
  voice?: Voice,
  tense?: Tense,
  person?: Person,
  gender?: Gender
} | {
  sort: "verbant",
  category?: "noun",
  voice?: Voice,
  phoricity?: Phoricity,
  gender?: Gender,
  case?: Case,
  definiteness?: Definiteness
} | {
  sort: "verbant",
  category?: "adjective",
  voice?: Voice,
  phoricity?: Phoricity,
  gender?: Gender,
  case?: Case,
  definiteness?: Definiteness
};;
export type InflectionForActuality = SubstantInflectionForActuality | VerbantInflectionForActuality;