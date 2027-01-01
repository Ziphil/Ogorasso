//

import {Inflection, getAllPossibleInflections, getForm} from "../../function";
import {calcSpellingSortWeight, convertSortWeightToSortKey} from "../../function/collation/sort";
import type {SpellingSortKey} from "../../function/collation/sort";
import type {Kind} from "../../util/misc";
import type {AnatomyRelation} from "../anatomy";
import type {Section} from "./section";


export class SimpleWord implements Kind<"word"> {

  public readonly kind: "word";
  public readonly number: number;
  public readonly spelling: string;
  public readonly spellingSortKey: SpellingSortKey;

  public constructor(initializer: Pick<SimpleWord, "number" | "spelling">) {
    this.kind = "word";
    this.number = initializer.number;
    this.spelling = initializer.spelling;
    this.spellingSortKey = convertSortWeightToSortKey(calcSpellingSortWeight(initializer.spelling));
  }

}


export class Word extends SimpleWord implements Kind<"word"> {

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
    const anatomy = this.anatomy?.toPlain();
    if (anatomy !== undefined && anatomy !== null) {
      return getAllPossibleInflections(anatomy).map((inflection) => ({inflection, form: getForm(anatomy, inflection)}));
    } else {
      return [];
    }
  }

  public getForm(inflection: Inflection): string | undefined {
    const anatomy = this.anatomy?.toPlain();
    if (anatomy !== undefined && anatomy !== null) {
      return getForm(anatomy, inflection);
    } else {
      return undefined;
    }
  }

}


export type Origin = "proper" | "loan" | "foreign";
export type InflectedFormSpec = {inflection: Inflection, form: string};