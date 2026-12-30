//

import {
  AffixEntry,
  ComparisonInformation,
  Entry,
  Equivalent,
  Information,
  OtherInformation,
  PatternEntry,
  Phrase,
  Relation,
  RootEntry,
  Section,
  SimpleWord,
  ThemeEntry,
  Word
} from "../../dictionary";
import {
  checkAffixSpelling,
  checkAnatomySection,
  checkPatternSpelling,
  checkRootSpelling,
  checkThemeSpelling,
  extractAffixSpelling,
  extractAlternativeSpellings,
  extractOldSpellings,
  extractPatternSpelling,
  extractRoot,
  extractRootWords,
  extractThemeSpelling,
  parseAnatomyRelation
} from "./anatomy";


/** ZpDIC Online API (v1) から返されるエントリーを、このライブラリが提供するクラスのインスタンスに変換します。
 * 単語エントリーの場合は、`wordResolver` がその単語エントリーを返せばそれを用い、返さなければ新たに作成します。 */
export function deserializeEntry(rawEntry: any, wordResolver: WordResolver): Entry {
  const rawSpelling = rawEntry["spelling"] as string;
  if (checkRootSpelling(rawSpelling)) {
    return deserializeRootEntry(rawEntry);
  } else if (checkThemeSpelling(rawSpelling)) {
    return deserializeThemeEntry(rawEntry);
  } else if (checkAffixSpelling(rawSpelling)) {
    return deserializeAffixEntry(rawEntry);
  } else if (checkPatternSpelling(rawSpelling)) {
    return deserializePatternEntry(rawEntry);
  } else {
    return wordResolver(+rawEntry["number"]) ?? deserializeWord(rawEntry, wordResolver);
  }
}

export function deserializeWord(rawEntry: any, wordResolver: WordResolver): Word {
  const rawSections = rawEntry["sections"] as Array<any>;
  const lastRawSection = rawSections[rawSections.length - 1];
  const rawConcreteSections = (lastRawSection !== undefined && checkAnatomySection(lastRawSection)) ? rawSections.slice(0, -1) : rawSections;
  const rawAnatomyRelations = (lastRawSection !== undefined && checkAnatomySection(lastRawSection)) ? lastRawSection["relations"] as Array<any> : [];
  const word = new Word({
    number: +rawEntry["number"],
    spelling: rawEntry["spelling"],
    anatomy: parseAnatomyRelation(rawEntry["spelling"], rawConcreteSections, rawAnatomyRelations, wordResolver) ?? null,
    sections: rawConcreteSections.map(deserializeSection),
    origin: (rawEntry["tags"].includes("借用語基")) ? "loan" : (rawEntry["tags"].includes("外来語基")) ? "foreign" : "proper",
    oldSpellings: (lastRawSection !== undefined && rawAnatomyRelations !== null) ? extractOldSpellings(lastRawSection) : [],
    alternativeSpellings: (lastRawSection !== undefined && rawAnatomyRelations !== null) ? extractAlternativeSpellings(lastRawSection) : []
  });
  return word;
}

export function deserializeRootEntry(rawEntry: any): RootEntry {
  const root = extractRoot(rawEntry["spelling"]);
  const rawSections = rawEntry["sections"] as Array<any>;
  const lastRawSection = rawSections[rawSections.length - 1];
  const rawConcreteSections = (lastRawSection !== undefined && checkAnatomySection(lastRawSection)) ? rawSections.slice(0, -1) : rawSections;
  if (root !== null) {
    const rootEntry = new RootEntry({
      number: +rawEntry["number"],
      root,
      sections: rawSections.map(deserializeSection),
      origin: (rawEntry["tags"].includes("借用語根")) ? "loan" : (rawEntry["tags"].includes("外来語根")) ? "foreign" : "proper",
      words: rawConcreteSections.flatMap(extractRootWords)
    });
    return rootEntry;
  } else {
    throw new Error(`invalid root entry: \`${rawEntry["spelling"]}\``);
  }
}

export function deserializePatternEntry(rawEntry: any): PatternEntry {
  const spelling = extractPatternSpelling(rawEntry["spelling"]);
  if (spelling !== null) {
    const patternEntry = new PatternEntry({
      number: +rawEntry["number"],
      spelling
    });
    return patternEntry;
  } else {
    throw new Error(`invalid pattern entry: \`${rawEntry["spelling"]}\``);
  }
}

