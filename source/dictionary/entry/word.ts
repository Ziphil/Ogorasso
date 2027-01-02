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
  #inflectedFormSpecCache: ReadonlyMap<InflectionDescriptor, InflectedFormSpec> | null;

  public constructor(initializer: Pick<Word, "number" | "spelling" | "sections" | "anatomy" | "origin" | "oldSpellings" | "alternativeSpellings">) {
    super(initializer);
    this.sections = initializer.sections;
    this.anatomy = initializer.anatomy;
    this.origin = initializer.origin;
    this.oldSpellings = initializer.oldSpellings;
    this.alternativeSpellings = initializer.alternativeSpellings;
    this.#inflectedFormSpecCache = null;
  }

  public preprocess(): void {
    this.getInflectedFormCache();
  }

  public getAllPossibleInflectedFormSpecs(): ReadonlyArray<InflectedFormSpec> {
    return Array.from(this.getInflectedFormCache().values());
  }

  public getForm(inflection: Inflection): string | undefined {
    const spec = this.#inflectedFormSpecCache?.get(toInflectionDescriptor(inflection));
    if (spec !== undefined) {
      return spec.form;
    } else {
      const anatomy = this.anatomy?.toPlain() ?? null;
      if (anatomy !== null) {
        return getForm(anatomy, inflection);
      } else {
        return undefined;
      }
    }
  }

  private getInflectedFormCache(): ReadonlyMap<InflectionDescriptor, InflectedFormSpec> {
    if (this.#inflectedFormSpecCache === null) {
      const anatomy = this.anatomy?.toPlain() ?? null;
      const specs = new Map<InflectionDescriptor, InflectedFormSpec>();
      if (anatomy !== null) {
        const inflections = getAllPossibleInflections(anatomy);
        for (const inflection of inflections) {
          const form = getForm(anatomy, inflection);
          if (form !== undefined) {
            specs.set(toInflectionDescriptor(inflection), {inflection, form});
          }
        }
      }
      this.#inflectedFormSpecCache = specs;
    }
    return this.#inflectedFormSpecCache;
  }

}


export type Origin = "proper" | "loan" | "foreign";
export type InflectedFormSpec = {inflection: Inflection, form: string};