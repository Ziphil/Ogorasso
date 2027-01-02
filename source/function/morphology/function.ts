//

import {assertNever} from "../../util/misc";
import {Inflection, InflectionDescriptor} from "./type";


export function toInflectionDescriptor(inflection: Inflection): InflectionDescriptor {
  if (inflection.sort === "substant") {
    if (inflection.category === "base") {
      if (inflection.short) {
        return `substant.base.${inflection.phoricity}.${inflection.gender}.${inflection.case}.${inflection.definiteness}.short`;
      } else {
        return `substant.base.${inflection.phoricity}.${inflection.gender}.${inflection.case}.${inflection.definiteness}`;
      }
    } else if (inflection.category === "adjective") {
      return `substant.adjective.${inflection.phoricity}.${inflection.gender}.${inflection.case}.${inflection.definiteness}`;
    } else if (inflection.category === "adverb") {
      return `substant.adverb.${inflection.type}`;
    } else if (inflection.category === "prepositional") {
      return `substant.prepositional.${inflection.gender}`;
    } else {
      return assertNever(inflection);
    }
  } else if (inflection.sort === "verbant") {
    if (inflection.category === "base") {
      return `verbant.base.${inflection.voice}.${inflection.tense}.${inflection.person}.${inflection.gender}`;
    } else if (inflection.category === "adjective" || inflection.category === "noun") {
      return `verbant.${inflection.category}.${inflection.voice}.${inflection.phoricity}.${inflection.gender}.${inflection.case}.${inflection.definiteness}`;
    } else {
      return assertNever(inflection.category);
    }
  } else if (inflection.sort === "preposition") {
    if (inflection.type === "single") {
      return "preposition.single";
    } else if (inflection.type === "attached") {
      return `preposition.attached.${inflection.phoricity}.${inflection.case}`;
    } else {
      return assertNever(inflection);
    }
  } else if (inflection.sort === "particle") {
    return `particle.${inflection.type}`;
  } else {
    return assertNever(inflection);
  }
}