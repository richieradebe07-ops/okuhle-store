"use client";

import Link from "next/link";
import { useState } from "react";
import { Swatches } from "@/components/ProductOptions";
import { inkOn } from "@/lib/colours";
import { cleanWords, customTee, layoutPrint } from "@/lib/customTee";
import { getProduct } from "@/lib/products";
import { site } from "@/lib/site";

/** White, like the shirt in the photos, then the regular T-Shirt's colours. */
const colors = [{ name: "White", hex: "#eff1f0" }, ...getProduct("t-shirt")!.colors];

const EXAMPLE = "YOUR NAME";

export function PrintStudio() {
  const [words, setWords] = useState("");
  const [colour, setColour] = useState(colors[0]);

  const typed = cleanWords(words);

  return (
    <div className="print-studio">
      <div className="print-studio__stage">
        <TeeBack words={typed || EXAMPLE} faint={!typed} hex={colour.hex} colour={colour.name} />
        <p className="muted-small">
          A guide to the look. The final lettering and print colour may differ.
        </p>
      </div>

      <div className="print-studio__form">
        <div>
          <label className="field-label" htmlFor="print-words">
            Words on the back
          </label>
          <input
            id="print-words"
            type="text"
            value={words}
            maxLength={customTee.maxLetters}
            autoComplete="off"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            aria-describedby="print-words-hint"
            onChange={(e) => setWords(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) e.currentTarget.blur();
            }}
          />
          <p id="print-words-hint" className="muted-small">
            Up to {customTee.maxLetters} letters and spaces.
          </p>
        </div>

        <div>
          <p className="field-label">
            Shirt colour <strong>{colour.name}</strong>
          </p>
          <Swatches colours={colors} active={colour.name} onPick={setColour} />
        </div>

        <div className="print-studio__soon">
          <p>
            <strong>Coming soon.</strong> Join the list to hear about new drops.
          </p>
          <Link className="btn btn-wide" href="/#join">
            Join the list
          </Link>
        </div>
      </div>
    </div>
  );
}

const PRINT_BOX = { width: 178, height: 104, max: 42 };
const PRINT_MIDDLE = 172;

function TeeBack({
  words,
  faint,
  hex,
  colour,
}: {
  words: string;
  faint: boolean;
  hex: string;
  colour: string;
}) {
  const { lines, size, lineHeight } = layoutPrint(words, PRINT_BOX);
  const firstLine = PRINT_MIDDLE - ((lines.length - 1) * lineHeight) / 2;

  return (
    <svg
      className="tee"
      viewBox="0 0 400 440"
      role="img"
      aria-label={`Back of a ${colour} tee${faint ? "" : ` that says ${words}`}`}
      style={{ "--tee": hex, "--tee-ink": inkOn(hex) } as React.CSSProperties}
    >
      <path
        className="tee__cloth"
        d="M148 36Q200 54 252 36L304 55Q340 70 358 112L386 196Q352 216 320 218L306 172Q302 290 312 410Q200 426 88 410Q98 290 94 172L80 218Q48 216 14 196L42 112Q60 70 96 55Z"
      />
      <g className="tee__fold">
        <path d="M148 36Q200 54 252 36M143 38Q200 66 257 38" />
        <path d="M96 55Q82 110 94 172M304 55Q318 110 306 172" />
        <path d="M19 188Q50 207 82 210M381 188Q350 207 318 210" />
        <path d="M89 400Q200 416 311 400" />
        <path d="M104 212Q124 286 116 384M296 212Q272 300 286 384M150 300Q164 350 156 404M246 290Q234 350 240 404" />
      </g>
      <g className="tee__print">
        <text className="tee__ohy" x="200" y="98">
          {site.label}
        </text>
        <g opacity={faint ? 0.45 : 1} fontSize={size}>
          {lines.map((line, i) => (
            <text key={i} x="200" y={firstLine + i * lineHeight} dominantBaseline="central">
              {line}
            </text>
          ))}
        </g>
      </g>
    </svg>
  );
}
