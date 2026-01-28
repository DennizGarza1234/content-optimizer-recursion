const reverseString = require("../reverseString");

describe("reverseString - normal cases", () => {
  test("reverses a simple word", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("reverses a proper noun", () => {
    expect(reverseString("TextWise")).toBe("esiWtxeT");
  });

  test("reverses a string with spaces", () => {
    expect(reverseString("hello world")).toBe("dlrow olleh");
  });
});

describe("reverseString - edge cases", () => {
  test("empty string", () => {
    expect(reverseString("")).toBe("");
  });

  test("single character", () => {
    expect(reverseString("a")).toBe("a");
  });

  test("string with special characters", () => {
    expect(reverseString("!@#")).toBe("#@!");
  });
});
