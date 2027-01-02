//

import {assertNever} from "../../util/misc";
import {Anatomy, DefixAnatomy, ExceptionalAnatomy, SimplexAnatomy, Sort} from "../anatomy";
import {
  surfaceEuphonyOnGraphemes,
  surfaceLightSyllables,
  surfaceLightSyllablesOnGraphemes,
  surfaceMergerOnGraphemes,
  surfaceWeakConsonantsOnGraphemes
} from "../surfacing";
import {isConsonant, toGraphemes} from "../surfacing/grapheme";
import {toInflectionDescriptor} from "./function";
import {getInflectionAffixes} from "./inflection";
import {
  Inflection,
  InflectionDescriptor,
  ParticleInflection,
  PrepositionInflection,
  SubstantInflection,
  VerbantInflection
} from "./type";


export const EXCEPTIONAL_SURFACE_FORMS = new Map<string, Map<InflectionDescriptor, string>>([
  ["у", new Map<InflectionDescriptor, string>([
    ["substant.base.verbophoric.water.nominative.indefinite.short", "у"], ["substant.base.verbophoric.fire.nominative.indefinite.short", "у"],
    ["substant.base.verbophoric.water.accusative.indefinite.short", "ух"], ["substant.base.verbophoric.fire.accusative.indefinite.short", "ух"],
    ["substant.base.verbophoric.water.dative.indefinite.short", "ус"], ["substant.base.verbophoric.fire.dative.indefinite.short", "ус"],
    ["substant.base.verbophoric.water.ablative.indefinite.short", "ум"], ["substant.base.verbophoric.fire.ablative.indefinite.short", "ум"],
    ["substant.base.verbophoric.water.instrumental.indefinite.short", "ут"], ["substant.base.verbophoric.fire.instrumental.indefinite.short", "ут"],
    ["substant.base.verbophoric.water.locative.indefinite.short", "у"], ["substant.base.verbophoric.fire.locative.indefinite.short", "у"],
    ["substant.base.substophoric.water.nominative.indefinite.short", "ув"], ["substant.base.substophoric.fire.nominative.indefinite.short", "ув"],
    ["substant.base.substophoric.water.accusative.indefinite.short", "увах"], ["substant.base.substophoric.fire.accusative.indefinite.short", "увах"],
    ["substant.base.substophoric.water.dative.indefinite.short", "увас"], ["substant.base.substophoric.fire.dative.indefinite.short", "увас"],
    ["substant.base.substophoric.water.ablative.indefinite.short", "увам"], ["substant.base.substophoric.fire.ablative.indefinite.short", "увам"],
    ["substant.base.substophoric.water.instrumental.indefinite.short", "уват"], ["substant.base.substophoric.fire.instrumental.indefinite.short", "уват"],
    ["substant.base.substophoric.water.locative.indefinite.short", "уве"], ["substant.base.substophoric.fire.locative.indefinite.short", "уве"]
  ])],
  ["ко̂вук", new Map<InflectionDescriptor, string>([
    ["substant.base.verbophoric.fire.nominative.indefinite", "ко̂вук"],
    ["substant.base.verbophoric.fire.accusative.indefinite", "ко̂вук"],
    ["substant.base.verbophoric.fire.dative.indefinite", "ко̂свук"],
    ["substant.base.verbophoric.fire.ablative.indefinite", "ко̂замвук"],
    ["substant.base.verbophoric.fire.instrumental.indefinite", "ку̂твук"],
    ["substant.base.verbophoric.fire.locative.indefinite", "ке̂вук"],
    ["substant.base.substophoric.fire.nominative.indefinite", "ко̂ввук"],
    ["substant.base.substophoric.fire.accusative.indefinite", "ко̂вахвук"],
    ["substant.base.substophoric.fire.dative.indefinite", "ко̂васвук"],
    ["substant.base.substophoric.fire.ablative.indefinite", "ко̂взамвук"],
    ["substant.base.substophoric.fire.instrumental.indefinite", "ко̂вотвук"],
    ["substant.base.substophoric.fire.locative.indefinite", "ко̂вевук"]
  ])],
  ["ко̂ддеву", new Map<InflectionDescriptor, string>([
    ["substant.base.verbophoric.fire.dative.indefinite", "ко̂ддосву"],
    ["substant.base.verbophoric.fire.ablative.indefinite", "ко̂ддозамву"],
    ["substant.base.verbophoric.fire.locative.indefinite", "ко̂ддеву"]
  ])]
]);

