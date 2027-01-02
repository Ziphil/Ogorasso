//

import {InflectionDescriptor} from "../morphology/type";
import type {NaturalLocaleWithAbbreviation} from "./type";


const INFLECTION_LABEL_MAP = new Map<string, Record<NaturalLocaleWithAbbreviation, string>>([
  ["verbant", {ja: "用言", jaAbbr: "用", en: "verbant", enAbbr: "VER"}],
  ["substant", {ja: "体言", jaAbbr: "体", en: "substant", enAbbr: "SUB"}],
  ["preposition", {ja: "前置辞", jaAbbr: "前", en: "preposition", enAbbr: "PREP"}],
  ["particle", {ja: "小辞", jaAbbr: "小", en: "particle", enAbbr: "PART"}],
  ["base", {ja: "基本", jaAbbr: "基", en: "base", enAbbr: "BAS"}],
  ["noun", {ja: "名詞", jaAbbr: "名", en: "noun", enAbbr: "NON"}],
  ["adjective", {ja: "形容詞", jaAbbr: "形", en: "adjective", enAbbr: "ADJ"}],
  ["adverb", {ja: "副詞", jaAbbr: "副", en: "adverb", enAbbr: "ADV"}],
  ["prepositional", {ja: "前置", jaAbbr: "前", en: "prepositional", enAbbr: "PRP"}],
  ["verbophoric", {ja: "連用", jaAbbr: "用", en: "verbophoric", enAbbr: "VPH"}],
  ["substophoric", {ja: "連体", jaAbbr: "体", en: "substophoric", enAbbr: "SPH"}],
  ["water", {ja: "水類", jaAbbr: "水", en: "water", enAbbr: "W"}],
  ["fire", {ja: "火類", jaAbbr: "火", en: "fire", enAbbr: "F"}],
  ["nominative", {ja: "主格", jaAbbr: "主", en: "nominative", enAbbr: "NOM"}],
  ["accusative", {ja: "対格", jaAbbr: "対", en: "accusative", enAbbr: "ACC"}],
  ["dative", {ja: "与格", jaAbbr: "与", en: "dative", enAbbr: "DAT"}],
  ["ablative", {ja: "奪格", jaAbbr: "奪", en: "ablative", enAbbr: "ABL"}],
  ["instrumental", {ja: "具格", jaAbbr: "具", en: "instrumental", enAbbr: "INS"}],
  ["locative", {ja: "処格", jaAbbr: "処", en: "locative", enAbbr: "LOC"}],
  ["definite", {ja: "定", jaAbbr: "定", en: "definite", enAbbr: "DF"}],
  ["indefinite", {ja: "不定", jaAbbr: "不定", en: "indefinite", enAbbr: "INDF"}],
  ["simple", {ja: "単純型", jaAbbr: "単", en: "simple", enAbbr: "SIMP"}],
  ["k", {ja: "K型", jaAbbr: "K", en: "K-type", enAbbr: "K"}],
  ["active", {ja: "能動", jaAbbr: "能", en: "active", enAbbr: "ACT"}],
  ["passive", {ja: "受動", jaAbbr: "受", en: "passive", enAbbr: "PAS"}],
  ["present", {ja: "現在", jaAbbr: "現", en: "present", enAbbr: "PRS"}],
  ["past", {ja: "過去", jaAbbr: "過", en: "past", enAbbr: "PST"}],
  ["thirdDefinite", {ja: "三人称定", jaAbbr: "三定", en: "third definite", enAbbr: "3DF"}],
  ["thirdIndefinite", {ja: "三人称不定", jaAbbr: "三不定", en: "third indefinite", enAbbr: "3INDF"}],
  ["second", {ja: "二人称", jaAbbr: "二", en: "second", enAbbr: "2"}],
  ["firstPlural", {ja: "一人称複数", jaAbbr: "一複", en: "first plural", enAbbr: "1PL"}],
  ["firstSingular", {ja: "一人称単数", jaAbbr: "一単", en: "first singular", enAbbr: "1SG"}],
  ["single", {ja: "単独", jaAbbr: "独", en: "single", enAbbr: "SNG"}],
  ["attached", {ja: "付随", jaAbbr: "付", en: "attached", enAbbr: "ATT"}]
]);

export function localizeInflectionDescriptor(descriptor: InflectionDescriptor, locale: NaturalLocaleWithAbbreviation): string {
  const segments = descriptor.split(".");
  const localizedSegments = segments.map((segment) => localizeInflectionDescriptorSegment(segment, locale));
  return localizedSegments.join(".");
}

export function localizeInflectionDescriptorSegment(segment: string, locale: NaturalLocaleWithAbbreviation): string {
  return INFLECTION_LABEL_MAP.get(segment)?.[locale] ?? segment;
}