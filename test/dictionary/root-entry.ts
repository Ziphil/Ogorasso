//

import {describe, expect, test} from "vitest";
import {RootEntry, deserializeEntry} from "../../source";


function createRawSection(titles: Array<string>, relations: Array<{titles: Array<string>, number: number, spelling: string}>): unknown {
  const equivalents = titles.map((title) => ({titles: [title], terms: ["獲得する"], termString: "獲得する", hidden: false}));
  return {equivalents, informations: [], phrases: [], variations: [], relations};
}

describe("root words", () => {
  test("without anatomy section", () => {
    const rawEntry = {
      number: 94,
      spelling: "√ч‧л‧в",
      tags: ["語根"],
      sections: [
        createRawSection(["語根"], [
          {titles: ["語根"], number: 96, spelling: "чалу̂в"},
          {titles: ["語根"], number: 95, spelling: "чу̂лав"}
        ])
      ]
    };
    const entry = deserializeEntry(rawEntry, () => null) as RootEntry;
    expect(entry.words.map((word) => word.number)).toEqual([96, 95]);
  });
  test("with anatomy section", () => {
    const rawEntry = {
      number: 2796,
      spelling: "√ц‧ў‧ҕ‧ф",
      tags: ["語根"],
      sections: [
        createRawSection(["語根"], [
          {titles: ["語根"], number: 2797, spelling: "цоҕи̂ф"},
          {titles: ["語根"], number: 2798, spelling: "цоҕи̂фак"}
        ]),
        createRawSection([], [
          {titles: ["複合要素"], number: 11, spelling: "√ц‧ў‧т"},
          {titles: ["複合要素"], number: 484, spelling: "√ҕ‧ф‧й"}
        ])
      ]
    };
    const entry = deserializeEntry(rawEntry, () => null) as RootEntry;
    expect(entry.words.map((word) => word.number)).toEqual([2797, 2798]);
  });
});
