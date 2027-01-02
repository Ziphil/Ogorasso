//

import {describe, expect, test} from "vitest";
import {Anatomy, isInflectionPossible} from "../../source";


describe("possibility of inflections", () => {
  test("simplex substant", () => {
    const anatomy = {
      kind: "simplex",
      root: ["к", "т", "п"],
      pattern: {sort: "substant", type: "ground"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "noun", voice: "active", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
  });
  test("simplex verbant", () => {
    const anatomy = {
      kind: "simplex",
      root: ["к", "т", "п"],
      pattern: {sort: "verbant", type: "ground"},
      theme: "и",
      affixes: {prefixal: [], infixal: [], suffixal: [], terminal: []}
    } as Anatomy;
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "base", voice: "active", tense: "present", person: "thirdDefinite", gender: "water"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "noun", voice: "active", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "noun", voice: "active", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "noun", voice: "active", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "noun", voice: "active", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "verbant", category: "adjective", voice: "active", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(true);
  });
  test("exceptional: цѐ", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "цѐ"
    } as Anatomy;
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe(true);
  });
  test("exceptional: тѐ", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "тѐ"
    } as Anatomy;
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe(true);
  });
  test("exceptional: хе̂е", () => {
    const anatomy = {
      kind: "exceptional",
      spelling: "хе̂е"
    } as Anatomy;
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: false})).toBe(true);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: false})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "base", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite", short: true})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "verbophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "indefinite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "water", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adjective", phoricity: "substophoric", gender: "fire", case: "nominative", definiteness: "definite"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "adverb", type: "simple"})).toBe(false);
    expect(isInflectionPossible(anatomy, {sort: "substant", category: "prepositional", gender: "water"})).toBe(false);
  });
});