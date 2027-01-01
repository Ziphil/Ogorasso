//

import {compareCollationKey} from "../function";
import {AffixEntry} from "./entry/affix";
import {PatternEntry} from "./entry/pattern";
import {RootEntry} from "./entry/root";
import {ThemeEntry} from "./entry/theme";
import {Word} from "./entry/word";
import {RootMatch, RootParameter} from "./root-parameter";
import {WordMatch, WordParameter, calcWordMatchPriority} from "./word-parameter";


export class Dictionary {

  public readonly words: ReadonlyArray<Word>;
  public readonly roots: ReadonlyArray<RootEntry>;
  public readonly affixes: ReadonlyArray<AffixEntry>;
  public readonly patterns: ReadonlyArray<PatternEntry>;
  public readonly themes: ReadonlyArray<ThemeEntry>;

  public constructor(initializer: Pick<Dictionary, "words" | "roots" | "affixes" | "patterns" | "themes">) {
    this.words = initializer.words;
    this.roots = initializer.roots;
    this.affixes = initializer.affixes;
    this.patterns = initializer.patterns;
    this.themes = initializer.themes;
  }

  /** 重めの処理をあらかじめ行っておくことで、検索時などの負荷を軽減します。
   * これを実行しなくても正常に動作はしますが、読み込み直後に呼んでおくことで他の処理の高速化が期待できます。 */
  public preprocess(): void {
    for (const word of this.words) {
      word.getAllPossibleInflectedFormSpecs();
    }
  }

  public searchWords(parameter: WordParameter): Array<SearchResult<Word, WordMatch>> {
    const results = [] as Array<SearchResult<Word, WordMatch>>;
    for (const word of this.words) {
      const matches = parameter.match(word);
      if (matches.length > 0) {
        results.push([word, matches]);
      }
    }
    results.sort((first, second) => calcWordMatchPriority(first[1]) - calcWordMatchPriority(second[1]) || compareCollationKey(first[0].spellingCollationKey, second[0].spellingCollationKey) || first[0].number - second[0].number);
    return results;
  }

  public searchRoots(parameter: RootParameter): Array<SearchResult<RootEntry, RootMatch>> {
    const results = [] as Array<SearchResult<RootEntry, RootMatch>>;
    for (const root of this.roots) {
      const matches = parameter.match(root);
      if (matches.length > 0) {
        results.push([root, matches]);
      }
    }
    results.sort((first, second) => compareCollationKey(first[0].rootCollationKey, second[0].rootCollationKey) || first[0].number - second[0].number);
    return results;
  }

}


export type SearchResult<E, M> = [E, Array<M>];