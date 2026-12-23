//

import {Inflection, getAllPossibleInflections, getForm} from "../../function";
import {calcSpellingSortWeight, convertSortWeightToSortKey} from "../../function/collation/sort";
import type {SpellingSortKey} from "../../function/collation/sort";
import type {Kind} from "../../util/misc";
import type {AnatomyRelation} from "../anatomy";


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

  public readonly sections: ReadonlyArray<Section>;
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


export interface Section {

  readonly equivalents: ReadonlyArray<Equivalent>;
  readonly informations: ReadonlyArray<Information>;
  readonly phrases: ReadonlyArray<Phrase>;
  readonly relations: ReadonlyArray<Relation>;

}


export interface Equivalent {

  readonly titles: ReadonlyArray<string>;
  readonly terms: ReadonlyArray<string>;
  readonly termString: string;
  readonly fozinic: boolean;
  readonly hidden: boolean;

}


export interface Information {

  readonly title: string;
  readonly text: string;
  readonly hidden: boolean;

}


export interface Phrase {

  readonly spelling: string;
  readonly terms: ReadonlyArray<string>;
  readonly termString: string;

}


export interface Relation {

  readonly title: string;
  readonly word: SimpleWord;

}


export type Origin = "proper" | "loan" | "foreign";
export type InflectedFormSpec = {inflection: Inflection, form: string};