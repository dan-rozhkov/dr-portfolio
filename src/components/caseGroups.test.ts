import { describe, expect, it } from "vitest";
import type { CaseSection } from "../data/portfolio";
import { groupSections } from "./caseGroups";

const sub = (title: string, wide?: boolean): CaseSection => ({
  kind: "subhead",
  title,
  text: "",
  wide,
});

describe("groupSections", () => {
  it("puts consecutive subheads in a slider", () => {
    expect(groupSections([sub("a"), sub("b")]).map((g) => g.kind)).toEqual(["slider"]);
  });

  it("keeps a wide subhead out of the slider and splits the run around it", () => {
    const groups = groupSections([sub("a"), sub("b"), sub("w", true), sub("c")]);
    expect(groups.map((g) => g.kind)).toEqual(["slider", "single", "single"]);
  });

  it("never groups wide subheads with each other", () => {
    expect(groupSections([sub("w1", true), sub("w2", true)]).map((g) => g.kind)).toEqual([
      "single",
      "single",
    ]);
  });
});
