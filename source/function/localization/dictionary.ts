//

import type {EquivalentType, RelationType} from "../../dictionary";
import type {NaturalLocale} from "./type";


const EQUIVALENT_TYPE_LABEL_MAP = {
  noun: {ja: "名詞", en: "Noun"},
  water: {ja: "水類", en: "Water"},
  fire: {ja: "火類", en: "Fire"},
  biclass: {ja: "両類", en: "Biclass"},
  adjective: {ja: "形容詞", en: "Adjective"},
  adverb: {ja: "副詞", en: "Adverb"},
  simple: {ja: "単純型", en: "Simple"},
  k: {ja: "K 型", en: "K-type"},
  adpredicative: {ja: "連述詞", en: "Adpredicative"},
  omnimodic: {ja: "汎詞", en: "Omnimodic"},
  verb: {ja: "動詞", en: "Verb"},
  interjection: {ja: "間投詞", en: "Interjection"},
  preposition: {ja: "前置辞", en: "Preposition"},
  particle: {ja: "小辞", en: "Particle"},
  conjunction: {ja: "連結辞", en: "Conjunction"},
  functional: {ja: "機能辞", en: "Functional"},
  root: {ja: "語根", en: "Root"},
  affix: {ja: "成幹辞", en: "Affix"}
} as const satisfies Record<EquivalentType[number], Record<NaturalLocale, string>>;

export function localizeEquivalentType(type: EquivalentType, locale: NaturalLocale): string {
  const localizedSegments = type.map((segment) => localizeEquivalentTypeSegment(segment, locale));
  return localizedSegments.join(", ");
}

export function localizeEquivalentTypeSegment(type: EquivalentType[number], locale: NaturalLocale): string {
  return EQUIVALENT_TYPE_LABEL_MAP[type][locale];
}

const RELATION_TYPE_LABEL_MAP = {
  synonymous: {ja: "類義語素", en: "Synonymous"},
  antonymous: {ja: "対義語素", en: "Antonymous"},
  interchangeable: {ja: "同義語素", en: "Interchangeable"},
  other: {ja: "関連語", en: "Other"}
} as const satisfies Record<RelationType, Record<NaturalLocale, string>>;

export function localizeRelationType(type: RelationType, locale: NaturalLocale): string {
  return RELATION_TYPE_LABEL_MAP[type][locale];
}