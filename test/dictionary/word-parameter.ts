//

import fs from "fs/promises";
import {beforeAll, describe, expect, test} from "vitest";
import {Dictionary, NormalWordParameter, WordIgnoreOptions, WordParameter, readDictionary} from "../../source";


async function getDictionary(): Promise<Dictionary> {
  const jsonString = await fs.readFile("test/dictionary/word-parameter.zpdc", "utf-8");
  const dictionary = readDictionary(jsonString);
  return dictionary;
}

function createIgnoreOptions(options: Partial<WordIgnoreOptions>): WordIgnoreOptions {
  return {case: false, diacritic: false, space: false, wave: false, ...options};
}

function expectSearchResult(dictionary: Dictionary, parameter: WordParameter, expectedNumbers: Array<number>): void {
  const hitNumbers = dictionary.searchWords(parameter).map((word) => word.number);
  const hitNumbersSet = new Set(hitNumbers);
  const expectedNumbersSet = new Set(expectedNumbers);
  expect(hitNumbersSet, JSON.stringify(parameter)).toEqual(expectedNumbersSet);
}

describe("search words", () => {
  let dictionary = undefined as unknown as Dictionary;
  beforeAll(async () => {
    dictionary = await getDictionary();
  });
  test("exact match on spelling", () => {
    expectSearchResult(dictionary, new NormalWordParameter("му̂рраҕ", "spelling", "exact", createIgnoreOptions({})), [780]);
    expectSearchResult(dictionary, new NormalWordParameter("ли̂ккасо", "spelling", "exact", createIgnoreOptions({})), [126]);
    expectSearchResult(dictionary, new NormalWordParameter("ли̂ккас", "spelling", "exact", createIgnoreOptions({})), []);
  });
  test("prefix match on spelling", () => {
    expectSearchResult(dictionary, new NormalWordParameter("гобли̂", "spelling", "prefix", createIgnoreOptions({})), [2064]);
    expectSearchResult(dictionary, new NormalWordParameter("фу̂хте", "spelling", "prefix", createIgnoreOptions({})), [2048, 2070]);
  });
  test("suffix match on spelling", () => {
    expectSearchResult(dictionary, new NormalWordParameter("сарео̂рашше", "spelling", "suffix", createIgnoreOptions({})), [2286]);
    expectSearchResult(dictionary, new NormalWordParameter("ккасо", "spelling", "suffix", createIgnoreOptions({})), [126, 2992]);
    expectSearchResult(dictionary, new NormalWordParameter("ео̂рашше", "spelling", "suffix", createIgnoreOptions({})), [59, 2286]);
  });
  test("part match on spelling", () => {
    expectSearchResult(dictionary, new NormalWordParameter("ззе̂", "spelling", "part", createIgnoreOptions({})), [2617]);
    expectSearchResult(dictionary, new NormalWordParameter("би̂кк", "spelling", "part", createIgnoreOptions({})), [1570, 2734]);
  });
  test("regular match on spelling", () => {
    expectSearchResult(dictionary, new NormalWordParameter("^[бв]ецу̂с$", "spelling", "regular", createIgnoreOptions({})), [2914]);
    expectSearchResult(dictionary, new NormalWordParameter("^бо.*н$", "spelling", "regular", createIgnoreOptions({})), [2078, 2698]);
    expectSearchResult(dictionary, new NormalWordParameter("^ко(з|ц)", "spelling", "regular", createIgnoreOptions({})), [2617]);
  });
  test("regular match with invalid regexp", () => {
    expectSearchResult(dictionary, new NormalWordParameter("(", "spelling", "regular", createIgnoreOptions({})), []);
  });
  test("search modes", () => {
    expectSearchResult(dictionary, new NormalWordParameter("枕", "term", "exact", createIgnoreOptions({})), [2652]);
    expectSearchResult(dictionary, new NormalWordParameter("枕", "spelling", "exact", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("枕", "both", "exact", createIgnoreOptions({})), [2652]);
    expectSearchResult(dictionary, new NormalWordParameter("ху̂ллад", "term", "exact", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("ху̂ллад", "both", "exact", createIgnoreOptions({})), [3040]);
    expectSearchResult(dictionary, new NormalWordParameter("笛", "both", "exact", createIgnoreOptions({})), [3040]);
  });
  test("match on terms", () => {
    expectSearchResult(dictionary, new NormalWordParameter("小麦", "term", "exact", createIgnoreOptions({})), [3066]);
    expectSearchResult(dictionary, new NormalWordParameter("月", "term", "exact", createIgnoreOptions({})), [120, 126]);
    expectSearchResult(dictionary, new NormalWordParameter("曲が", "term", "prefix", createIgnoreOptions({})), [1501, 2488]);
    expectSearchResult(dictionary, new NormalWordParameter("叩く", "term", "suffix", createIgnoreOptions({})), [3038]);
    expectSearchResult(dictionary, new NormalWordParameter("人工言語", "term", "part", createIgnoreOptions({})), [625, 1311]);
  });
  test("ignore diacritics", () => {
    expectSearchResult(dictionary, new NormalWordParameter("мурраҕ", "spelling", "exact", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("мурраҕ", "spelling", "exact", createIgnoreOptions({diacritic: true})), [780]);
    expectSearchResult(dictionary, new NormalWordParameter("бошуну", "spelling", "exact", createIgnoreOptions({diacritic: true})), [2652]);
    expectSearchResult(dictionary, new NormalWordParameter("бошу̂ну", "spelling", "exact", createIgnoreOptions({diacritic: true})), [2652]);
  });
  test("ignore case", () => {
    expectSearchResult(dictionary, new NormalWordParameter("Е̂ЖЖО", "spelling", "exact", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("Е̂ЖЖО", "spelling", "exact", createIgnoreOptions({case: true})), [733]);
    expectSearchResult(dictionary, new NormalWordParameter("ol", "term", "exact", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("ol", "term", "exact", createIgnoreOptions({case: true})), [514]);
  });
  test("ignore case in regular expression", () => {
    expectSearchResult(dictionary, new NormalWordParameter("^Е̂ЖЖ\\D$", "spelling", "regular", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("^Е̂ЖЖ\\D$", "spelling", "regular", createIgnoreOptions({case: true})), [733]);
    expectSearchResult(dictionary, new NormalWordParameter("^ТИ̂ВВАМ\\S$", "spelling", "regular", createIgnoreOptions({case: true})), [3066]);
    expectSearchResult(dictionary, new NormalWordParameter("^ГОБЛИ̂\\W", "spelling", "regular", createIgnoreOptions({case: true})), [2064]);
  });
  test("ignore spaces", () => {
    expectSearchResult(dictionary, new NormalWordParameter("18個", "term", "exact", createIgnoreOptions({})), []);
    expectSearchResult(dictionary, new NormalWordParameter("18個", "term", "exact", createIgnoreOptions({space: true})), [1729]);
    expectSearchResult(dictionary, new NormalWordParameter("月に1回", "term", "exact", createIgnoreOptions({space: true})), [1570]);
  });
});
