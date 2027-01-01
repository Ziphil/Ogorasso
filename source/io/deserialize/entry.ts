//

import {
  AffixEntry,
  ComparisonInformation,
  Entry,
  Equivalent,
  EquivalentTypeMap,
  Information,
  OtherInformation,
  PatternEntry,
  Phrase,
  Relation,
  RelationTypeMap,
  RootEntry,
  Section,
  SectionKind,
  SimpleWord,
  ThemeEntry,
  Word
} from "../../dictionary";
import {assertNever} from "../../util/misc";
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
    anatomy: parseAnatomyRelation(rawEntry["spelling"], rawEntry["tags"], rawConcreteSections, rawAnatomyRelations, wordResolver) ?? null,
    sections: rawConcreteSections.map((rawSection) => deserializeSection(rawSection, "word")),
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
      sections: rawSections.map((rawSection) => deserializeSection(rawSection, "root")),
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
      sections: rawSections.map((rawSection) => deserializeSection(rawSection, "affix"))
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

export function deserializeSection<K extends SectionKind>(rawSection: any, kind: K): Section<K> {
  const rawRelations = rawSection["relations"] as Array<any>;
  const section = {
    equivalents: rawSection["equivalents"].map((rawEquivalent: any) => deserializeEquivalent(rawEquivalent, kind)),
    informations: rawSection["informations"].map(deserializeInformation),
    phrases: rawSection["phrases"].map(deserializePhrase),
    relations: rawRelations.filter((rawRelation) => !rawRelation["spelling"].includes("√") && !rawRelation["spelling"].includes("‹")).map((rawRelation) => deserializeRelation(rawRelation, kind))
  } satisfies Section<K>;
  return section;
}

export function deserializeEquivalent<K extends SectionKind>(rawEquivalent: any, kind: K): Equivalent<K> {
  const [genre, termString] = extractGenre(rawEquivalent["termString"]);
  const equivalent = {
    type: deserializeEquivalentType(rawEquivalent["titles"], kind) as EquivalentTypeMap[K],
    genre,
    terms: rawEquivalent["terms"],
    termString,
    fozinic: false,
    hidden: rawEquivalent["hidden"]
  } satisfies Equivalent<K>;
  return equivalent;
}

function deserializeEquivalentType(rawTitles: Array<string>, kind: SectionKind): EquivalentTypeMap[SectionKind] {
  const rawTitleString = rawTitles.join(",");
  if (kind === "word") {
    if (rawTitleString === "名詞,水類") {
      return ["noun", "water"];
    } else if (rawTitleString === "名詞,火類") {
      return ["noun", "fire"];
    } else if (rawTitleString === "名詞,両類") {
      return ["noun", "biclass"];
    } else if (rawTitleString === "形容詞" || rawTitleString === "形容詞,分詞") {
      return ["adjective"];
    } else if (rawTitleString === "副詞,単純型") {
      return ["adverb", "simple"];
    } else if (rawTitleString === "副詞,K 型") {
      return ["adverb", "k"];
    } else if (rawTitleString === "連述詞") {
      return ["adpredicative"];
    } else if (rawTitleString === "汎詞") {
      return ["omnimodic"];
    } else if (rawTitleString === "動詞") {
      return ["verb"];
    } else if (rawTitleString === "間投詞") {
      return ["interjection"];
    } else if (rawTitleString === "前置辞") {
      return ["preposition"];
    } else if (rawTitleString === "小辞") {
      return ["particle"];
    } else if (rawTitleString === "連結辞") {
      return ["conjunction"];
    } else if (rawTitleString === "機能辞") {
      return ["functional"];
    } else {
      return [];
    }
  } else if (kind === "root") {
    if (rawTitleString === "語根") {
      return ["root"];
    } else {
      return [];
    }
  } else if (kind === "affix") {
    if (rawTitleString === "成幹辞") {
      return ["affix"];
    } else {
      return [];
    }
  } else {
    return assertNever(kind);
  }
}

function extractGenre(rawTermString: string): [string | null, string] {
  const match = rawTermString.match(/^⟨([^⟩]*)⟩\s*/);
  if (match !== null) {
    const genre = match[1];
    const termString = rawTermString.slice(match[0].length);
    return [genre, termString];
  } else {
    return [null, rawTermString];
  }
}

export function deserializeInformation(rawInformation: any): Information {
  const type = getInformationType(rawInformation["title"]);
  if (type === "comparison") {
    const [comparedWords, text] = extractComparedWords(rawInformation["text"]);
    const information = {
      type,
      comparedWords,
      text,
      hidden: rawInformation["hidden"]
    } satisfies ComparisonInformation;
    return information;
  } else {
    const information = {
      type,
      text: rawInformation["text"],
      hidden: rawInformation["hidden"]
    } satisfies OtherInformation;
    return information;
  }
}

function getInformationType(rawInformationTitle: string): "comparison" | "meaning" | "usage" | "etymology" | "note" | "other" {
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

export function deserializeRelation<K extends SectionKind>(rawRelation: any, kind: K): Relation<K> {
  const relation = {
    type: deserializeRelationType(rawRelation["titles"], kind) as RelationTypeMap[K],
    word: new SimpleWord({number: rawRelation["number"], spelling: rawRelation["spelling"]})
  } satisfies Relation<K>;
  return relation;
}

function deserializeRelationType(rawTitles: Array<string>, kind: SectionKind): RelationTypeMap[SectionKind] {
  const rawTitleString = rawTitles.join(",");
  if (kind === "word") {
    if (rawTitleString === "類義語素") {
      return "synonymous";
    } else if (rawTitleString === "対義語素") {
      return "antonymous";
    } else if (rawTitleString === "同義語素") {
      return "interchangeable";
    } else {
      return "other";
    }
  } else if (kind === "root") {
    return "other";
  } else if (kind === "affix") {
    return "other";
  } else {
    return assertNever(kind);
  }
}

export type WordResolver = (number: number) => Word | null;
