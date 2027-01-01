//

import type {Root} from "../../function/anatomy/type";
import {calcSpellingSortWeight, convertSortWeightToSortKey} from "../../function/collation/sort";
import type {SpellingSortKey} from "../../function/collation/sort";
import type {Kind} from "../../util/misc";
import type {Section} from "./section";
import type {Origin, SimpleWord} from "./word";


export class SimpleRootEntry implements Kind<"root"> {

  public readonly kind: "root";
  public readonly number: number;
  public readonly root: Root;
  public readonly rootSortKey: SpellingSortKey;

  public constructor(initializer: Pick<SimpleRootEntry, "number" | "root">) {
    this.kind = "root";
    this.number = initializer.number;
    this.root = initializer.root;
    this.rootSortKey = convertSortWeightToSortKey(calcSpellingSortWeight(initializer.root.join("")));
  }

}


export class RootEntry extends SimpleRootEntry implements Kind<"root"> {

  public readonly sections: ReadonlyArray<Section<"root">>;
  public readonly origin: Origin;
  public readonly words: ReadonlyArray<SimpleWord>;

  public constructor(initializer: Pick<RootEntry, "number" | "root" | "words" | "sections" | "origin">) {
    super(initializer);
    this.sections = initializer.sections;
    this.origin = initializer.origin;
    this.words = initializer.words;
  }

}
