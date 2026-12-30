//

import {Kind} from "../../util/misc";
import {Word} from "../entry";
import {WordIgnoreOptions, WordMatch, WordMode, WordType} from "./type";
import {Matcher, createCandidates, createMatcher} from "./util";


export class NormalWordParameter implements Kind<"normal"> {

  public readonly kind: "normal";
  public readonly text: string;
  public readonly mode: WordMode;
  public readonly type: WordType;
  public readonly ignoreOptions: WordIgnoreOptions;
  private readonly matchers: {direct: Matcher, inflection: Matcher | null};

  public constructor(text: string, mode: WordMode, type: WordType, ignoreOptions: WordIgnoreOptions) {
    this.kind = "normal";
    this.text = text;
    this.mode = mode;
    this.type = type;
    this.ignoreOptions = ignoreOptions;
    this.matchers = {
      direct: createMatcher(text, type, ignoreOptions),
      inflection: (this.mode === "spelling" || this.mode === "both") ? createMatcher(text, type, {...ignoreOptions, space: false, wave: false}) : null
    };
  }

  public match(word: Word): Array<WordMatch> {
    const matches = [] as Array<WordMatch>;
    const candidates = createCandidates(word, this.mode);
    if (candidates.some(this.matchers.direct)) {
      matches.push({kind: "direct"});
    }
    if (this.matchers.inflection !== null) {
      for (const {inflection, form} of word.getAllPossibleInflectedFormSpecs()) {
        if (this.matchers.inflection(form)) {
          matches.push({kind: "inflection", inflection});
        }
        if (form.startsWith("а") && this.matchers.inflection("’" + form.slice(1))) {
          matches.push({kind: "inflection", inflection});
        }
        if ((form.endsWith("а") || form.endsWith("е")) && this.matchers.inflection(form.slice(0, -1) + "’")) {
          matches.push({kind: "inflection", inflection});
        }
      }
    }
    return matches;
  }

}