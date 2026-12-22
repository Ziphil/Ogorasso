//

import {assertNever} from "../../util/misc";
import {Anatomy} from "../anatomy";
import {EXCEPTIONAL_SHORTS, EXCEPTIONAL_SURFACE_FORMS, getForm, getInflectionSort} from "./form";
import {toInflectionSpecifier} from "./function";
import {
  ADVERB_TYPES,
  CASES,
  DEFINITENESSES,
  GENDERS,
  Inflection,
  InflectionDescriptor,
  PERSONS,
  PHORICITIES,
  ParticleInflection,
  PrepositionInflection,
  SubstantInflection,
  TENSES,
  VOICES,
  VerbantInflection
} from "./type";


export function getAllPossibleInflections(anatomy: Anatomy): Array<Inflection> {
  const inflections = getAllPossibleInflectionsBySort(anatomy);
  const exceptionalForms = (anatomy.kind === "exceptional") ? EXCEPTIONAL_SURFACE_FORMS.get(anatomy.spelling) : undefined;
  if (exceptionalForms === undefined) {
    return inflections;
  } else {
    const filteredInflections = (inflections).filter((inflection) => exceptionalForms.has(toInflectionSpecifier(inflection)));
    return filteredInflections ;
  }
}

function getAllPossibleInflectionsBySort(anatomy: Anatomy): Array<Inflection> {
  const sort = getInflectionSort(anatomy);
  if (sort === "substant") {
    const inflections = [] as Array<SubstantInflection>;
    for (const category of ["base"] as const) {
      for (const phoricity of PHORICITIES) {
        for (const gender of GENDERS) {
          for (const caze of CASES) {
            for (const definiteness of DEFINITENESSES) {
              const short = anatomy.kind === "exceptional" && EXCEPTIONAL_SHORTS.has(anatomy.spelling);
              const inflection = {sort, category, phoricity, gender, case: caze, definiteness, short};
              inflections.push(inflection);
            }
          }
        }
      }
    }
    for (const category of ["adjective"] as const) {
      for (const phoricity of PHORICITIES) {
        for (const gender of GENDERS) {
          for (const caze of CASES) {
            for (const definiteness of DEFINITENESSES) {
              const inflection = {sort, category, phoricity, gender, case: caze, definiteness};
              inflections.push(inflection);
            }
          }
        }
      }
    }
    for (const category of ["adverb"] as const) {
      for (const type of ADVERB_TYPES) {
        const inflection = {sort, category, type};
        inflections.push(inflection);
      }
    }
    for (const category of ["prepositional"] as const) {
      for (const gender of GENDERS) {
        const inflection = {sort, category, gender};
        inflections.push(inflection);
      }
    }
    return inflections;
  } else if (sort === "verbant") {
    const inflections = [] as Array<VerbantInflection>;
    for (const category of ["base"] as const) {
      for (const voice of VOICES) {
        for (const tense of TENSES) {
          for (const person of PERSONS) {
            for (const gender of GENDERS) {
              const inflection = {sort, category, voice, tense, person, gender};
              inflections.push(inflection);
            }
          }
        }
      }
    }
    for (const category of ["adjective", "noun"] as const) {
      for (const voice of VOICES) {
        for (const phoricity of PHORICITIES) {
          for (const gender of GENDERS) {
            for (const caze of CASES) {
              for (const definiteness of DEFINITENESSES) {
                const inflection = {sort, category, voice, phoricity, gender, case: caze, definiteness} as const;
                inflections.push(inflection);
              }
            }
          }
        }
      }
    }
    return inflections;
  } else if (sort === "preposition") {
    const inflections = [] as Array<PrepositionInflection>;
    inflections.push({sort, type: "single"});
    for (const phoricity of PHORICITIES) {
      for (const caze of CASES) {
        inflections.push({sort, type: "attached", phoricity, case: caze});
      }
    }
    return inflections;
  } else if (sort === "particle") {
    const inflections = [] as Array<ParticleInflection>;
    inflections.push({sort, type: "single"});
    inflections.push({sort, type: "attached"});
    return inflections;
  } else {
    return assertNever(sort);
  }
}

export function getAllPossibleForms(anatomy: Anatomy): Record<InflectionDescriptor, string | undefined> {
  const inflections = getAllPossibleInflections(anatomy);
  const forms = {} as Record<InflectionDescriptor, string | undefined>;
  for (const inflection of inflections) {
    const form = getForm(anatomy, inflection);
    forms[toInflectionSpecifier(inflection)] = form;
  }
  return forms;
}