/** 与えられた語形成情報と屈折種から、その屈折形を生成します。
 * この際、与えられた語形成情報と屈折種の組み合わせに対して、機械的に可能な限りとにかく何らかの形を返そうとし、どうしても生成できない場合に限って `undefined` を返します。
 * そのため、この関数が返す屈折形には、以下の 2 種類の “存在しない形” も含まれます。
 * - 文法的に存在しないもの (`possible` でない) — 人称代体言の定形など
 * - 意味的に使われないもの (`actual` でない) — 火類名詞の語素しかない体言に対する水類形など */
export function getForm(anatomy: Anatomy, inflection: Inflection): string | undefined {
  if (anatomy.kind === "simplex") {
    if (inflection.sort === "verbant" || inflection.sort === "substant") {
      const stemUnderlyingForm = surfaceLightSyllables(getStemUnderlyingForm(anatomy, inflection));
      const underlyingForm = getUnderlyingForm(stemUnderlyingForm, anatomy, inflection);
      const surfaceForm = getSurfaceForm(underlyingForm);
      return surfaceForm;
    } else {
      return undefined;
    }
  } else if (anatomy.kind === "exceptional") {
    const exceptionalForms = EXCEPTIONAL_SURFACE_FORMS.get(anatomy.spelling);
    if (exceptionalForms) {
      const surfaceForm = exceptionalForms.get(toInflectionDescriptor(inflection));
      if (surfaceForm !== undefined) {
        return surfaceForm;
      } else {
        return undefined;
      }
    } else if (inflection.sort === "verbant" || inflection.sort === "substant") {
      const stemUnderlyingForm = surfaceLightSyllables(getStemUnderlyingForm(anatomy, inflection));
      const underlyingForm = getUnderlyingForm(stemUnderlyingForm, anatomy, inflection);
      const surfaceForm = getSurfaceForm(underlyingForm);
      return surfaceForm;
    } else {
      return undefined;
    }
  } else if (anatomy.kind === "loan") {
    return undefined;
  } else if (anatomy.kind === "compound") {
    return undefined;
  } else if (anatomy.kind === "preposition") {
    if (inflection.sort === "preposition") {
      const surfaceForm = getPrepositionSurfaceForm(anatomy, inflection);
      return surfaceForm;
    } else {
      return undefined;
    }
  } else if (anatomy.kind === "particle") {
    if (inflection.sort === "particle") {
      const surfaceForm = getParticleSurfaceForm(anatomy, inflection);
      return surfaceForm;
    } else {
      return undefined;
    }
  } else {
    return assertNever(anatomy.kind);
  }
}

export function getInflectionSort(anatomy: Anatomy): Sort {
  if (anatomy.kind === "simplex") {
    if (anatomy.pattern.sort === "verbant") {
      if (anatomy.affixes.suffixal.length > 0) {
        return "substant";
      } else {
        return "verbant";
      }
    } else {
      return "substant";
    }
  } else if (anatomy.kind === "exceptional") {
    if (anatomy.spelling === "е̂к") {
      return "verbant";
    } else {
      return "substant";
    }
  } else if (anatomy.kind === "loan") {
    return "substant";
  } else if (anatomy.kind === "compound") {
    const lastConstituent = anatomy.constituents[anatomy.constituents.length - 1];
    return getInflectionSort(lastConstituent);
  } else if (anatomy.kind === "preposition") {
    return "preposition";
  } else if (anatomy.kind === "particle") {
    return "particle";
  } else {
    return assertNever(anatomy.kind);
  }
}

