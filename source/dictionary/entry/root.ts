//

import type {Root} from "../../function/anatomy/type";
import {calcSpellingCollationKey} from "../../function/collation/collation";
import type {SpellingCollationKey} from "../../function/collation/collation";
import type {Section} from "./section";
import type {Origin, SimpleWord} from "./word";


export class SimpleRootEntry {

  public readonly kind: "root";
  public readonly number: number;
  public readonly root: Root;
  public readonly rootCollationKey: SpellingCollationKey;

  public constructor(initializer: Pick<SimpleRootEntry, "number" | "root">) {
    this.kind = "root";
    this.number = initializer.number;
    this.root = initializer.root;
    this.rootCollationKey = calcSpellingCollationKey(initializer.root.join(""));
  }

}


export class RootEntry extends SimpleRootEntry {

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
