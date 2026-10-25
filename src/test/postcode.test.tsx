import { describe, expect, it } from "vitest";
import { checkPostcode } from "@/lib/site";

describe("postcode checker", () => {
  it("covers Livingston EH54", () => {
    expect(checkPostcode("eh54 6aa")).toEqual({ status: "covered", area: "Livingston", postcode: "EH54 6AA" });
  });
  it("rejects areas outside coverage", () => {
    expect(checkPostcode("AB10 1AA").status).toBe("not-covered");
  });
  it("flags invalid input", () => {
    expect(checkPostcode("hello").status).toBe("invalid");
  });
});
