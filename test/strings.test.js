/**
 * Unit tests for the text functions used when a student adds a deadline:
 * removeExtraSpaces (clean the course and task name) and
 * isEmptyString (reject a task without a title).
 */
import { expect } from "chai";
import { removeExtraSpaces } from "../src/strings/trimUtils.js";
import { isEmptyString } from "../src/validation/stringValidationUtils.js";

describe("removeExtraSpaces (cleaning task titles)", () => {
  it("replaces many spaces between words with one space", () => {
    expect(removeExtraSpaces("Software    Testing")).to.equal("Software Testing");
  });

  it("removes spaces at the start and the end", () => {
    expect(removeExtraSpaces("   Exercise VIII   ")).to.equal("Exercise VIII");
  });

  it("replaces tabs and new lines with one space", () => {
    expect(removeExtraSpaces("Read\tchapter\n3")).to.equal("Read chapter 3");
  });

  it("does not change a string that is already clean", () => {
    expect(removeExtraSpaces("Chinese 2")).to.equal("Chinese 2");
  });

  it("returns an empty string for an input with only spaces", () => {
    expect(removeExtraSpaces("     ")).to.equal("");
  });

  it("keeps non-English letters (Finnish and Chinese)", () => {
    expect(removeExtraSpaces("  Äidinkieli   中文 ")).to.equal("Äidinkieli 中文");
  });

  // Documents current behaviour: the function expects a string
  it("throws a TypeError when the input is not a string", () => {
    expect(() => removeExtraSpaces(null)).to.throw(TypeError);
  });
});

describe("isEmptyString (rejecting a task without a title)", () => {
  it("returns true for an empty string", () => {
    expect(isEmptyString("")).to.equal(true);
  });

  it("returns true for a string with only spaces", () => {
    expect(isEmptyString("    ")).to.equal(true);
  });

  it("returns true for tabs and new lines only", () => {
    expect(isEmptyString("\t\n ")).to.equal(true);
  });

  it("returns false for a normal title", () => {
    expect(isEmptyString("Exercise VIII")).to.equal(false);
  });

  it("returns false for a title with spaces around it", () => {
    expect(isEmptyString("  a  ")).to.equal(false);
  });

  // Documents current behaviour: the function expects a string
  it("throws a TypeError when the input is undefined", () => {
    expect(() => isEmptyString(undefined)).to.throw(TypeError);
  });
});
