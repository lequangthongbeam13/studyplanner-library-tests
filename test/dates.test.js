/**
 * Unit tests for the date functions StudyPlanner depends on:
 * addDays, differenceInDays, isBefore, isSameDay, formatDate, getWeekday.
 *
 * All dates are created with the local-time constructor new Date(y, m, d, h, min)
 * so the tests give the same result in any time zone (Mac and GitHub Actions).
 * Note: months are 0-based in JavaScript (11 = December).
 */
import { expect } from "chai";
import { addDays } from "../src/dates/addDateUtils.js";
import { differenceInDays, isBefore, isSameDay } from "../src/dates/compareDateUtils.js";
import { formatDate, getWeekday } from "../src/dates/formatDateUtils.js";

describe("addDays (review reminders: +2, +7, +30 days)", () => {
  it("adds 2 days inside the same month", () => {
    const result = addDays(new Date(2026, 11, 13), 2);
    expect(formatDate(result)).to.equal("2026-12-15");
  });

  it("adds 7 days across the end of the month", () => {
    const result = addDays(new Date(2026, 10, 28), 7);
    expect(formatDate(result)).to.equal("2026-12-05");
  });

  it("adds 30 days across the end of the year", () => {
    const result = addDays(new Date(2026, 11, 13), 30);
    expect(formatDate(result)).to.equal("2027-01-12");
  });

  it("handles a leap year (2028-02-28 + 1 = 2028-02-29)", () => {
    const result = addDays(new Date(2028, 1, 28), 1);
    expect(formatDate(result)).to.equal("2028-02-29");
  });

  it("subtracts days when the number is negative", () => {
    const result = addDays(new Date(2026, 0, 1), -1);
    expect(formatDate(result)).to.equal("2025-12-31");
  });

  it("returns the same day when adding 0 days", () => {
    const result = addDays(new Date(2026, 11, 13), 0);
    expect(formatDate(result)).to.equal("2026-12-13");
  });

  it("keeps the time of day", () => {
    const result = addDays(new Date(2026, 11, 13, 9, 30), 2);
    expect(result.getHours()).to.equal(9);
    expect(result.getMinutes()).to.equal(30);
  });

  // StudyPlanner plans three reviews from ONE study date,
  // so the original date must not change.
  it("does not change the original date object", () => {
    const studied = new Date(2026, 11, 13);
    addDays(studied, 2);
    expect(formatDate(studied)).to.equal("2026-12-13");
  });
});

describe("differenceInDays (days left until a deadline)", () => {
  it("returns 0 for the same moment", () => {
    const d = new Date(2026, 11, 13);
    expect(differenceInDays(d, d)).to.equal(0);
  });

  it("returns 1 when the deadline is tomorrow", () => {
    expect(differenceInDays(new Date(2026, 11, 14), new Date(2026, 11, 13))).to.equal(1);
  });

  it("returns 7 for one week", () => {
    expect(differenceInDays(new Date(2026, 11, 20), new Date(2026, 11, 13))).to.equal(7);
  });

  it("returns a negative number when the deadline has passed", () => {
    expect(differenceInDays(new Date(2026, 11, 10), new Date(2026, 11, 13))).to.equal(-3);
  });

  it("counts days across the end of the year", () => {
    expect(differenceInDays(new Date(2027, 0, 31), new Date(2026, 11, 13))).to.equal(49);
  });
});

describe("isBefore (marking late tasks and late reviews)", () => {
  it("returns true when the first date is earlier", () => {
    expect(isBefore(new Date(2026, 11, 12), new Date(2026, 11, 13))).to.equal(true);
  });

  it("returns false when the first date is later", () => {
    expect(isBefore(new Date(2026, 11, 14), new Date(2026, 11, 13))).to.equal(false);
  });

  it("returns false for exactly the same moment", () => {
    const d = new Date(2026, 11, 13, 23, 59);
    expect(isBefore(d, new Date(d))).to.equal(false);
  });

  it("compares the time, not only the day (23:58 is before 23:59)", () => {
    expect(isBefore(new Date(2026, 11, 13, 23, 58), new Date(2026, 11, 13, 23, 59))).to.equal(true);
  });
});

describe("isSameDay (reviews due today)", () => {
  it("returns true for two times on the same day", () => {
    expect(isSameDay(new Date(2026, 11, 13, 6, 30), new Date(2026, 11, 13, 22, 0))).to.equal(true);
  });

  it("returns false for two different days", () => {
    expect(isSameDay(new Date(2026, 11, 13), new Date(2026, 11, 14))).to.equal(false);
  });

  // Both dates are Sundays, exactly one week apart
  it("returns false for the same weekday in different weeks", () => {
    expect(isSameDay(new Date(2026, 11, 13), new Date(2026, 11, 20))).to.equal(false);
  });

  it("returns false for the same day and month in different years", () => {
    expect(isSameDay(new Date(2026, 11, 13), new Date(2027, 11, 13))).to.equal(false);
  });
});

describe("formatDate (YYYY-MM-DD key for saving and sorting)", () => {
  it("formats a normal date", () => {
    expect(formatDate(new Date(2026, 11, 13))).to.equal("2026-12-13");
  });

  it("adds a leading zero to month and day", () => {
    expect(formatDate(new Date(2027, 0, 5))).to.equal("2027-01-05");
  });

  it("ignores the time of day", () => {
    expect(formatDate(new Date(2026, 11, 13, 23, 59))).to.equal("2026-12-13");
  });

  it("formats the last day of the year", () => {
    expect(formatDate(new Date(2026, 11, 31))).to.equal("2026-12-31");
  });

  it("formats 29 February in a leap year", () => {
    expect(formatDate(new Date(2028, 1, 29))).to.equal("2028-02-29");
  });
});

describe("getWeekday (weekly view)", () => {
  it("returns Sunday for 13.12.2026", () => {
    expect(getWeekday(new Date(2026, 11, 13))).to.equal("Sunday");
  });

  it("returns Monday for 14.12.2026", () => {
    expect(getWeekday(new Date(2026, 11, 14))).to.equal("Monday");
  });

  it("returns Saturday for 19.12.2026", () => {
    expect(getWeekday(new Date(2026, 11, 19))).to.equal("Saturday");
  });

  it("returns Friday for 1.1.2027 (new year)", () => {
    expect(getWeekday(new Date(2027, 0, 1))).to.equal("Friday");
  });
});
