//

import {Word} from "../entry";
import {WordIgnoreOptions, WordMode, WordParameter, WordType, createCandidates, createMatcher, normalizeString} from "./common";


export class NormalWordParameter extends WordParameter {

  public readonly text: string;
  public readonly mode: WordMode;
  public readonly type: WordType;
  public readonly ignoreOptions: WordIgnoreOptions;

  public constructor(text: string, mode: WordMode, type: WordType, ignoreOptions: WordIgnoreOptions) {
    super();
    this.text = text;
    this.mode = mode;
    this.type = type;
    this.ignoreOptions = ignoreOptions;
  }

  public match(word: Word): boolean {
    const candidates = createCandidates(word, this.mode);
    const matcher = createMatcher(this.type, this.ignoreOptions);
    const normalizedText = normalizeString(this.text, (this.type === "regular") ? {...this.ignoreOptions, case: false} : this.ignoreOptions);
    const predicate = candidates.some((candidate) => {
      const normalizedCandidate = normalizeString(candidate, this.ignoreOptions);
      return matcher(normalizedText, normalizedCandidate);
    });
    return predicate;
  }

}