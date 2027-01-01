//


const LETTER_COLLATION_WEIGHTS = new Map([
  ["к", 0], ["г", 1], ["х", 2], ["ҕ", 3],
  ["т", 4], ["д", 5], ["с", 6], ["з", 7],
  ["п", 8], ["б", 9], ["ф", 10], ["в", 11],
  ["ҫ", 12], ["ҙ", 13], ["ш", 14], ["ж", 15],
  ["ц", 16], ["ӟ", 17], ["ч", 18], ["ӝ", 19],
  ["ӈ", 20], ["н", 21], ["м", 22],
  ["л", 23], ["р", 24], ["й", 25], ["ў", 26], ["ъ", 27],
  ["е", 28], ["и", 29], ["о", 30], ["у", 31], ["а", 32]
]);
const DIACRITIC_COLLATION_WEIGHTS = new Map([
  ["\u0302", 1],
  ["\u0300", 2],
  ["\u0301", 3]
]);

export function calcSpellingCollationWeight(spelling: string): SpellingCollationWeight {
  const charWeights = calcCharCollationWeights(spelling);
  const spellingWeight = [
    ...charWeights.map(([letterWeight]) => letterWeight),
    -1,
    ...charWeights.map(([, diacriticWeight]) => diacriticWeight)
  ];
  return spellingWeight;
}

/** 綴りを照合キーに変換します。
 * 照合キー同士を単純な文字列比較 (`<` など) で比べると、綴りの字母順の比較になります。
 * `localeCompare` は字母順にならないので使わないでください。*/
export function calcSpellingCollationKey(spelling: string): SpellingCollationKey {
  return convertCollationWeightToCollationKey(calcSpellingCollationWeight(spelling));
}

function calcCharCollationWeights(spelling: string): Array<CharCollationWeight> {
  const weights = [] as Array<CharCollationWeight>;
  let previousLetter = false;
  for (const char of spelling.toLowerCase()) {
    const letterWeight = LETTER_COLLATION_WEIGHTS.get(char);
    const diacriticWeight = DIACRITIC_COLLATION_WEIGHTS.get(char);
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

/** 重み配列を照合キーに変換します。
 * 照合キー同士を単純な文字列比較 (`<` など) で比べると、綴りの字母順の比較になります。
 * `localeCompare` は字母順にならないので使わないでください。*/
export function convertCollationWeightToCollationKey(collationWeight: SpellingCollationWeight): SpellingCollationKey {
  return String.fromCodePoint(...collationWeight.map((weight) => weight + 0x22));
}

export function compareCollationKey(firstCollationKey: SpellingCollationKey, secondCollationKey: SpellingCollationKey): number {
  if (firstCollationKey < secondCollationKey) {
    return -1;
  } else if (firstCollationKey > secondCollationKey) {
    return 1;
  } else {
    return 0;
  }
}

export type CharCollationWeight = readonly [letter: number, diacritic: number];
export type SpellingCollationWeight = ReadonlyArray<number>;
export type SpellingCollationKey = string;;