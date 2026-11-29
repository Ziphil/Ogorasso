//

import {Word} from "../entry";
import {Matcher, WordIgnoreOptions, WordMode, WordParameter, WordType, createCandidates, createMatcher} from "./common";


export class NormalWordParameter extends WordParameter {

  public readonly text: string;
  public readonly mode: WordMode;
  public readonly type: WordType;
  public readonly ignoreOptions: WordIgnoreOptions;
  private readonly matcher: Matcher;

  public constructor(text: string, mode: WordMode, type: WordType, ignoreOptions: WordIgnoreOptions) {
    super();
    this.text = text;
    this.mode = mode;
    this.type = type;
    this.ignoreOptions = ignoreOptions;
    this.matcher = createMatcher(text, type, ignoreOptions);
  }

  public match(word: Word): boolean {
    const candidates = createCandidates(word, this.mode);
    return candidates.some(this.matcher);
  }

}