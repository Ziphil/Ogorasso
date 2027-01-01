//

import type {ThemeSpelling} from "../../function/anatomy/type";


export class SimpleThemeEntry {

  public readonly kind: "theme";
  public readonly number: number;
  public readonly spelling: ThemeSpelling;

  public constructor(initializer: Pick<SimpleThemeEntry, "number" | "spelling">) {
    this.kind = "theme";
    this.number = initializer.number;
    this.spelling = initializer.spelling;
  }

}


export class ThemeEntry extends SimpleThemeEntry {

  public constructor(initializer: Pick<ThemeEntry, "number" | "spelling">) {
    super(initializer);
  }

}