/**
 * Unit tests for the list functions used in the deadline list and weekly view:
 * sortStrings (sort tasks by their YYYY-MM-DD key) and
 * groupBy (group tasks by weekday).
 */
import { expect } from "chai";
import { sortStrings } from "../src/arrays/sortArrayUtils.js";
import { groupBy } from "../src/collections/groupCollectionUtils.js";

describe("sortStrings (deadline list order)", () => {
  it("sorts YYYY-MM-DD keys from the nearest date", () => {
    const keys = ["2027-01-31", "2026-12-13", "2026-12-17"];
    expect(sortStrings(keys)).to.deep.equal(["2026-12-13", "2026-12-17", "2027-01-31"]);
  });

  it("sorts keys that include the time (YYYY-MM-DD HH:MM)", () => {
    const keys = ["2026-12-13 23:59", "2026-12-13 08:00", "2026-12-12 12:00"];
    expect(sortStrings(keys)).to.deep.equal(["2026-12-12 12:00", "2026-12-13 08:00", "2026-12-13 23:59"]);
  });

  it("does not change the original array", () => {
    const keys = ["b", "a"];
    sortStrings(keys);
    expect(keys).to.deep.equal(["b", "a"]);
  });

  it("returns an empty array for an empty input", () => {
    expect(sortStrings([])).to.deep.equal([]);
  });

  // Course names are written by the student, with or without a capital letter
  it("sorts course names alphabetically regardless of upper or lower case", () => {
    expect(sortStrings(["devOps", "Chinese", "agile"])).to.deep.equal(["agile", "Chinese", "devOps"]);
  });
});

describe("groupBy (weekly view)", () => {
  const tasks = [
    { title: "Exercise VIII", weekday: "Sunday" },
    { title: "Group slides", weekday: "Sunday" },
    { title: "Chinese review", weekday: "Monday" },
  ];

  it("creates one key for each weekday", () => {
    expect(Object.keys(groupBy(tasks, "weekday"))).to.have.members(["Sunday", "Monday"]);
  });

  it("keeps ALL tasks of the same weekday", () => {
    const result = groupBy(tasks, "weekday");
    expect(result.Sunday).to.be.an("array").with.lengthOf(2);
  });

  it("puts a single task in an array too", () => {
    const result = groupBy(tasks, "weekday");
    expect(result.Monday).to.deep.equal([{ title: "Chinese review", weekday: "Monday" }]);
  });

  it("returns an empty object for an empty list", () => {
    expect(groupBy([], "weekday")).to.deep.equal({});
  });
});
