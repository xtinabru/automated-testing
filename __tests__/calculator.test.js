import { divide } from "../src/calculator.js";

test("positive: 6 divided by 3 equals 2", () => {
  expect(divide(6, 3)).toBe(2);
});

test("throws TypeError if arguments are not numbers", () => {
  expect(() => divide("6", 3)).toThrow(TypeError);
});

test("throws TypeError if argument is NaN", () => {
  expect(() => divide(NaN, 1)).toThrow(TypeError);
});

test("throws RangeError when dividing by zero", () => {
  expect(() => divide(5, 0)).toThrow(RangeError);
});

test("throws TypeError if second argument is not a number", () => {
  expect(() => divide(5, "0")).toThrow(TypeError);
});
