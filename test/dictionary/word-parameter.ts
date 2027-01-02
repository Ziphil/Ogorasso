//

import fs from "fs/promises";
import {beforeAll, describe, expect, test} from "vitest";
import {Dictionary, ExactWordParameter, NormalWordParameter, WordIgnoreOptions, WordMatch, WordParameter, readDictionary} from "../../source";


async function getDictionary(): Promise<Dictionary> {
  const jsonString = await fs.readFile("test/dictionary/word-parameter.zpdc", "utf-8");
  const dictionary = readDictionary(jsonString);
  return dictionary;
}

function createIgnoreOptions(options: Partial<WordIgnoreOptions>): WordIgnoreOptions {
  return {case: false, diacritic: false, space: false, wave: false, ...options};
}

function expectHitNumbers(dictionary: Dictionary, parameter: WordParameter, expectedNumbers: Array<number>): void {
  const hitNumbers = dictionary.searchWords(parameter).map(([word]) => word.number);
  const message = JSON.stringify(parameter);
  expect(new Set(hitNumbers), message).toEqual(new Set(expectedNumbers));
}

function expectHitMatches(dictionary: Dictionary, parameter: WordParameter, number: number, expectedMatches: Array<WordMatch>): void {
  const matches = dictionary.searchWords(parameter).find(([word]) => word.number === number)?.[1] ?? [];
  const message = JSON.stringify(parameter);
  expect(new Set(matches), message).toEqual(new Set(expectedMatches));
}

describe("normal", () => {
  let dictionary = undefined as unknown as Dictionary;
  beforeAll(async () => {
    dictionary = await getDictionary();
  });
  test("on spelling, exact match", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("му̂рраҕ", "spelling", "exact", createIgnoreOptions({})), [780]);
    expectHitNumbers(dictionary, new NormalWordParameter("ли̂ккасо", "spelling", "exact", createIgnoreOptions({})), [126]);
    expectHitNumbers(dictionary, new NormalWordParameter("ли̂кк", "spelling", "exact", createIgnoreOptions({})), []);
  });
  test("on spelling, prefix match", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("гобли̂", "spelling", "prefix", createIgnoreOptions({})), [2064]);
    expectHitNumbers(dictionary, new NormalWordParameter("фу̂хте", "spelling", "prefix", createIgnoreOptions({})), [2048, 2070]);
  });
  test("on spelling, suffix match", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("сарео̂рашше", "spelling", "suffix", createIgnoreOptions({})), [2286]);
    expectHitNumbers(dictionary, new NormalWordParameter("ккасо", "spelling", "suffix", createIgnoreOptions({})), [126, 1570, 2992]);
    expectHitNumbers(dictionary, new NormalWordParameter("ео̂рашше", "spelling", "suffix", createIgnoreOptions({})), [59, 2286]);
  });
  test("on spelling, part match", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("ззе̂", "spelling", "part", createIgnoreOptions({})), [2617]);
    expectHitNumbers(dictionary, new NormalWordParameter("би̂кк", "spelling", "part", createIgnoreOptions({})), [1570, 2734]);
  });
  test("on spelling, regular match", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("^[бв]ецу̂с$", "spelling", "regular", createIgnoreOptions({})), [2914]);
    expectHitNumbers(dictionary, new NormalWordParameter("^бо.*н$", "spelling", "regular", createIgnoreOptions({})), [2078, 2698]);
    expectHitNumbers(dictionary, new NormalWordParameter("^ко(з|ц)", "spelling", "regular", createIgnoreOptions({})), [2617]);
  });
  test("regular match with invalid regexp", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("(", "spelling", "regular", createIgnoreOptions({})), []);
  });
  test("on terms", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("小麦", "term", "exact", createIgnoreOptions({})), [3066]);
    expectHitNumbers(dictionary, new NormalWordParameter("月", "term", "exact", createIgnoreOptions({})), [120, 126]);
    expectHitNumbers(dictionary, new NormalWordParameter("曲が", "term", "prefix", createIgnoreOptions({})), [1501, 2488]);
    expectHitNumbers(dictionary, new NormalWordParameter("叩く", "term", "suffix", createIgnoreOptions({})), [3038]);
    expectHitNumbers(dictionary, new NormalWordParameter("人工言語", "term", "part", createIgnoreOptions({})), [625, 1311]);
  });
  test("search modes", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("枕", "term", "exact", createIgnoreOptions({})), [2652]);
    expectHitNumbers(dictionary, new NormalWordParameter("枕", "spelling", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("枕", "both", "exact", createIgnoreOptions({})), [2652]);
    expectHitNumbers(dictionary, new NormalWordParameter("ху̂ллад", "term", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("ху̂ллад", "both", "exact", createIgnoreOptions({})), [3040]);
    expectHitNumbers(dictionary, new NormalWordParameter("笛", "both", "exact", createIgnoreOptions({})), [3040]);
  });
  test("ignore diacritics", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("мурраҕ", "spelling", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("мурраҕ", "spelling", "exact", createIgnoreOptions({diacritic: true})), [780]);
    expectHitNumbers(dictionary, new NormalWordParameter("бошуну", "spelling", "exact", createIgnoreOptions({diacritic: true})), [2652]);
    expectHitNumbers(dictionary, new NormalWordParameter("бошу̂ну", "spelling", "exact", createIgnoreOptions({diacritic: true})), [2652]);
  });
  test("ignore case", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("Е̂ЖЖО", "spelling", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("Е̂ЖЖО", "spelling", "exact", createIgnoreOptions({case: true})), [733]);
    expectHitNumbers(dictionary, new NormalWordParameter("ol", "term", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("ol", "term", "exact", createIgnoreOptions({case: true})), [514]);
  });
  test("ignore case, regular match", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("^Е̂ЖЖ\\D$", "spelling", "regular", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("^Е̂ЖЖ\\D$", "spelling", "regular", createIgnoreOptions({case: true})), [733]);
    expectHitNumbers(dictionary, new NormalWordParameter("^ТИ̂ВВАМ\\S$", "spelling", "regular", createIgnoreOptions({case: true})), [3066]);
    expectHitNumbers(dictionary, new NormalWordParameter("^ГОБЛИ̂\\W", "spelling", "regular", createIgnoreOptions({case: true})), [2064]);
  });
  test("ignore spaces", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("18個", "term", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("18個", "term", "exact", createIgnoreOptions({space: true})), [1729]);
    expectHitNumbers(dictionary, new NormalWordParameter("月に1回", "term", "exact", createIgnoreOptions({space: true})), [1570]);
  });
});

