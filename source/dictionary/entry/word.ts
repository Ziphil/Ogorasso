//

import {Inflection, InflectionDescriptor, getAllPossibleInflections, getForm, toInflectionDescriptor} from "../../function";
import {calcSpellingCollationKey} from "../../function/collation/collation";
import type {SpellingCollationKey} from "../../function/collation/collation";
import type {AnatomyRelation} from "../anatomy";
import type {Section} from "./section";


export class SimpleWord {

  public readonly kind: "word";
  public readonly number: number;
  public readonly spelling: string;
  public readonly spellingCollationKey: SpellingCollationKey;

  public constructor(initializer: Pick<SimpleWord, "number" | "spelling">) {
    this.kind = "word";
    this.number = initializer.number;
    this.spelling = initializer.spelling;
    this.spellingCollationKey = calcSpellingCollationKey(initializer.spelling);
  }

}


export class Word extends SimpleWord {

  public readonly sections: ReadonlyArray<Section<"word">>;
  public readonly anatomy: AnatomyRelation | null;
  public readonly origin: Origin;
  public readonly oldSpellings: ReadonlyArray<string>;
  public readonly alternativeSpellings: ReadonlyArray<string>;

  #cachedAllPossibleFormSpecs: ReadonlyArray<FormSpec> | null;
  #cachedAllPossibleFormSpecMap: ReadonlyMap<InflectionDescriptor, FormSpec> | null;

  public constructor(initializer: Pick<Word, "number" | "spelling" | "sections" | "anatomy" | "origin" | "oldSpellings" | "alternativeSpellings">) {
    super(initializer);
    this.sections = initializer.sections;
    this.anatomy = initializer.anatomy;
    this.origin = initializer.origin;
    this.oldSpellings = initializer.oldSpellings;
    this.alternativeSpellings = initializer.alternativeSpellings;
    this.#cachedAllPossibleFormSpecs = null;
    this.#cachedAllPossibleFormSpecMap = null;
  }

  public preprocess(): void {
    this.getCachedAllPossibleFormSpecs();
  }

  public getAllPossibleFormSpecs(): ReadonlyArray<FormSpec> {
    return this.getCachedAllPossibleFormSpecs();
  }

  public getForm(inflection: Inflection): string | undefined {
    const spec = this.#cachedAllPossibleFormSpecMap?.get(toInflectionDescriptor(inflection));
    if (spec !== undefined) {
      return spec.form;
    } else {
      const anatomy = this.anatomy?.toPlain() ?? null;
      return (anatomy !== null) ? getForm(anatomy, inflection) : undefined;
    }
  }

  private getCachedAllPossibleFormSpecs(): ReadonlyArray<FormSpec> {
    if (this.#cachedAllPossibleFormSpecs === null) {
      this.#cachedAllPossibleFormSpecs = Array.from(this.getCachedAllPossibleFormSpecMap().values());
    }
    return this.#cachedAllPossibleFormSpecs;
  }

  private getCachedAllPossibleFormSpecMap(): ReadonlyMap<InflectionDescriptor, FormSpec> {
    if (this.#cachedAllPossibleFormSpecMap === null) {
      const anatomy = this.anatomy?.toPlain() ?? null;
      const map = new Map<InflectionDescriptor, FormSpec>();
      if (anatomy !== null) {
        const inflections = getAllPossibleInflections(anatomy);
        for (const inflection of inflections) {
          const form = getForm(anatomy, inflection);
          if (form !== undefined) {
            map.set(toInflectionDescriptor(inflection), {inflection, form});
          }
        }
      }
      this.#cachedAllPossibleFormSpecMap = map;
    }
    return this.#cachedAllPossibleFormSpecMap;
  }

}


export type Origin = "proper" | "loan" | "foreign";
export type FormSpec = {inflection: Inflection, form: string};