function getSurfaceForm(underlyingForm: string): string {
  let graphemes = toGraphemes(underlyingForm);
  graphemes = surfaceLightSyllablesOnGraphemes(graphemes);
  graphemes = surfaceWeakConsonantsOnGraphemes(graphemes);
  graphemes = surfaceEuphonyOnGraphemes(graphemes);
  graphemes = surfaceMergerOnGraphemes(graphemes);
  return graphemes.join("");
}

function getUnderlyingForm(stemUnderlyingForm: string, anatomy: SimplexAnatomy | ExceptionalAnatomy, inflection: VerbantInflection | SubstantInflection): string {
  const inflectionAffixes = getInflectionAffixes(inflection);
  let underlyingRealization = "";
  underlyingRealization += inflectionAffixes.prefixal.map((affix) => affix.replace(/‧/g, "")).join("");
  underlyingRealization += (hasStemUnderlyingFormInitialGeminate(stemUnderlyingForm) && inflectionAffixes.prefixal.length <= 0) ? "а" : "";
  underlyingRealization += stemUnderlyingForm;
  underlyingRealization += ((hasStemUnderlyingFormFinalGeminate(stemUnderlyingForm) || isStemUnderlyingFormSingleConsonant(stemUnderlyingForm)) && inflectionAffixes.suffixal.length <= 0) ? "е" : "";
  underlyingRealization += inflectionAffixes.suffixal.map((affix) => affix.replace(/‧/g, "")).join("");
  if ("affixes" in anatomy && anatomy.affixes.terminal.length > 0) {
    const last = underlyingRealization[underlyingRealization.length - 1];
    if (last !== "е" && last !== "о" && last !== "а") {
      underlyingRealization += (hasStemUnderlyingFormGenderVowel(inflection)) ? "е" : "а";
    }
    underlyingRealization += anatomy.affixes.terminal.map((affix) => affix.replace(/‧/g, "")).join("");
  }
  return underlyingRealization;
}

function hasStemUnderlyingFormInitialGeminate(stemUnderlyingForm: string): boolean {
  return stemUnderlyingForm.length >= 2 && isConsonant(stemUnderlyingForm[0]) && stemUnderlyingForm[0] === stemUnderlyingForm[1];
}

function hasStemUnderlyingFormFinalGeminate(stemUnderlyingForm: string): boolean {
  return stemUnderlyingForm.length >= 2 && isConsonant(stemUnderlyingForm[stemUnderlyingForm.length - 1]) && stemUnderlyingForm[stemUnderlyingForm.length - 1] === stemUnderlyingForm[stemUnderlyingForm.length - 2];
}

function isStemUnderlyingFormSingleConsonant(stemUnderlyingForm: string): boolean {
  return stemUnderlyingForm.length === 1 && isConsonant(stemUnderlyingForm);
}

function hasStemUnderlyingFormGenderVowel(inflection: VerbantInflection | SubstantInflection): boolean {
  return ("voice" in inflection && inflection.gender === "water") || ("phoricity" in inflection && inflection.gender === "water" && inflection.case === "nominative" && inflection.phoricity === "verbophoric");
}

/** 例外的な語幹をとる単語 (の辞書形) とその語幹のマップです。
 * е̂к もここに含まれていますが、動形容詞と動名詞においてさらに語幹が変化する現象は `getStemUnderlyingForm` 関数内で個別に対応されています。 */
