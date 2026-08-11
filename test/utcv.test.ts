import { describe, expect, it } from "vitest";
import { utcv } from "../src/index.js";

const now = new Date(2026, 7, 8, 15, 20, 10, 789);

describe("utcv", () => {
  it("uses the current local time when input is omitted", () => {
    expect(utcv(undefined, { now })).toBe(Math.floor(now.getTime() / 1000));
  });

  it("combines date-only slash input with the current local time", () => {
    const expected = new Date(2027, 0, 2, 15, 20, 10, 789);
    expect(utcv("2027/1/2", { now })).toBe(Math.floor(expected.getTime() / 1000));
  });

  it("combines date-only dash input with the current local time", () => {
    const expected = new Date(2027, 0, 2, 15, 20, 10, 789);
    expect(utcv("2027-01-02", { now })).toBe(Math.floor(expected.getTime() / 1000));
  });

  it("parses datetime input with seconds", () => {
    const expected = new Date(2026, 7, 8, 12, 34, 56, 0);
    expect(utcv("2026/08/08 12:34:56", { now })).toBe(Math.floor(expected.getTime() / 1000));
  });

  it("parses datetime input without zero padding", () => {
    const expected = new Date(2026, 7, 8, 1, 2, 3, 0);
    expect(utcv("2026-8-8 1:2:3", { now })).toBe(Math.floor(expected.getTime() / 1000));
  });

  it("defaults omitted seconds to zero", () => {
    const expected = new Date(2026, 7, 8, 12, 34, 0, 0);
    expect(utcv("2026/08/08 12:34", { now })).toBe(Math.floor(expected.getTime() / 1000));
  });

  it("returns milliseconds when requested", () => {
    const expected = new Date(2027, 0, 2, 15, 20, 10, 789);
    expect(utcv("2027/01/02", { now, unit: "milliseconds" })).toBe(expected.getTime());
  });

  it("floors seconds output", () => {
    const expected = new Date(2027, 0, 2, 15, 20, 10, 789);
    expect(utcv("2027/01/02", { now })).toBe(Math.floor(expected.getTime() / 1000));
  });

  it("rejects invalid dates", () => {
    expect(() => utcv("2026/02/30", { now })).toThrow("Invalid date");
  });

  it("rejects mixed separators", () => {
    expect(() => utcv("2026/08-08", { now })).toThrow(
      "Invalid date: expected YYYY/MM/DD or YYYY-MM-DD",
    );
  });

  it("rejects natural language", () => {
    expect(() => utcv("today", { now })).toThrow("Invalid date: expected YYYY/MM/DD or YYYY-MM-DD");
  });

  it("rejects invalid time ranges", () => {
    expect(() => utcv("2026/08/08 24:00:00", { now })).toThrow("Invalid time");
  });
});