export function deserializeAffixEntry(rawEntry: any): AffixEntry {
  const spelling = extractAffixSpelling(rawEntry["spelling"]);
  if (spelling !== null) {
    const rawSections = rawEntry["sections"] as Array<any>;
    const affixEntry = new AffixEntry({
      number: +rawEntry["number"],
      spelling,
      sections: rawSections.map(deserializeSection)
    });
    return affixEntry;
  } else {
    throw new Error(`invalid affix entry: \`${rawEntry["spelling"]}\``);
  }
}

export function deserializeThemeEntry(rawEntry: any): ThemeEntry {
  const spelling = extractThemeSpelling(rawEntry["spelling"]);
  if (spelling !== null) {
    const themeEntry = new ThemeEntry({
      number: +rawEntry["number"],
      spelling
    });
    return themeEntry;
  } else {
    throw new Error(`invalid theme entry: \`${rawEntry["spelling"]}\``);
  }
}

export function deserializeSection(rawSection: any): Section {
  const rawRelations = rawSection["relations"] as Array<any>;
  const section = {
    equivalents: rawSection["equivalents"].map(deserializeEquivalent),
    informations: rawSection["informations"].map(deserializeInformation),
    phrases: rawSection["phrases"].map(deserializePhrase),
    relations: rawRelations.filter((rawRelation) => !rawRelation["spelling"].includes("√") && !rawRelation["spelling"].includes("‹")).map(deserializeRelation)
  } satisfies Section;
  return section;
}

export function deserializeEquivalent(rawEquivalent: any): Equivalent {
  const equivalent = {
    titles: rawEquivalent["titles"],
    terms: rawEquivalent["terms"],
    termString: rawEquivalent["termString"],
    fozinic: false,
    hidden: rawEquivalent["hidden"]
  } satisfies Equivalent;
  return equivalent;
}

export function deserializeInformation(rawInformation: any): Information {
  const kind = getInformationKind(rawInformation["title"]);
  if (kind === "comparison") {
    const [comparedWords, text] = extractComparedWords(rawInformation["text"]);
    const information = {
      kind,
      comparedWords,
      text,
      hidden: rawInformation["hidden"]
    } satisfies ComparisonInformation;
    return information;
  } else {
    const information = {
      kind,
      text: rawInformation["text"],
      hidden: rawInformation["hidden"]
    } satisfies OtherInformation;
    return information;
  }
}

function getInformationKind(rawInformationTitle: string): "comparison" | "meaning" | "usage" | "etymology" | "note" | "other" {
  if (rawInformationTitle === "類義比較") {
    return "comparison";
  } else if (rawInformationTitle === "語義") {
    return "meaning";
  } else if (rawInformationTitle === "語法") {
    return "usage";
  } else if (rawInformationTitle === "語源") {
    return "etymology";
  } else if (rawInformationTitle === "備考") {
    return "note";
  } else {
    return "other";
  }
}

function extractComparedWords(rawText: string): [ReadonlyArray<SimpleWord>, string] {
  const match = rawText.match(/^⟪([^⟫]*)⟫\s*/);
  if (match !== null) {
    const linkMatches = match[1].split(/\s*,\s*/).map((rawLink) => rawLink.match(/^\[\{([^}]+)\}\]\((?:@#(\d+))?\)$/));
    const comparedWords = (linkMatches.every((linkMatch) => linkMatch !== null)) ? linkMatches.map((linkMatch) => new SimpleWord({
      number: (linkMatch[2] !== undefined) ? +linkMatch[2] : -1,
      spelling: linkMatch[1]
    })) : [];
    const text = rawText.slice(match[0].length);
    return [comparedWords, text];
  } else {
    return [[], rawText];
  }
}

export function deserializePhrase(rawPhrase: any): Phrase {
  const phrase = {
    spelling: rawPhrase["form"],
    terms: rawPhrase["terms"],
    termString: rawPhrase["termString"]
  } satisfies Phrase;
  return phrase;
}

export function deserializeRelation(rawRelation: any): Relation {
  const relation = {
    title: rawRelation["titles"][0] ?? "関連語素",
    word: new SimpleWord({number: rawRelation["number"], spelling: rawRelation["spelling"]})
  } satisfies Relation;
  return relation;
}

export type WordResolver = (number: number) => Word | null;
