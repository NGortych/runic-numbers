import React, { forwardRef } from "react";
import { BOX_SIZE, CENTER_LINE, STROKE_WIDTH } from "../../runic/constants";
import { numberToRunicRepresentation } from "../../runic/generator";

type RunicNumbersSvgProps = {
  value: string;
};

export const RunicNumbersSvg = forwardRef<SVGSVGElement, RunicNumbersSvgProps>(
  ({ value }, ref) => {
    const segments = numberToRunicRepresentation(value);

    return (
      <svg
        ref={ref}
        width={BOX_SIZE}
        height={BOX_SIZE}
        viewBox={`0 0 ${BOX_SIZE} ${BOX_SIZE}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {[CENTER_LINE, ...segments].map((line, index) => {
          const [x1, y1, x2, y2] = line;

          return (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#111"
              strokeWidth={STROKE_WIDTH}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    );
  }
);
