
import { describe, it, expect } from "vitest";
import { decodeCornerOrientation, encodeCornerOrientation } from "../phase1/coordinates/cornerOrientation.js";

describe("encodeCornerOrientation", () => {
  it("should encode solved corner orientation as 0", () => {
    const co = [0, 0, 0, 0, 0, 0, 0, 0];

    expect(encodeCornerOrientation(co)).toBe(0);
  });

  it("should correctly encode a valid corner orientation", () => {
    const co = [1, 2, 0, 1, 0, 2, 1, 2];

    expect(encodeCornerOrientation(co)).toBe(1249);
  });

  it("should follow the selected encoding convention", () => {
    const co = [0, 1, 2, 0, 0, 0, 0, 0];

    expect(encodeCornerOrientation(co)).toBe(21);
  });

  it("should reject an array with fewer than 8 elements", () => {
    const co = [0, 1, 2, 0, 0, 0, 0];

    expect(() => encodeCornerOrientation(co)).toThrow(
      "Corners: Invalid orientation length"
    );
  });

  it("should reject an array with more than 8 elements", () => {
    const co = [0, 1, 2, 0, 0, 0, 0, 0, 0];

    expect(() => encodeCornerOrientation(co)).toThrow(
      "Corners: Invalid orientation length"
    );
  });

  it.each([-1, 3, 1.5, NaN, Infinity])(
    "should reject invalid orientation value %s",
    (invalidValue) => {
      const co = [0, 0, 0, 0, 0, 0, 0, 0];
      co[0] = invalidValue;

      expect(() => encodeCornerOrientation(co)).toThrow(
        "Corners: Invalid orientation values"
      );
    }
  );

  it("should reject an invalid corner orientation sum", () => {
    const co = [1, 0, 0, 0, 0, 0, 0, 0];

    expect(() => encodeCornerOrientation(co)).toThrow(
      "Cube: Invalid corner orientation sum."
    );
  });
});

describe("decodeCornerOrientation", () => {
  it("should decode coordinate 0 into solved orientations", () => {
    expect(decodeCornerOrientation(0)).toEqual([
      0, 0, 0, 0, 0, 0, 0, 0,
    ]);
  });

  it("should correctly decode a known coordinate", () => {
    expect(decodeCornerOrientation(1249)).toEqual([
      1, 2, 0, 1, 0, 2, 1, 2,
    ]);
  });

  it("should decode the maximum valid coordinate", () => {
    expect(decodeCornerOrientation(2186)).toEqual([
      2, 2, 2, 2, 2, 2, 2, 1,
    ]);
  });

  it("should always return exactly 8 orientations", () => {
    expect(decodeCornerOrientation(100)).toHaveLength(8);
  });

  it("should reject negative coordinates", () => {
    expect(() => decodeCornerOrientation(-1)).toThrow();
  });

  it("should reject coordinates greater than or equal to 2187", () => {
    expect(() => decodeCornerOrientation(2187)).toThrow();
  });

  it.each([1.5, NaN, Infinity, -Infinity, "1249"])(
    "should reject invalid coordinate %s",
    (coordinate) => {
      expect(() => decodeCornerOrientation(coordinate)).toThrow();
    }
  );

  it("should preserve the original coordinate after encoding and decoding", () => {
    const originalCoordinate = 1249;

    const decoded = decodeCornerOrientation(originalCoordinate);
    const encoded = encodeCornerOrientation(decoded);

    expect(encoded).toBe(originalCoordinate);
  });
});