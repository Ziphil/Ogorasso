//

import {describe, expect, test} from "vitest";
import {Anatomy, getForm} from "../../source";


describe("inflections", () => {
  test("G-substant, base forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ц", "н", "т"],
      pattern: {sort: "substant", type: "ground"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("ци̂нат");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("ци̂нта");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite", short: false})).toBe("ци̂нтос");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "ablative", definiteness: "indefinite", short: false})).toBe("ци̂нтезам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: false})).toBe("ци̂нтут");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "locative", definiteness: "indefinite", short: false})).toBe("ци̂нти");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("ци̂нтев");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false})).toBe("ци̂нтовах");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("ци̂нтовзам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "instrumental", definiteness: "indefinite", short: false})).toBe("ци̂нтевот");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe("леци̂нат");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "definite", short: false})).toBe("лоци̂нтовот");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe("ци̂нтар");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "indefinite"})).toBe("ци̂нтарозам");
  });
  test("G-substant, miscellaneous forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ц", "н", "т"],
      pattern: {sort: "substant", type: "ground"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe("ци̂нто̀ӈ");
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "k"})).toBe("ци̂нту̀к");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe("ци̂нтѐ");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "fire"})).toBe("ци̂нто̀");
  });
  test("Dm-substant, base forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["г", "б", "ш"],
      pattern: {sort: "substant", type: "doubleMedial"},
      theme: "у",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("гу̂ббаш");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("гу̂ббаша");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite", short: false})).toBe("гу̂ббашос");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "ablative", definiteness: "indefinite", short: false})).toBe("гу̂ббашезам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: false})).toBe("гу̂ббашут");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "locative", definiteness: "indefinite", short: false})).toBe("гу̂ббаши");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("гу̂ббашев");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false})).toBe("гу̂ббашовах");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("гу̂ббашовзам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "instrumental", definiteness: "indefinite", short: false})).toBe("гу̂ббашевот");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe("легу̂ббаш");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "definite", short: false})).toBe("логу̂ббашовот");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe("гу̂ббашар");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "indefinite"})).toBe("гу̂ббашрозам");
  });
  test("Dm-substant, miscellaneous forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["г", "б", "ш"],
      pattern: {sort: "substant", type: "doubleMedial"},
      theme: "у",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe("гу̂ббашо̀ӈ");
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "k"})).toBe("гу̂ббашу̀к");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe("гу̂ббашѐ");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "fire"})).toBe("гу̂ббашо̀");
  });
  test("Df-substant, base forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["х", "л", "ф"],
      pattern: {sort: "substant", type: "doubleFinal"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("хи̂лаффе");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("хи̂лаффа");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite", short: false})).toBe("хи̂лаффос");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "ablative", definiteness: "indefinite", short: false})).toBe("хи̂лаффезам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: false})).toBe("хи̂лаффут");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "locative", definiteness: "indefinite", short: false})).toBe("хи̂лаффи");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("хи̂лаффев");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false})).toBe("хи̂лаффовах");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("хи̂лаффовзам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "instrumental", definiteness: "indefinite", short: false})).toBe("хи̂лаффевот");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe("лехи̂лаффе");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "definite", short: false})).toBe("лохи̂лаффовот");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe("хи̂лаффар");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "indefinite"})).toBe("хи̂лаффарозам");
  });
  test("Df-substant, miscellaneous forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["х", "л", "ф"],
      pattern: {sort: "substant", type: "doubleFinal"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe("хи̂лаффо̀ӈ");
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "k"})).toBe("хи̂лаффу̀к");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe("хи̂лаффѐ");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "fire"})).toBe("хи̂лаффо̀");
  });
  test("Di-substant, base forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ӝ", "б", "ӈ"],
      pattern: {sort: "substant", type: "doubleInitial"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("ажжи̂баӈ");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈа");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈос");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "ablative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈезам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈут");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "locative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈи");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈев");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈовах");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈовзам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "instrumental", definiteness: "indefinite", short: false})).toBe("ажжи̂бӈевот");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe("лежжи̂баӈ");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "definite", short: false})).toBe("ложжи̂бӈовот");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe("ажжи̂бӈар");
    expect(getForm(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "indefinite"})).toBe("ажжи̂бӈарозам");
  });
  test("Di-substant, miscellaneous forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ӝ", "б", "ӈ"],
      pattern: {sort: "substant", type: "doubleInitial"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe("ажжи̂бӈо̀ӈ");
    expect(getForm(anatomy, {sort: "substant", category: "adverb", type: "k"})).toBe("ажжи̂бӈу̀к");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe("ажжи̂бӈѐ");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "fire"})).toBe("ажжи̂бӈо̀");
  });
  test("G-verbant, finite forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ҙ", "м", "к"],
      pattern: {sort: "verbant", type: "ground"},
      theme: "у",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("заму̂к");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"})).toBe("азму̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "fire"})).toBe("тозму̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstPlural", gender: "water"})).toBe("бамезму̂к");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstSingular", gender: "fire"})).toBe("езму̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdDefinite", gender: "fire"})).toBe("заму̂кно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdIndefinite", gender: "water"})).toBe("азму̂кан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "second", gender: "water"})).toBe("тезму̂кан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstPlural", gender: "fire"})).toBe("бамозму̂кно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstSingular", gender: "water"})).toBe("изму̂кан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("до̀зму̂к");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "thirdIndefinite", gender: "fire"})).toBe("адо̀зму̂кно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "second", gender: "fire"})).toBe("тодо̀зму̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstPlural", gender: "water"})).toBe("бамедо̀зму̂кан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstSingular", gender: "fire"})).toBe("едо̀зму̂кно");
  });
  test("G-verbant, nonfinite forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ҙ", "м", "к"],
      pattern: {sort: "verbant", type: "ground"},
      theme: "у",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe("заму̂кар");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite"})).toBe("заму̂кра");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "definite"})).toBe("лозму̂крозам");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "substophoric", gender: "fire", case: "dative", definiteness: "indefinite"})).toBe("заму̂кровас");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "indefinite"})).toBe("заму̂кровот");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "substophoric", gender: "water", case: "locative", definiteness: "definite"})).toBe("лезму̂креве");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "passive", phoricity: "verbophoric", gender: "water", case: "instrumental", definiteness: "indefinite"})).toBe("до̀зму̂крот");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "passive", phoricity: "verbophoric", gender: "fire", case: "locative", definiteness: "indefinite"})).toBe("до̀зму̂кре");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "passive", phoricity: "verbophoric", gender: "water", case: "dative", definiteness: "definite"})).toBe("ледо̀зму̂крес");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "passive", phoricity: "substophoric", gender: "fire", case: "accusative", definiteness: "indefinite"})).toBe("до̀зму̂кровах");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "passive", phoricity: "substophoric", gender: "water", case: "ablative", definiteness: "indefinite"})).toBe("до̀зму̂кревзам");
    expect(getForm(anatomy, {sort: "verbant", category: "adjective", voice: "passive", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe("лодо̀зму̂кров");
  });
  test("G-verbant reflexive, finite forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["в", "л", "к"],
      pattern: {sort: "verbant", type: "ground"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: ["‧ҙ"]}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("вали̂кез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"})).toBe("авли̂коз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "fire"})).toBe("товли̂коз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstPlural", gender: "water"})).toBe("бамевли̂кез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstSingular", gender: "fire"})).toBe("евли̂коз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdDefinite", gender: "fire"})).toBe("вали̂кноз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdIndefinite", gender: "water"})).toBe("авли̂кнез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "second", gender: "water"})).toBe("тевли̂кнез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstPlural", gender: "fire"})).toBe("бамовли̂кноз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstSingular", gender: "water"})).toBe("ивли̂кнез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("до̀вли̂кез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "thirdIndefinite", gender: "fire"})).toBe("адо̀вли̂кноз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "second", gender: "fire"})).toBe("тодо̀вли̂коз");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstPlural", gender: "water"})).toBe("бамедо̀вли̂кнез");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstSingular", gender: "fire"})).toBe("едо̀вли̂кноз");
  });
  test("Dm-verbant, finite forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["т", "л", "г"],
      pattern: {sort: "verbant", type: "doubleMedial"},
      theme: "у",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("таллу̂г");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"})).toBe("аталлу̂го");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "fire"})).toBe("тоталлу̂го");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstPlural", gender: "water"})).toBe("баметаллу̂г");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstSingular", gender: "fire"})).toBe("еталлу̂го");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdDefinite", gender: "fire"})).toBe("таллу̂гно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdIndefinite", gender: "water"})).toBe("аталлу̂ган");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "second", gender: "water"})).toBe("теталлу̂ган");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstPlural", gender: "fire"})).toBe("бамоталлу̂гно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstSingular", gender: "water"})).toBe("италлу̂ган");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("до̀таллу̂г");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "thirdIndefinite", gender: "fire"})).toBe("адо̀таллу̂гно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "second", gender: "fire"})).toBe("тодо̀таллу̂го");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstPlural", gender: "water"})).toBe("бамедо̀таллу̂ган");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstSingular", gender: "fire"})).toBe("едо̀таллу̂гно");
  });
  test("Df-verbant, finite forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["з", "м", "ц"],
      pattern: {sort: "verbant", type: "doubleFinal"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("зами̂цце");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"})).toBe("азми̂ццо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "fire"})).toBe("тозми̂ццо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstPlural", gender: "water"})).toBe("бамезми̂цце");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstSingular", gender: "fire"})).toBe("езми̂ццо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdDefinite", gender: "fire"})).toBe("зами̂ццано");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdIndefinite", gender: "water"})).toBe("азми̂ццан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "second", gender: "water"})).toBe("тезми̂ццан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstPlural", gender: "fire"})).toBe("бамозми̂ццано");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstSingular", gender: "water"})).toBe("изми̂ццан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("до̀зми̂цце");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "thirdIndefinite", gender: "fire"})).toBe("адо̀зми̂ццано");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "second", gender: "fire"})).toBe("тодо̀зми̂ццо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstPlural", gender: "water"})).toBe("бамедо̀зми̂ццан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstSingular", gender: "fire"})).toBe("едо̀зми̂ццано");
  });
  test("Di-verbant, finite forms", () => {
    const anatomy = {
      kind: "simplex",
      root: ["ҕ", "в", "ц"],
      pattern: {sort: "verbant", type: "doubleInitial"},
      theme: "у",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("аҕҕаву̂ц");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"})).toBe("аҕҕаву̂цо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "fire"})).toBe("тоҕҕаву̂цо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstPlural", gender: "water"})).toBe("бамеҕҕаву̂ц");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstSingular", gender: "fire"})).toBe("еҕҕаву̂цо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdDefinite", gender: "fire"})).toBe("аҕҕаву̂цно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdIndefinite", gender: "water"})).toBe("аҕҕаву̂цан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "second", gender: "water"})).toBe("теҕҕаву̂цан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstPlural", gender: "fire"})).toBe("бамоҕҕаву̂цно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstSingular", gender: "water"})).toBe("иҕҕаву̂цан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("до̀ҕҕаву̂ц");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "thirdIndefinite", gender: "fire"})).toBe("адо̀ҕҕаву̂цно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "second", gender: "fire"})).toBe("тодо̀ҕҕаву̂цо");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstPlural", gender: "water"})).toBe("бамедо̀ҕҕаву̂цан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "passive", tense: "past", person: "firstSingular", gender: "fire"})).toBe("едо̀ҕҕаву̂цно");
  });
  test("preposition, uniliteral", () => {
    const anatomy = {
      kind: "preposition",
      spelling: "це"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "preposition", type: "single"})).toBe("це");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "nominative"})).toBe("цеко̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "accusative"})).toBe("цеко̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "ablative"})).toBe("цеко̂замвук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "locative"})).toBe("цеке̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "substophoric", case: "dative"})).toBe("цеко̂васвук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "substophoric", case: "instrumental"})).toBe("цеко̂вотвук");
  });
  test("preposition, biliteral", () => {
    const anatomy = {
      kind: "preposition",
      spelling: "сом"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "preposition", type: "single"})).toBe("сом");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "nominative"})).toBe("сомо̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "accusative"})).toBe("сомо̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "ablative"})).toBe("сомо̂замвук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "locative"})).toBe("соме̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "substophoric", case: "dative"})).toBe("сомо̂васвук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "substophoric", case: "instrumental"})).toBe("сомо̂вотвук");
  });
  test("preposition, triliteral", () => {
    const anatomy = {
      kind: "preposition",
      spelling: "лозза"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "preposition", type: "single"})).toBe("лозза");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "nominative"})).toBe("лоззо̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "accusative"})).toBe("лоззо̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "ablative"})).toBe("лоззо̂замвук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "verbophoric", case: "locative"})).toBe("лоззе̂вук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "substophoric", case: "dative"})).toBe("лоззо̂васвук");
    expect(getForm(anatomy, {sort: "preposition", type: "attached", phoricity: "substophoric", case: "instrumental"})).toBe("лоззо̂вотвук");
  });
  test("particle", () => {
    const anatomy = {
      kind: "particle",
      spelling: "та"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "particle", type: "single"})).toBe("та");
    expect(getForm(anatomy, {sort: "particle", type: "attached"})).toBe("и́та");
  });
  test("exceptional: хе̂е", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "хе̂е"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("хе̂е");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("хе̂а");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("хе̂овзам");
  });
  test("exceptional: и̂цце", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "и̂цце"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("и̂цце");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("и̂цца");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("и̂ццовзам");
  });
  test("exceptional: ѐ", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "ѐ"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe("ѐ");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "fire"})).toBe("о̀");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: true})).toBe("ех");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "instrumental", definiteness: "indefinite", short: true})).toBe("ет");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "locative", definiteness: "indefinite", short: true})).toBe("е");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "dative", definiteness: "indefinite", short: true})).toBe("евас");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: true})).toBe("овам");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: true})).toBe("оват");
  });
  test("exceptional: анне̂с", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "анне̂с"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("анне̂с");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("анне̂са");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("анне̂совзам");
  });
  test("exceptional: е̂ддо", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "е̂ддо"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe("е̂дде");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false})).toBe("е̂дда");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("е̂ддовзам");
  });
  test("exceptional: ѝ", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "ѝ"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe("ѝ");
    expect(getForm(anatomy, {sort: "substant", category: "prepositional", gender: "fire"})).toBe("ѐ");
  });
  test("exceptional: у", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "у"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe("у");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: true})).toBe("ух");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "locative", definiteness: "indefinite", short: true})).toBe("у");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: true})).toBe("уват");
  });
  test("exceptional: ко̂вук", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "ко̂вук"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe("ко̂вук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false})).toBe("ко̂вук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("ко̂замвук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: false})).toBe("ку̂твук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "locative", definiteness: "indefinite", short: false})).toBe("ке̂вук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe("ко̂ввук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "accusative", definiteness: "indefinite", short: false})).toBe("ко̂вахвук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("ко̂взамвук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "instrumental", definiteness: "indefinite", short: false})).toBe("ко̂вотвук");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "locative", definiteness: "indefinite", short: false})).toBe("ко̂вевук");
  });
  test("exceptional: ко̂ддеву", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "ко̂ддеву"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "dative", definiteness: "indefinite", short: false})).toBe("ко̂ддосву");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "indefinite", short: false})).toBe("ко̂ддозамву");
    expect(getForm(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "locative", definiteness: "indefinite", short: false})).toBe("ко̂ддеву");
  });
  test("exceptional: е̂к", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "е̂к"
    } as Anatomy;
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe("е̂к");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdIndefinite", gender: "fire"})).toBe("е̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "second", gender: "fire"})).toBe("те̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstPlural", gender: "water"})).toBe("бами̂к");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "firstSingular", gender: "fire"})).toBe("и̂ко");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdDefinite", gender: "fire"})).toBe("е̂кно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "thirdIndefinite", gender: "water"})).toBe("е̂кан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "second", gender: "water"})).toBe("ти̂кан");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstPlural", gender: "fire"})).toBe("баме̂кно");
    expect(getForm(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "past", person: "firstSingular", gender: "water"})).toBe("и̂кан");
  });
  test("random 1", () => {
    expect(getForm(
      {kind: "simplex", root: ["ў", "з", "ц"], pattern: {sort: "substant", type: "ground"}, theme: "у", affixes: {prefixal: [], infixal: ["‧ед‧"], suffixal: [], terminal: []}},
      {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false}
    )).toBe("оду̂цца");
    expect(getForm(
      {kind: "simplex", root: ["ў", "з", "ц"], pattern: {sort: "substant", type: "ground"}, theme: "у", affixes: {prefixal: [], infixal: ["‧ед‧"], suffixal: [], terminal: []}},
      {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "dative", definiteness: "definite", short: false}
    )).toBe("лоду̂ццевас");
  });
  test("random 2", () => {
    expect(getForm(
      {kind: "simplex", root: ["т", "б", "ҙ"], pattern: {sort: "verbant", type: "doubleFinal"}, theme: "у", affixes: {prefixal: [], infixal: [], suffixal: ["‧ал‧"], terminal: ["‧ҙ"]}},
      {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "ablative", definiteness: "definite", short: false}
    )).toBe("лотбу̂ззалозмаз");
  });
  test("random 3", () => {
    expect(getForm(
      {kind: "simplex", root: ["ч", "к", "ў"], pattern: {sort: "substant", type: "ground"}, theme: "у", affixes: {prefixal: ["ҫе‧"], infixal: [], suffixal: [], terminal: []}},
      {sort: "substant", category: "prepositional", gender: "water"}
    )).toBe("сечу̂ко̀");
    expect(getForm(
      {kind: "simplex", root: ["ч", "к", "ў"], pattern: {sort: "substant", type: "ground"}, theme: "у", affixes: {prefixal: ["ҫе‧"], infixal: [], suffixal: [], terminal: []}},
      {sort: "substant", category: "prepositional", gender: "fire"}
    )).toBe("сечу̂ку̀");
  });
  test("random 4", () => {
    expect(getForm(
      {kind: "simplex", root: ["ҙ", "р", "с"], pattern: {sort: "substant", type: "doubleFinal"}, theme: "и", affixes: {prefixal: [], infixal: ["‧еб‧"], suffixal: [], terminal: []}},
      {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false}
    )).toBe("лезби̂рассе");
  });
  test("random 5", () => {
    expect(getForm(
      {kind: "simplex", root: ["г", "т", "к"], pattern: {sort: "substant", type: "doubleInitial"}, theme: "и", affixes: {prefixal: ["бо‧"], infixal: [], suffixal: [], terminal: []}},
      {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false}
    )).toBe("лебогги̂так");
  });
  test("random 6", () => {
    expect(getForm(
      {kind: "simplex", root: ["в", "й", "д"], pattern: {sort: "verbant", type: "ground"}, theme: "у", affixes: {prefixal: ["бо‧"], infixal: [], suffixal: [], terminal: []}},
      {sort: "verbant", category: "noun", voice: "active", phoricity: "verbophoric", gender: "fire", case: "accusative", definiteness: "definite"}
    )).toBe("лобово̂лла");
  });
  test("random 7", () => {
    expect(getForm(
      {kind: "simplex", root: ["ӈ", "ч", "ў"], pattern: {sort: "substant", type: "doubleFinal"}, theme: "и", affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}},
      {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false}
    )).toBe("ӈи̂чое");
    expect(getForm(
      {kind: "simplex", root: ["ӈ", "ч", "ў"], pattern: {sort: "substant", type: "doubleFinal"}, theme: "и", affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}},
      {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "accusative", definiteness: "indefinite", short: false}
    )).toBe("ӈи̂чоа");
  });
  test("random 7", () => {
    expect(getForm(
      {kind: "simplex", root: ["м", "ў", "ӟ"], pattern: {sort: "verbant", type: "doubleMedial"}, theme: "и", affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}},
      {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"}
    )).toBe("мае̂з");
    expect(getForm(
      {kind: "simplex", root: ["м", "ў", "ӟ"], pattern: {sort: "verbant", type: "doubleMedial"}, theme: "и", affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}},
      {sort: "verbant", category: "base", voice: "passive", tense: "present", person: "thirdDefinite", gender: "water"}
    )).toBe("до̀мае̂з");
  });
});