describe("normal, suggest inflected forms", () => {
  let dictionary = undefined as unknown as Dictionary;
  beforeAll(async () => {
    dictionary = await getDictionary();
  });
  test("basic", () => {
    expectHitNumbers(dictionary, new NormalWordParameter("ли̂ккас", "spelling", "exact", createIgnoreOptions({})), [126]);
    expectHitNumbers(dictionary, new NormalWordParameter("ли̂ккас", "both", "exact", createIgnoreOptions({})), [126]);
    expectHitNumbers(dictionary, new NormalWordParameter("ли̂ккас", "term", "exact", createIgnoreOptions({})), []);
    expectHitNumbers(dictionary, new NormalWordParameter("ти̂ввамос", "spelling", "exact", createIgnoreOptions({})), [3066]);
    expectHitNumbers(dictionary, new NormalWordParameter("ЛИ̂ККАС", "spelling", "exact", createIgnoreOptions({case: true})), [126]);
    expectHitNumbers(dictionary, new NormalWordParameter("лекоззе̂к", "spelling", "prefix", createIgnoreOptions({})), [2617]);
    expectHitNumbers(dictionary, new NormalWordParameter("до̀коззе̂к", "spelling", "part", createIgnoreOptions({})), [2617]);
    expectHitNumbers(dictionary, new NormalWordParameter("^и́", "spelling", "regular", createIgnoreOptions({})), [396]);
  });
  test("kinds of matches", () => {
    expectHitMatches(dictionary, new NormalWordParameter("ли̂ккасо", "spelling", "exact", createIgnoreOptions({})), 126, [
      {kind: "direct"},
      {kind: "inflection", inflection: {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("ли̂ккас", "spelling", "exact", createIgnoreOptions({})), 126, [
      {kind: "inflection", inflection: {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("ти̂ввамос", "spelling", "exact", createIgnoreOptions({})), 3066, [
      {kind: "inflection", inflection: {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite", short: false}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("小麦", "term", "exact", createIgnoreOptions({})), 3066, [
      {kind: "direct"}
    ]);
  });
  test("inflection match, substant", () => {
    expectHitMatches(dictionary, new NormalWordParameter("лоти̂ввамов", "spelling", "exact", createIgnoreOptions({})), 3066, [
      {kind: "inflection", inflection: {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("ти̂ввама", "spelling", "exact", createIgnoreOptions({})), 3066, [
      {kind: "inflection", inflection: {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false}},
      {kind: "inflection", inflection: {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("ти̂вваму̀к", "spelling", "exact", createIgnoreOptions({})), 3066, [
      {kind: "inflection", inflection: {sort: "substant", category: "adverb", type: "k"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("ти̂ввамѐ", "spelling", "exact", createIgnoreOptions({})), 3066, [
      {kind: "inflection", inflection: {sort: "substant", category: "prepositional", gender: "water"}}
    ]);
  });
  test("inflection match, verbant", () => {
    expectHitMatches(dictionary, new NormalWordParameter("текоззе̂к", "spelling", "exact", createIgnoreOptions({})), 2617, [
      {kind: "inflection", inflection: {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "water"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("бамедо̀коззе̂кан", "spelling", "exact", createIgnoreOptions({})), 2617, [
      {kind: "inflection", inflection: {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstPlural", gender: "water"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("анзи̂соз", "spelling", "exact", createIgnoreOptions({})), 2488, [
      {kind: "inflection", inflection: {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("локоззе̂кровас", "spelling", "exact", createIgnoreOptions({})), 2617, [
      {kind: "inflection", inflection: {sort: "verbant", category: "adjective", voice: "active", phoricity: "substophoric", gender: "fire", case: "dative", definiteness: "definite"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("до̀коззе̂клос", "spelling", "exact", createIgnoreOptions({})), 2617, [
      {kind: "inflection", inflection: {sort: "verbant", category: "noun", voice: "passive", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite"}}
    ]);
  });
  test("inflection match, preposition", () => {
    expectHitMatches(dictionary, new NormalWordParameter("вос", "spelling", "exact", createIgnoreOptions({})), 280, [
      {kind: "direct"},
      {kind: "inflection", inflection: {sort: "preposition", type: "single"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("восо̂свук", "spelling", "exact", createIgnoreOptions({})), 280, [
      {kind: "inflection", inflection: {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "dative"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("восо̂взамвук", "spelling", "exact", createIgnoreOptions({})), 280, [
      {kind: "inflection", inflection: {sort: "preposition", type: "attached", phoricity: "substophoric", case: "ablative"}}
    ]);
  });
  test("inflection match, particle", () => {
    expectHitMatches(dictionary, new NormalWordParameter("бал", "spelling", "exact", createIgnoreOptions({})), 396, [
      {kind: "direct"},
      {kind: "inflection", inflection: {sort: "particle", type: "single"}}
    ]);
    expectHitMatches(dictionary, new NormalWordParameter("и́бал", "spelling", "exact", createIgnoreOptions({})), 396, [
      {kind: "inflection", inflection: {sort: "particle", type: "attached"}}
    ]);
  });
});

describe("exact", () => {
  let dictionary = undefined as unknown as Dictionary;
  beforeAll(async () => {
    dictionary = await getDictionary();
  });
  test("existing", () => {
    expectHitNumbers(dictionary, new ExactWordParameter(780), [780]);
    expectHitNumbers(dictionary, new ExactWordParameter(2617), [2617]);
    expectHitNumbers(dictionary, new ExactWordParameter(280), [280]);
    expectHitNumbers(dictionary, new ExactWordParameter(2286), [2286]);
  });
  test("non-existing", () => {
    expectHitNumbers(dictionary, new ExactWordParameter(2311), []);
    expectHitNumbers(dictionary, new ExactWordParameter(99999), []);
    expectHitNumbers(dictionary, new ExactWordParameter(0), []);
    expectHitNumbers(dictionary, new ExactWordParameter(-780), []);
    expectHitNumbers(dictionary, new ExactWordParameter(780.5), []);
  });
  test("kinds of matches", () => {
    expectHitMatches(dictionary, new ExactWordParameter(126), 126, [{kind: "direct"}]);
    expectHitMatches(dictionary, new ExactWordParameter(2617), 2617, [{kind: "direct"}]);
    expectHitMatches(dictionary, new ExactWordParameter(396), 396, [{kind: "direct"}]);
  });
});