export const EXCEPTIONAL_STEM_UNDERLYING_FORMS = new Map<string, string>([
  ["ѐ", "ъ"], ["зѐ", "ҙ"], ["шѐ", "ш"], ["бамѐ", "бам"], ["цѐ", "ц"],
  ["хе̂е", "хе̂ъъ"], ["хо̂е", "хо̂ъъ"], ["зе̂е", "ҙе̂ъъ"], ["зо̂е", "ҙо̂ъъ"], ["те̂шше", "те̂шш"], ["бе̂мме", "бе̂мм"], ["и̂цце", "йе̂цц"],
  ["хѐ", "х"], ["тѐ", "т"], ["ѝ", "й"], ["кѐ", "к"], ["фѐ", "ф"], ["аффѐ", "фф"], ["нѐ", "н"], ["аннѐ", "нн"], ["ажжѐ", "жж"],
  ["хе̂с", "хе̂с"], ["те̂с", "те̂с"], ["и̂с", "йе̂с"], ["ке̂с", "ке̂с"], ["фе̂с", "фе̂с"], ["аффе̂с", "ффе̂с"], ["не̂с", "не̂с"], ["анне̂с", "нне̂с"], ["ажже̂с", "жже̂с"],
  ["хо̂с", "хо̂с"], ["то̂с", "то̂с"], ["е̂с", "йо̂с"], ["ко̂с", "ко̂с"], ["фо̂с", "фо̂с"], ["аффо̂с", "ффо̂с"], ["но̂с", "но̂с"], ["анно̂с", "нно̂с"], ["ажжо̂с", "жжо̂с"],
  ["хе̂дде", "хе̂дд"], ["те̂дде", "те̂дд"], ["и̂дде", "йе̂дд"], ["ке̂дде", "ке̂дд"], ["фе̂дде", "фе̂дд"], ["аффе̂дде", "ффе̂дд"], ["не̂дде", "не̂дд"], ["анне̂дде", "нне̂дд"], ["ажже̂дде", "жже̂дд"],
  ["хо̂ддо", "хо̂дд"], ["то̂ддо", "то̂дд"], ["е̂ддо", "йо̂дд"], ["ко̂ддо", "ко̂дд"], ["фо̂ддо", "фо̂дд"], ["аффо̂ддо", "ффо̂дд"], ["но̂ддо", "но̂дд"], ["анно̂ддо", "нно̂дд"], ["ажжо̂ддо", "жжо̂дд"],
  ["хо̂чче", "хо̂чч"], ["то̂чче", "то̂чч"], ["е̂чче", "йо̂чч"], ["ко̂чче", "ко̂чч"], ["фо̂чче", "фо̂чч"], ["аффо̂чче", "ффо̂чч"], ["но̂чче", "но̂чч"], ["анно̂чче", "нно̂чч"], ["ажжо̂чче", "жжо̂чч"],
  ["е̂к", "ъе̂к"]
]);

/** 活用接辞のない語幹部分の基層形を計算します。
 * 語幹頭もしくは語幹末が重子音の場合でも、緩衝母音の а や е は付与されません (これは `getUnderlyingForm` 関数で付加される)。
 * また、語末型語型接辞は無視されます (これは活用接辞として扱って `getUnderlyingForm` 関数で追加する)。 */
