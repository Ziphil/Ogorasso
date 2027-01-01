//

import {
  AnatomyRelation,
  CompoundAnatomyRelation,
  DefixAnatomyRelation,
  ExceptionalAnatomyRelation,
  LoanAnatomyRelation,
  SimpleAffixEntry,
  SimplePatternEntry,
  SimpleRootEntry,
  SimpleThemeEntry,
  SimpleWord,
  SimplexAnatomyRelation,
  Word
} from "../../dictionary";
import {
  AffixSpelling,
  AffixType,
  EXCEPTIONAL_STEM_UNDERLYING_FORMS,
  EXCEPTIONAL_SURFACE_FORMS,
  PATTERN_DATA,
  PatternSpelling,
  Root,
  ThemeSpelling,
  getAffixType
} from "../../function";
import type {WordResolver} from "./entry";


export function parseAnatomyRelation(rawSpelling: string, rawTags: Array<string>, rawConcreteSections: Array<any>, rawAnatomyRelations: Array<any>, wordResolver: WordResolver): AnatomyRelation | null {
  if (checkPrepositionAnatomyRelation(rawSpelling, rawConcreteSections, rawAnatomyRelations)) {
    const spelling = rawSpelling;
    return new DefixAnatomyRelation({kind: "preposition", spelling});
  } else if (checkParticleAnatomyRelation(rawSpelling, rawConcreteSections, rawAnatomyRelations)) {
    const spelling = rawSpelling;
    return new DefixAnatomyRelation({kind: "particle", spelling});
  } else if (checkCompoundAnatomyRelation(rawSpelling, rawConcreteSections, rawAnatomyRelations)) {
    const constituents = parseConstituents(rawAnatomyRelations, wordResolver);
    if (constituents !== null) {
      return new CompoundAnatomyRelation({constituents});
    } else {
      return null;
    }
  } else if (checkExceptionalAnatomyRelation(rawSpelling, rawConcreteSections, rawAnatomyRelations)) {
    const spelling = rawSpelling;
    return new ExceptionalAnatomyRelation({spelling});
  } else if (checkLoanAnatomyRelation(rawSpelling, rawTags)) {
    const spelling = rawSpelling;
    return new LoanAnatomyRelation({spelling});
  } else {
    const root = parseSimpleRootEntry(rawAnatomyRelations);
    const pattern = parseSimplePatternEntry(rawAnatomyRelations);
    const theme = parseSimpleThemeEntry(rawAnatomyRelations) ?? inferSimpleThemeEntry(rawSpelling);
    const affixes = parseAffixEntries(rawAnatomyRelations);
    if (root !== null && pattern !== null && theme !== null) {
      return new SimplexAnatomyRelation({root, pattern, theme, affixes});
    } else {
      return null;
    }
  }
}

function checkPrepositionAnatomyRelation(rawSpelling: string, rawConcreteSections: Array<any>, rawAnatomyRelations: Array<any>): boolean {
  if (rawConcreteSections.length > 0) {
    const rawSection = rawConcreteSections[0];
    const rawEquivalents = rawSection["equivalents"] as Array<any>;
    return rawEquivalents.some((rawEquivalent) => rawEquivalent["titles"][0] === "前置辞");
  } else {
    return false;
  }
}

function checkParticleAnatomyRelation(rawSpelling: string, rawConcreteSections: Array<any>, rawAnatomyRelations: Array<any>): boolean {
  if (rawConcreteSections.length > 0) {
    const rawSection = rawConcreteSections[0];
    const rawEquivalents = rawSection["equivalents"] as Array<any>;
    return rawEquivalents.some((rawEquivalent) => rawEquivalent["titles"][0] === "小辞");
  } else {
    return false;
  }
}

function checkCompoundAnatomyRelation(rawSpelling: string, rawConcreteSections: Array<any>, rawAnatomyRelations: Array<any>): boolean {
  return rawAnatomyRelations.some((rawRelation) => rawRelation["titles"][0] === "複合要素");
}

