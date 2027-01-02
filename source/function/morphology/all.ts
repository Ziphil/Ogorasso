//

import {assertNever} from "../../util/misc";
import {Anatomy} from "../anatomy";
import {EXCEPTIONAL_SURFACE_FORMS, getForm, getInflectionSort} from "./form";
import {toInflectionDescriptor} from "./function";
import {isInflectionPossible} from "./possibility";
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
    const filteredInflections = inflections.filter((inflection) => exceptionalForms.has(toInflectionDescriptor(inflection)));
    return filteredInflections;
  }
}

function getAllPossibleInflectionsBySort(anatomy: Anatomy): Array<Inflection> {
  const sort = getInflectionSort(anatomy);
  if (sort === "substant") {
    const inflections = [] as Array<SubstantInflection>;
    for (const short of [false, true]) {
      for (const category of ["base"] as const) {
        for (const definiteness of DEFINITENESSES) {
          const possible = isInflectionPossible(anatomy, {sort, category, definiteness, short});
          if (possible) {
            for (const phoricity of PHORICITIES) {
              for (const gender of GENDERS) {
                for (const caze of CASES) {
                  const inflection = {sort, category, phoricity, gender, case: caze, definiteness, short};
                  inflections.push(inflection);
                }
              }
            }
          }
        }
      }
    }
    for (const category of ["adjective"] as const) {
      const possible = isInflectionPossible(anatomy, {sort, category});
      if (possible) {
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
    }
    for (const category of ["adverb"] as const) {
      const possible = isInflectionPossible(anatomy, {sort, category});
      if (possible) {
        for (const type of ADVERB_TYPES) {
          const inflection = {sort, category, type};
          inflections.push(inflection);
        }
      }
    }
    for (const category of ["prepositional"] as const) {
      const possible = isInflectionPossible(anatomy, {sort, category});
      if (possible) {
        for (const gender of GENDERS) {
          const inflection = {sort, category, gender};
          inflections.push(inflection);
        }
      }
    }
    return inflections;
  } else if (sort === "verbant") {
    const inflections = [] as Array<VerbantInflection>;
    for (const category of ["base"] as const) {
      for (const voice of VOICES) {
        const possible = isInflectionPossible(anatomy, {sort, category, voice});
        if (possible) {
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
    }
    for (const category of ["noun"] as const) {
      for (const voice of VOICES) {
        for (const gender of GENDERS) {
          for (const definiteness of DEFINITENESSES) {
            const possible = isInflectionPossible(anatomy, {sort, category, voice, gender, definiteness});
            if (possible) {
              for (const phoricity of PHORICITIES) {
                for (const caze of CASES) {
                  const inflection = {sort, category, voice, phoricity, gender, case: caze, definiteness};
                  inflections.push(inflection);
                }
              }
            }
          }
        }
      }
    }
    for (const category of ["adjective"] as const) {
      for (const voice of VOICES) {
        const possible = isInflectionPossible(anatomy, {sort, category, voice});
        if (possible) {
          for (const phoricity of PHORICITIES) {
            for (const gender of GENDERS) {
              for (const caze of CASES) {
                for (const definiteness of DEFINITENESSES) {
                  const inflection = {sort, category, voice, phoricity, gender, case: caze, definiteness};
                  inflections.push(inflection);
                }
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
    forms[toInflectionDescriptor(inflection)] = form;
  }
  return forms;
}
