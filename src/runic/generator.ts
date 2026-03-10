import { QUADRANTS } from "./constants";
import type { Coordinate } from "./types";
import { Quadrant } from "./types";

export const lineForValue = (
  value: number,
  quadrantBox: Coordinate
): Coordinate[] => {
  const [x1, y1, x2, y2] = quadrantBox;

  switch (value) {
    case 1:
      return [[x1, y1, x2, y1]];
    case 2:
      return [[x1, y2, x2, y2]];
    case 3:
      return [[x1, y1, x2, y2]];
    case 4:
      return [[x1, y2, x2, y1]];
    case 5:
      return [
        [x1, y1, x2, y1],
        [x2, y1, x1, y2],
      ];
    case 6:
      return [[x2, y1, x2, y2]];
    case 7:
      return [
        [x1, y1, x2, y1],
        [x2, y1, x2, y2],
      ];
    case 8:
      return [
        [x1, y2, x2, y2],
        [x2, y1, x2, y2],
      ];
    case 9:
      return [
        [x1, y1, x2, y1],
        [x2, y1, x2, y2],
        [x1, y2, x2, y2],
      ];
    default:
      return [];
  }
};

export const buildDigitSegments = (
  value: number,
  quadrant: Quadrant
): Coordinate[] => {
  if (value < 1 || value > 9) {
    return [];
  }

  return lineForValue(value, QUADRANTS[quadrant]);
};

export const numberToRunicRepresentation = (value: string): Coordinate[] => {
  const num = Number(value);

  if (!Number.isInteger(num) || num < 0 || num > 9999) {
    return [];
  }

  if (num === 0) {
    return [];
  }

  const thousands = Math.floor(num / 1000);
  const hundreds = Math.floor((num % 1000) / 100);
  const tens = Math.floor((num % 100) / 10);
  const ones = num % 10;

  return [
    ...buildDigitSegments(thousands, Quadrant.BOTTOM_LEFT),
    ...buildDigitSegments(hundreds, Quadrant.BOTTOM_RIGHT),
    ...buildDigitSegments(tens, Quadrant.TOP_LEFT),
    ...buildDigitSegments(ones, Quadrant.TOP_RIGHT),
  ];
};
