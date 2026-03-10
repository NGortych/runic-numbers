import type { Coordinate } from "./types";
import { Quadrant } from "./types";

export const BOX_SIZE = 300;
export const STROKE_WIDTH = 7;
export const BOX_PADDING = STROKE_WIDTH / 2;
export const DRAW_SIZE = BOX_SIZE - BOX_PADDING * 2;

export const axis = (n: number): number => BOX_PADDING + DRAW_SIZE * n;

export const LEFT = axis(0);
export const CENTER = axis(0.5);
export const RIGHT = axis(1);
export const TOP = axis(0);
export const ONE_THIRD_HEIGHT = axis(1 / 3);
export const TWO_THIRD_HEIGHT = axis(2 / 3);
export const BOTTOM = axis(1);

export const CENTER_LINE: Coordinate = [CENTER, TOP, CENTER, BOTTOM];

export const QUADRANTS: Record<Quadrant, Coordinate> = {
  [Quadrant.TOP_LEFT]: [CENTER, TOP, LEFT, ONE_THIRD_HEIGHT],
  [Quadrant.TOP_RIGHT]: [CENTER, TOP, RIGHT, ONE_THIRD_HEIGHT],
  [Quadrant.BOTTOM_LEFT]: [CENTER, BOTTOM, LEFT, TWO_THIRD_HEIGHT],
  [Quadrant.BOTTOM_RIGHT]: [CENTER, BOTTOM, RIGHT, TWO_THIRD_HEIGHT],
};
