//

import {assertNever} from "../../util/misc";
import {Anatomy} from "../anatomy";
import {getInflectionSort} from "./form";
import {AdverbType, Case, Definiteness, Gender, Person, Phoricity, Tense, Voice} from "./type";


const PERSONAL_SHORT_SUBSTANT_SPELLINGS = new Set([
  "ѐ", "зѐ", "шѐ", "бамѐ", "цѐ"
]);
const DEMONSTRATIVE_SHORT_PROSUBSTANT_SPELLINGS = new Set([
  "хѐ", "тѐ", "ѝ", "кѐ", "фѐ", "аффѐ", "нѐ", "аннѐ", "ажжѐ"
]);

/** 与えられた語形成情報に対して、与えられた屈折種が文法的に可能かどうか (文法的可能性) を判定します。
 * 引数の `InflectionForPossibility` 型には省略可能プロパティが含まれていますが、これらのプロパティの値は文法的可能性に関与しないことを意味しています。
 * ここに `Inflection` 型の値をそのまま渡せるようになっています。 */
export function isInflectionPossible(anatomy: Anatomy, inflection: InflectionForPossibility): boolean {
  const inflectionSort = getInflectionSort(anatomy);
  if (inflectionSort === inflection.sort) {
    if (anatomy.kind === "simplex") {
      if (inflection.sort === "substant") {
        if (inflection.category === "base") {
          return inflection.short === false;
        } else {
          return true;
        }
      } else if (inflection.sort === "verbant") {
        if (inflection.category === "noun") {
          return inflection.gender === "fire" && inflection.definiteness === "indefinite";
        } else {
          return true;
        }
      } else {
        return assertNever(inflection);
      }
    } else if (anatomy.kind === "exceptional") {
      if (inflection.sort === "substant") {
        if (inflection.category === "base") {
          const short = isSubstantBaseFormShort(anatomy);
          if (inflection.definiteness === "indefinite") {
            return inflection.short === short && !DEMONSTRATIVE_SHORT_PROSUBSTANT_SPELLINGS.has(anatomy.spelling);
          } else if (inflection.definiteness === "definite") {
            return false;
          } else {
            return assertNever(inflection.definiteness);
          }
        } else if (inflection.category === "adjective") {
          return false;
        } else if (inflection.category === "adverb") {
          return false;
        } else if (inflection.category === "prepositional") {
          return PERSONAL_SHORT_SUBSTANT_SPELLINGS.has(anatomy.spelling) || DEMONSTRATIVE_SHORT_PROSUBSTANT_SPELLINGS.has(anatomy.spelling);
        } else {
          return assertNever(inflection);
        }
      } else if (inflection.sort === "verbant") {
        if (inflection.voice === "active") {
          if (inflection.category === "noun") {
            return inflection.gender === "fire" && inflection.definiteness === "indefinite";
          } else {
            return true;
          }
        } else if (inflection.voice === "passive") {
          return false;
        } else {
          return assertNever(inflection.voice);
        }
      } else {
        return assertNever(inflection);
      }
    } else if (anatomy.kind === "loan") {
      return false;
    } else if (anatomy.kind === "compound") {
      return false;
    } else if (anatomy.kind === "preposition") {
      return false;
    } else if (anatomy.kind === "particle") {
      return false;
    } else {
      return assertNever(anatomy.kind);
    }
  } else {
    return false;
  }
}

/** 体言基本形が短屈折するかどうかを判定します。*/
export function isSubstantBaseFormShort(anatomy: Anatomy): boolean {
  const short = anatomy.kind === "exceptional" && (PERSONAL_SHORT_SUBSTANT_SPELLINGS.has(anatomy.spelling) || anatomy.spelling === "у");
  return short;
}

export type SubstantInflectionForPossibility = {
  sort: "substant",
  category: "base",
  phoricity?: Phoricity,
  gender?: Gender,
  case?: Case,
  definiteness: Definiteness,
  short: boolean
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
  type?: AdverbType
} | {
  sort: "substant",
  category: "prepositional",
  gender?: Gender
};
export type VerbantInflectionForPossibility = {
  sort: "verbant",
  category: "base",
  voice: Voice,
  tense?: Tense,
  person?: Person,
  gender?: Gender
} | {
  sort: "verbant",
  category: "noun",
  voice: Voice,
  phoricity?: Phoricity,
  gender: Gender,
  case?: Case,
  definiteness: Definiteness
} | {
  sort: "verbant",
  category: "adjective",
  voice: Voice,
  phoricity?: Phoricity,
  gender?: Gender,
  case?: Case,
  definiteness?: Definiteness
};
export type InflectionForPossibility = SubstantInflectionForPossibility | VerbantInflectionForPossibility;