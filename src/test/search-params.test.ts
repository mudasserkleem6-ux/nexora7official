import { textParams } from "@/lib/search-params";

describe("textParams", () => {
  const parse = textParams("q", "category");

  it("keeps known text params and drops everything else", () => {
    expect(parse({ q: "edition", category: "release", page: 3 })).toEqual({ q: "edition", category: "release" });
  });

  it("omits empty and non-text values, and keeps numbers as text", () => {
    expect(parse({ q: "", category: ["a"] })).toEqual({});
    expect(parse({ q: 7 })).toEqual({ q: "7" });
  });
});
