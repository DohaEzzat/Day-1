describe("capitalize Text FirstChar", () => {
  it("should return a string", () => {
    expect(typeof capitalizeTextFirstChar("hello world")).toBe("string");
  });

  it("should capitalize each word's first letter", () => {
    expect(capitalizeTextFirstChar("i'm ahmed ali")).toBe("I'm Ahmed Ali");
  });

  it("should handle mixed case words", () => {
    expect(capitalizeTextFirstChar("hElLo wOrLd")).toBe("HElLo WOrLd");
  });

  it("should throw error for non-string input", () => {
    expect(() => capitalizeTextFirstChar(12)).toThrow();
  });
});

describe("string Reverse", () => {
  it("should return a string", () => {
    expect(typeof stringReverse("Ali")).toBe("string");
  });

  it("should reverse the string correctly", () => {
    expect(stringReverse("Ali")).toBe("ilA");
  });

  it("should return string with same length", () => {
    expect(stringReverse("hello").length).toBe(5);
  });
});
