import { describe, it, expect } from "vitest";
import { isValidNumber } from "../validation/inputValidation";

describe("Number validation", () => {
  it("accepts valid numbers", () => {
    expect(isValidNumber("123")).toBe(true);
  });

  it("rejects empty strings", () => {
    expect(isValidNumber("")).toBe(false);
  });

  it("rejects non-numeric input", () => {
    expect(isValidNumber("abc")).toBe(false);
  });
});
