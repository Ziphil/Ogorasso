//

import {Dictionary, Word} from "../../dictionary";
import {checkWordSpelling} from "./anatomy";
import {WordResolver, deserializeEntry, deserializeWord} from "./entry";


export function readDictionary(jsonString: string): Dictionary {
  const json = JSON.parse(jsonString);
  return deserializeDictionary(json);
}

export function deserializeDictionary(rawDictionary: any): Dictionary {
  const rawEntries = rawDictionary["words"] as Array<any>;
  const wordResolver = createWordResolver(rawEntries);
  const entries = rawEntries.map((rawEntry) => deserializeEntry(rawEntry, wordResolver));
  const words = entries.filter((entry) => entry.kind === "word");
  const roots = entries.filter((entry) => entry.kind === "root");
  const affixes = entries.filter((entry) => entry.kind === "affix");
  const patterns = entries.filter((entry) => entry.kind === "pattern");
  const themes = entries.filter((entry) => entry.kind === "theme");
  const dictionary = new Dictionary({words, roots, affixes, patterns, themes});
  return dictionary;
}

/** 生データの単語エントリーを必要になった時点で変換し、変換結果を使い回す `WordResolver` を作成します。
 * 複合語基の構成要素は、複合語基より先に変換されます。 */
function createWordResolver(rawEntries: Array<any>): WordResolver {
  const rawWordEntries = new Map<number, any>(rawEntries.filter((rawEntry) => checkWordSpelling(rawEntry["spelling"])).map((rawEntry) => [+rawEntry["number"], rawEntry]));
  const words = new Map<number, Word>();
  const pendingNumbers = new Set<number>();
  const wordResolver = function (number: number): Word | null {
    const cachedWord = words.get(number);
    const rawEntry = rawWordEntries.get(number);
    if (cachedWord !== undefined) {
      return cachedWord;
    } else if (rawEntry !== undefined) {
      if (!pendingNumbers.has(number)) {
        pendingNumbers.add(number);
        const word = deserializeWord(rawEntry, wordResolver);
        pendingNumbers.delete(number);
        words.set(number, word);
        return word;
      } else {
        throw new Error(`circular compound constituents: \`${rawEntry["spelling"]}\``);
      }
    } else {
      return null;
    }
  };
  return wordResolver;
}
