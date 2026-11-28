import { describe, it, expect } from "vitest";
import {
  encodeEdgeOrientation,
  decodeEdgeOrientation,
} from "../phase1/coordinates/edgeOrientaition.js";

describe("encodeEdgeOrientation", () => {
  it("should encode solved orientation as 0", () => {
    expect(encodeEdgeOrientation(Array(12).fill(0))).toBe(0);
  });

  it("should correctly encode a valid orientation", () => {
    const eo = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0];
    expect(encodeEdgeOrientation(eo)).toBe(1357);
  });

  it("should reject invalid length", () => {
    expect(() => encodeEdgeOrientation(Array(11).fill(0))).toThrow();
    expect(() => encodeEdgeOrientation(Array(13).fill(0))).toThrow();
  });

  it.each([-1, 2, 0.5, NaN, Infinity])(
    "should reject invalid orientation value %s",
    (value) => {
      const eo = Array(12).fill(0);
      eo[0] = value;

      expect(() => encodeEdgeOrientation(eo)).toThrow();
    },
  );

  it("should reject invalid orientation sum", () => {
    const eo = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    expect(() => encodeEdgeOrientation(eo)).toThrow();
  });
});

describe("decodeEdgeOrientation", () => {
  it("should decode coordinate 0", () => {
    expect(decodeEdgeOrientation(0)).toEqual(Array(12).fill(0));
  });

  it("should decode a valid coordinate", () => {
    expect(decodeEdgeOrientation(1357)).toEqual([
      1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0,
    ]);
  });

  it("should decode maximum coordinate", () => {
    expect(decodeEdgeOrientation(2047)).toEqual(Array(12).fill(1));
  });

  it.each([-1, 2048, 1.5, NaN, Infinity, "100"])(
    "should reject invalid coordinate %s",
    (coordinate) => {
      expect(() => decodeEdgeOrientation(coordinate)).toThrow();
    },
  );

  it("should preserve coordinate after encoding and decoding", () => {
    const coordinate = 693;

    const decoded = decodeEdgeOrientation(coordinate);

    expect(encodeEdgeOrientation(decoded)).toBe(coordinate);
  });
});
