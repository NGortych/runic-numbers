import React, { useRef, useState } from "react";
import { BOX_SIZE } from "../../runic/constants";
import { downloadSvgFile } from "../../runic/exportSvg";
import "./styles.css";
import { RunicNumbersSvg } from "./RunicNumbersSvg";

export const RunicNumbers = () => {
  const [input, setInput] = useState("");
  const svgRef = useRef<SVGSVGElement | null>(null);

  const isValid =
    input !== "" &&
    Number.isInteger(Number(input)) &&
    Number(input) >= 0 &&
    Number(input) <= 9999;

  const handleDownloadSvg = () => {
    const svgElement = svgRef.current;

    if (!svgElement || !isValid) {
      return;
    }

    downloadSvgFile(svgElement, `runic-number-${input}.svg`);
  };

  return (
    <div className="runic-page">
      <div className="runic-card">
        <h1 className="runic-title">Generator liczb runicznych</h1>

        <div className="runic-form">
          <label className="runic-label" htmlFor="runic-number-input">
            Liczba:
          </label>

          <input
            className="runic-input"
            id="runic-number-input"
            type="number"
            min="0"
            max="9999"
            step="1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Podaj liczbę z zakresu 0-9999"
          />

          {input !== "" && !isValid && (
            <div className="runic-error">
              Podaj poprawną liczbę naturalną z zakresu 0–9999.
            </div>
          )}
        </div>

        <div
          className="runic-preview"
          style={{ minHeight: BOX_SIZE + 34, minWidth: BOX_SIZE + 34 }}
        >
          {isValid && <RunicNumbersSvg value={input} ref={svgRef} />}
        </div>

        <button
          className="runic-button"
          type="button"
          title="Pobierz SVG"
          onClick={handleDownloadSvg}
          disabled={!isValid}
        >
          Pobierz SVG
        </button>
      </div>
    </div>
  );
};
