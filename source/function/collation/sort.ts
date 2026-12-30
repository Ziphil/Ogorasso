//


const LETTER_SORT_WEIGHTS = new Map([
  ["к", 0], ["г", 1], ["х", 2], ["ҕ", 3],
  ["т", 4], ["д", 5], ["с", 6], ["з", 7],
  ["п", 8], ["б", 9], ["ф", 10], ["в", 11],
  ["ҫ", 12], ["ҙ", 13], ["ш", 14], ["ж", 15],
  ["ц", 16], ["ӟ", 17], ["ч", 18], ["ӝ", 19],
  ["ӈ", 20], ["н", 21], ["м", 22],
  ["л", 23], ["р", 24], ["й", 25], ["ў", 26], ["ъ", 27],
  ["е", 28], ["и", 29], ["о", 30], ["у", 31], ["а", 32]
]);
const DIACRITIC_SORT_WEIGHTS = new Map([
  ["\u0302", 1],
  ["\u0300", 2],
  ["\u0301", 3]
]);

export function calcSpellingSortWeight(spelling: string): SpellingSortWeight {
  const charWeights = calcCharSortWeights(spelling);
  const spellingWeight = [
    ...charWeights.map(([letterWeight]) => letterWeight),
    -1,
    ...charWeights.map(([, diacriticWeight]) => diacriticWeight)
  ];
  return spellingWeight;
}

/** 綴りをソートキーに変換します。
 * ソートキー同士を単純な文字列比較 (`<` など) で比べると、綴りの字母順の比較になります。
 * `localeCompare` は字母順にならないので使わないでください。*/
export function calcSpellingSortKey(spelling: string): SpellingSortKey {
  return convertSortWeightToSortKey(calcSpellingSortWeight(spelling));
}

function calcCharSortWeights(spelling: string): Array<CharSortWeight> {
  const weights = [] as Array<CharSortWeight>;
  let previousLetter = false;
  for (const char of spelling.toLowerCase()) {
    const letterWeight = LETTER_SORT_WEIGHTS.get(char);
    const diacriticWeight = DIACRITIC_SORT_WEIGHTS.get(char);
    if (letterWeight !== undefined) {
      weights.push([letterWeight, 0]);
      previousLetter = true;
    } else if (diacriticWeight !== undefined && previousLetter) {
      weights[weights.length - 1] = [weights[weights.length - 1][0], diacriticWeight];
      previousLetter = false;
    } else {
      previousLetter = false;
    }
  }
  return weights;
}

/** 重み配列をソートキーに変換します。
 * ソートキー同士を単純な文字列比較 (`<` など) で比べると、綴りの字母順の比較になります。
 * `localeCompare` は字母順にならないので使わないでください。*/
export function convertSortWeightToSortKey(sortWeight: SpellingSortWeight): SpellingSortKey {
  return String.fromCodePoint(...sortWeight.map((weight) => weight + 0x22));
}

export function compareSortKey(firstSortKey: SpellingSortKey, secondSortKey: SpellingSortKey): number {
  if (firstSortKey < secondSortKey) {
    return -1;
  } else if (firstSortKey > secondSortKey) {
    return 1;
  } else {
    return 0;
  }
}

export type CharSortWeight = readonly [letter: number, diacritic: number];
export type SpellingSortWeight = ReadonlyArray<number>;
export type SpellingSortKey = string;;