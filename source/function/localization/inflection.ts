//

import type {InflectionDescriptor, InflectionDescriptorSegment} from "../morphology/type";
import type {NaturalLocaleWithAbbreviation} from "./type";


const INFLECTION_LABEL_MAP = {
  verbant: {ja: "用言", jaAbbr: "用", en: "Verbant", enAbbr: "VER"},
  substant: {ja: "体言", jaAbbr: "体", en: "Substant", enAbbr: "SUB"},
  preposition: {ja: "前置辞", jaAbbr: "前", en: "Preposition", enAbbr: "PREP"},
  particle: {ja: "小辞", jaAbbr: "小", en: "Particle", enAbbr: "PART"},
  base: {ja: "基本形", jaAbbr: "基", en: "Base", enAbbr: "BAS"},
  noun: {ja: "名詞形", jaAbbr: "名", en: "Noun", enAbbr: "NON"},
  adjective: {ja: "形容詞形", jaAbbr: "形", en: "Adjective", enAbbr: "ADJ"},
  adverb: {ja: "副詞形", jaAbbr: "副", en: "Adverb", enAbbr: "ADV"},
  prepositional: {ja: "前置形", jaAbbr: "前", en: "Prepositional", enAbbr: "PRP"},
  verbophoric: {ja: "連用", jaAbbr: "用", en: "Verbophoric", enAbbr: "VPH"},
  substophoric: {ja: "連体", jaAbbr: "体", en: "Substophoric", enAbbr: "SPH"},
  water: {ja: "水類", jaAbbr: "水", en: "Water", enAbbr: "W"},
  fire: {ja: "火類", jaAbbr: "火", en: "Fire", enAbbr: "F"},
  nominative: {ja: "主格", jaAbbr: "主", en: "Nominative", enAbbr: "NOM"},
  accusative: {ja: "対格", jaAbbr: "対", en: "Accusative", enAbbr: "ACC"},
  dative: {ja: "与格", jaAbbr: "与", en: "Dative", enAbbr: "DAT"},
  ablative: {ja: "奪格", jaAbbr: "奪", en: "Ablative", enAbbr: "ABL"},
  instrumental: {ja: "具格", jaAbbr: "具", en: "Instrumental", enAbbr: "INS"},
  locative: {ja: "処格", jaAbbr: "処", en: "Locative", enAbbr: "LOC"},
  definite: {ja: "定", jaAbbr: "定", en: "Definite", enAbbr: "DF"},
  indefinite: {ja: "不定", jaAbbr: "不定", en: "Indefinite", enAbbr: "INDF"},
  simple: {ja: "単純型", jaAbbr: "単", en: "Simple", enAbbr: "SIMP"},
  k: {ja: "K 型", jaAbbr: "K", en: "K-type", enAbbr: "K"},
  active: {ja: "能動態", jaAbbr: "能", en: "Active", enAbbr: "ACT"},
  passive: {ja: "受動態", jaAbbr: "受", en: "Passive", enAbbr: "PAS"},
  present: {ja: "現在時制", jaAbbr: "現", en: "Present", enAbbr: "PRS"},
  past: {ja: "過去時制", jaAbbr: "過", en: "Past", enAbbr: "PST"},
  thirdDefinite: {ja: "三人称定", jaAbbr: "三定", en: "Third definite", enAbbr: "3DF"},
  thirdIndefinite: {ja: "三人称不定", jaAbbr: "三不定", en: "Third indefinite", enAbbr: "3INDF"},
  second: {ja: "二人称", jaAbbr: "二", en: "Second", enAbbr: "2"},
  firstPlural: {ja: "一人称複数", jaAbbr: "一複", en: "First plural", enAbbr: "1PL"},
  firstSingular: {ja: "一人称単数", jaAbbr: "一単", en: "First singular", enAbbr: "1SG"},
  single: {ja: "単独", jaAbbr: "独", en: "Single", enAbbr: "SNG"},
  attached: {ja: "付随", jaAbbr: "付", en: "Attached", enAbbr: "ATT"},
  short: {ja: "短屈折", jaAbbr: "短", en: "Short", enAbbr: "SH"}
} as const satisfies Record<InflectionDescriptorSegment, Record<NaturalLocaleWithAbbreviation, string>>;

export function localizeInflectionDescriptor(descriptor: InflectionDescriptor, locale: NaturalLocaleWithAbbreviation): string {
  const segments = descriptor.split(".") as Array<InflectionDescriptorSegment>;
  const localizedSegments = segments.map((segment) => localizeInflectionDescriptorSegment(segment, locale));
  return localizedSegments.join(".");
}

export function localizeInflectionDescriptorSegment(segment: InflectionDescriptorSegment, locale: NaturalLocaleWithAbbreviation): string {
  return INFLECTION_LABEL_MAP[segment][locale];
}