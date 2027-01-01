//

import {Inflection, getAllPossibleInflections, getForm} from "../../function";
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
  #inflectedFormSpecs: ReadonlyArray<InflectedFormSpec> | null;

  public constructor(initializer: Pick<Word, "number" | "spelling" | "sections" | "anatomy" | "origin" | "oldSpellings" | "alternativeSpellings">) {
    super(initializer);
    this.sections = initializer.sections;
    this.anatomy = initializer.anatomy;
    this.origin = initializer.origin;
    this.oldSpellings = initializer.oldSpellings;
    this.alternativeSpellings = initializer.alternativeSpellings;
    this.#inflectedFormSpecs = null;
  }

  public getAllPossibleInflectedFormSpecs(): ReadonlyArray<InflectedFormSpec> {
    if (this.#inflectedFormSpecs === null) {
      this.#inflectedFormSpecs = this.calcAllPossibleInflectedFormSpecs();
    }
    return this.#inflectedFormSpecs;
  }

  private calcAllPossibleInflectedFormSpecs(): ReadonlyArray<InflectedFormSpec> {
    const anatomy = this.anatomy?.toPlain() ?? null;
    if (anatomy !== null) {
      const inflections = getAllPossibleInflections(anatomy);
      return inflections.flatMap((inflection) => {
        const form = getForm(anatomy, inflection);
        return (form !== undefined) ? [{inflection, form}] : [];
      });
    } else {
      return [];
    }
  }

  public getForm(inflection: Inflection): string | undefined {
    const anatomy = this.anatomy?.toPlain() ?? null;
    if (anatomy !== null) {
      return getForm(anatomy, inflection);
    } else {
      return undefined;
    }
  }

}


export type Origin = "proper" | "loan" | "foreign";
export type InflectedFormSpec = {inflection: Inflection, form: string};