function checkExceptionalAnatomyRelation(rawSpelling: string, rawConcreteSections: Array<any>, rawAnatomyRelations: Array<any>): boolean {
  return EXCEPTIONAL_SURFACE_FORMS.has(rawSpelling) || EXCEPTIONAL_STEM_UNDERLYING_FORMS.has(rawSpelling);
}

function checkLoanAnatomyRelation(rawSpelling: string, rawTags: Array<string>): boolean {
  return rawTags.includes("借用語基");
}

export function parseConstituents(rawRelations: Array<any>, wordResolver: WordResolver): ReadonlyArray<Word> | null {
  const rawConstituents = rawRelations.filter((rawRelation) => rawRelation["titles"][0] === "複合要素");
  const constituents = rawConstituents.map((rawRelation) => wordResolver(+rawRelation["number"]));
  if (constituents.every((constituent) => constituent !== null)) {
    return constituents;
  } else {
    return null;
  }
}

export function checkWordSpelling(rawSpelling: string): boolean {
  return !checkRootSpelling(rawSpelling) && !checkThemeSpelling(rawSpelling) && !checkAffixSpelling(rawSpelling) && !checkPatternSpelling(rawSpelling);
}

export function checkAnatomySection(rawSection: any): boolean {
  const rawEquivalents = rawSection["equivalents"] as Array<any>;
  return rawEquivalents.length <= 0;
}

export function parseSimpleRootEntry(rawRelations: Array<any>): SimpleRootEntry | null {
  const rawRootRelations = rawRelations.find((rawRelation) => rawRelation["titles"][0] === "語根" && checkRootSpelling(rawRelation["spelling"]));
  if (rawRootRelations !== undefined) {
    const number = +rawRootRelations["number"];
    const root = extractRoot(rawRootRelations["spelling"]);
    if (root !== null) {
      return new SimpleRootEntry({number, root});
    } else {
      return null;
    }
  } else {
    return null;
  }
}

export function checkRootSpelling(rawSpelling: string): boolean {
  return rawSpelling.match(/^√(.)‧(.)‧(.)(?:‧(.))?$/) !== null;
}

export function extractRoot(rawSpelling: string): Root | null {
  const match = rawSpelling.match(/^√(.)‧(.)‧(.)(?:‧(.))?$/);
  if (match !== null) {
    if (match[4] !== undefined) {
      return [match[1].toLowerCase(), match[2].toLowerCase(), match[3].toLowerCase(), match[4].toLowerCase()] as Root;
    } else {
      return [match[1].toLowerCase(), match[2].toLowerCase(), match[3].toLowerCase()] as Root;
    }
  } else {
    return null;
  }
}

export function extractRootWords(rawSection: any): Array<SimpleWord> {
  const rawRelations = rawSection["relations"] as Array<any>;
  const rawRootRelations = rawRelations.filter((rawRelation) => rawRelation["titles"].includes("語根"));
  return rawRootRelations.map((rawRelation) => new SimpleWord({number: rawRelation["number"], spelling: rawRelation["spelling"]}));
}

export function parseSimplePatternEntry(rawRelations: Array<any>): SimplePatternEntry | null {
  const rawPatternRelations = rawRelations.find((rawRelation) => checkPatternSpelling(rawRelation["spelling"]));
  if (rawPatternRelations !== undefined) {
    const number = +rawPatternRelations["number"];
    const spelling = extractPatternSpelling(rawPatternRelations["spelling"]);
    if (spelling !== null) {
      return new SimplePatternEntry({number, spelling});
    } else {
      return null;
    }
  } else {
    return null;
  }
}

export function checkPatternSpelling(rawSpelling: string): boolean {
  const match = rawSpelling.match(/^‹(?!=)(.*)›$/);
  return match !== null && !match[1].includes("-");
}