function getStemUnderlyingForm(anatomy: SimplexAnatomy | ExceptionalAnatomy, inflection: VerbantInflection | SubstantInflection): string {
  if (anatomy.kind === "simplex") {
    const {root, pattern, theme, affixes} = anatomy;
    if (root.length === 3) {
      if (pattern.sort === "verbant") {
        let coreUnderlyingRealization = "";
        coreUnderlyingRealization += affixes.prefixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += (pattern.type === "doubleInitial") ? root[0] + root[0] : root[0];
        coreUnderlyingRealization += "а";
        coreUnderlyingRealization += (pattern.type === "doubleMedial") ? root[1] + root[1] : root[1];
        coreUnderlyingRealization += affixes.infixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += theme + "\u0302";
        coreUnderlyingRealization += (pattern.type === "doubleFinal") ? root[2] + root[2] : root[2];
        coreUnderlyingRealization += affixes.suffixal.map((affix) => affix.replace(/‧/g, "")).join("");
        return coreUnderlyingRealization;
      } else if (pattern.sort === "substant") {
        let coreUnderlyingRealization = "";
        coreUnderlyingRealization += affixes.prefixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += (pattern.type === "doubleInitial") ? root[0] + root[0] : root[0];
        coreUnderlyingRealization += affixes.infixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += theme + "\u0302";
        coreUnderlyingRealization += (pattern.type === "doubleMedial") ? root[1] + root[1] : root[1];
        coreUnderlyingRealization += "а";
        coreUnderlyingRealization += (pattern.type === "doubleFinal") ? root[2] + root[2] : root[2];
        coreUnderlyingRealization += affixes.suffixal.map((affix) => affix.replace(/‧/g, "")).join("");
        return coreUnderlyingRealization;
      } else {
        return assertNever(pattern);
      }
    } else {
      if (pattern.sort === "verbant") {
        let coreUnderlyingRealization = "";
        coreUnderlyingRealization += affixes.prefixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += root[0];
        coreUnderlyingRealization += "а";
        coreUnderlyingRealization += root[1];
        coreUnderlyingRealization += "а";
        coreUnderlyingRealization += root[2];
        coreUnderlyingRealization += affixes.infixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += theme + "\u0302";
        coreUnderlyingRealization += root[3];
        coreUnderlyingRealization += affixes.suffixal.map((affix) => affix.replace(/‧/g, "")).join("");
        return coreUnderlyingRealization;
      } else if (pattern.sort === "substant") {
        let coreUnderlyingRealization = "";
        coreUnderlyingRealization += affixes.prefixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += root[0];
        coreUnderlyingRealization += affixes.infixal.map((affix) => affix.replace(/‧/g, "")).join("");
        coreUnderlyingRealization += theme + "\u0302";
        coreUnderlyingRealization += root[1];
        coreUnderlyingRealization += "а";
        coreUnderlyingRealization += root[2];
        coreUnderlyingRealization += "а";
        coreUnderlyingRealization += root[3];
        coreUnderlyingRealization += affixes.suffixal.map((affix) => affix.replace(/‧/g, "")).join("");
        return coreUnderlyingRealization;
      } else {
        return assertNever(pattern);
      }
    }
  } else if (anatomy.kind === "exceptional") {
    if (anatomy.spelling === "е̂к") {
      return (inflection.sort === "verbant" && inflection.category !== "base") ? "ъе̂ъ" : "ъе̂к";
    } else {
      return EXCEPTIONAL_STEM_UNDERLYING_FORMS.get(anatomy.spelling) ?? "";
    }
  } else {
    return assertNever(anatomy);
  }
}

export const PREPOSITION_ATTACHED_SURFACE_FORMS = new Map<InflectionDescriptor, string>([
  ["preposition.attached.verbophoric.nominative", "о̂вук"],
  ["preposition.attached.verbophoric.accusative", "о̂вук"],
  ["preposition.attached.verbophoric.dative", "о̂свук"],
  ["preposition.attached.verbophoric.ablative", "о̂замвук"],
  ["preposition.attached.verbophoric.instrumental", "у̂твук"],
  ["preposition.attached.verbophoric.locative", "е̂вук"],
  ["preposition.attached.substophoric.nominative", "о̂ввук"],
  ["preposition.attached.substophoric.accusative", "о̂вахвук"],
  ["preposition.attached.substophoric.dative", "о̂васвук"],
  ["preposition.attached.substophoric.ablative", "о̂взамвук"],
  ["preposition.attached.substophoric.instrumental", "о̂вотвук"],
  ["preposition.attached.substophoric.locative", "о̂вевук"]
]);

function getPrepositionSurfaceForm(anatomy: DefixAnatomy, inflection: PrepositionInflection): string {
  if (inflection.type === "single") {
    return anatomy.spelling;
  } else if (inflection.type === "attached") {
    const actualStem = (anatomy.spelling.endsWith("а")) ? anatomy.spelling.slice(0, -1) : anatomy.spelling;
    const additionalConsonant = (anatomy.spelling.length <= 2) ? "к" : "";
    return `${actualStem}${additionalConsonant}${PREPOSITION_ATTACHED_SURFACE_FORMS.get(toInflectionDescriptor(inflection)) ?? ""}`;
  } else {
    return assertNever(inflection);
  }
}

function getParticleSurfaceForm(anatomy: DefixAnatomy, inflection: ParticleInflection): string {
  if (inflection.type === "single") {
    return anatomy.spelling;
  } else if (inflection.type === "attached") {
    return `и́${anatomy.spelling}`;
  } else {
    return assertNever(inflection.type);
  }
}