export function extractPatternSpelling(rawSpelling: string): PatternSpelling | null {
  const match = rawSpelling.match(/^‹(.*)›$/);
  if (match !== null && PATTERN_DATA.has(match[1] as any)) {
    return match[1] ;
  } else {
    return null;
  }
}

export function parseAffixEntries(rawRelations: Array<any>): Record<AffixType, ReadonlyArray<SimpleAffixEntry>> {
  const rawAffixRelations = rawRelations.filter((rawRelation) => checkAffixSpelling(rawRelation["spelling"]));
  const affixes = {
    prefixal: [] as Array<SimpleAffixEntry>,
    infixal: [] as Array<SimpleAffixEntry>,
    suffixal: [] as Array<SimpleAffixEntry>,
    terminal: [] as Array<SimpleAffixEntry>
  };
  for (const rawAffixRelation of rawAffixRelations) {
    const number = +rawAffixRelation["number"];
    const spelling = extractAffixSpelling(rawAffixRelation["spelling"]);
    const affixType = (spelling !== null) ? getAffixType(spelling) : null ;
    if (spelling !== null && affixType !== null) {
      affixes[affixType].push(new SimpleAffixEntry({number, spelling}));
    }
  }
  return affixes;
}

export function checkAffixSpelling(rawSpelling: string): boolean {
  const match = rawSpelling.match(/^‹(?!=)(.*)›$/);
  return match !== null && match[1].includes("‧");
}

export function extractAffixSpelling(rawSpelling: string): AffixSpelling | null {
  const match = rawSpelling.match(/^‹(?!=)(.*)›$/);
  if (match !== null) {
    return match[1];
  } else {
    return null;
  }
}

export function parseSimpleThemeEntry(rawRelations: Array<any>): SimpleThemeEntry | null {
  const rawThemeRelation = rawRelations.find((rawRelation) => checkThemeSpelling(rawRelation["spelling"]));
  if (rawThemeRelation !== undefined) {
    const number = +rawThemeRelation["number"];
    const spelling = extractThemeSpelling(rawThemeRelation["spelling"]);
    if (spelling !== null) {
      return new SimpleThemeEntry({number, spelling});
    } else {
      return null;
    }
  } else {
    return null;
  }
}

export function inferSimpleThemeEntry(rawSpelling: string): SimpleThemeEntry | null {
  const spelling = inferThemeSpelling(rawSpelling);
  if (spelling !== null) {
    return new SimpleThemeEntry({number: -1, spelling});
  } else {
    return null;
  }
}

/** 辞書の見出し語から幹母音を推定します。*/
export function inferThemeSpelling(rawSpelling: string): ThemeSpelling | null {
  if (rawSpelling.includes("е̂") || rawSpelling.includes("и̂")) {
    return "и";
  } else if (rawSpelling.includes("о̂") || rawSpelling.includes("у̂")) {
    return "у";
  } else {
    return null;
  }
}

export function checkThemeSpelling(rawSpelling: string): boolean {
  return rawSpelling.match(/^‹=(.)›$/) !== null;
}

export function extractThemeSpelling(rawSpelling: string): ThemeSpelling | null {
  const match = rawSpelling.match(/^‹=(.)›$/);
  if (match !== null && (match[1] === "и" || match[1] === "у")) {
    return match[1];
  } else {
    return null;
  }
}

export function extractOldSpellings(rawSection: any): Array<string> {
  const rawVariations = rawSection["variations"] as Array<any>;
  const rawOldSpellingVariations = rawVariations.filter((rawVariation) => rawVariation["title"] === "旧綴り");
  return rawOldSpellingVariations.map((rawVariation) => rawVariation["spelling"]);
}

export function extractAlternativeSpellings(rawSection: any): Array<string> {
  const rawVariations = rawSection["variations"] as Array<any>;
  const rawSeparatedSpellingVariations = rawVariations.filter((rawVariation) => rawVariation["title"] === "分離形");
  return rawSeparatedSpellingVariations.map((rawVariation) => rawVariation["spelling"]);
}