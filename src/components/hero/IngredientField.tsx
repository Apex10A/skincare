"use client";

import { useTransform, type MotionStyle, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import type { CSSProperties } from "react";
import { Ingredient, type IngredientArt } from "@/components/art/Ingredients";

type Piece = { art: IngredientArt; pos: string; size: string; turn: number; secs: number };

/** Far to near. `depth` is how many pixels a layer moves at full tilt. */
const layers: { depth: number; className: string; pieces: Piece[] }[] = [
  {
    depth: 10,
    className: "opacity-45",
    pieces: [
      { art: "shea", pos: "left-[14%] top-[51%] md:left-[40%] md:top-[14%]", size: "w-9 md:w-14", turn: 30, secs: 19 },
      { art: "petal", pos: "left-[8%] top-[66%] md:left-auto md:right-[12%] md:top-[12%]", size: "w-9 md:w-14", turn: -50, secs: 23 },
      { art: "turmeric", pos: "left-[30%] top-[58%] md:left-[47%] md:top-[70%]", size: "w-10 md:w-16", turn: 12, secs: 21 },
    ],
  },
  {
    depth: 26,
    className: "",
    pieces: [
      { art: "turmeric", pos: "right-[5%] top-[14%] md:right-[7%] md:top-[26%]", size: "w-16 md:w-28", turn: -14, secs: 17 },
      { art: "petal", pos: "left-[36%] top-[47%] md:left-[50%] md:top-[40%]", size: "w-14 md:w-24", turn: 38, secs: 15 },
      { art: "shea", pos: "right-[4%] bottom-[16%] md:right-[12%] md:bottom-[16%]", size: "w-16 md:w-28", turn: 20, secs: 18 },
    ],
  },
  {
    depth: 54,
    className: "",
    pieces: [
      { art: "hibiscus", pos: "-right-[16%] top-[40%] md:-right-[3%] md:top-[46%]", size: "w-36 md:w-64", turn: -20, secs: 20 },
      { art: "petal", pos: "left-[30%] bottom-[3%] md:left-[43%] md:bottom-[3%]", size: "w-20 md:w-36", turn: 150, secs: 16 },
    ],
  },
];

type Props = { x: MotionValue<number>; y: MotionValue<number>; progress: MotionStyle };

export function IngredientField({ x, y, progress }: Props) {
  return (
    <m.div className="field absolute inset-0" style={progress} aria-hidden="true">
      {layers.map((layer) => (
        <Layer key={layer.depth} layer={layer} x={x} y={y} />
      ))}
    </m.div>
  );
}

function Layer({ layer, x, y }: { layer: (typeof layers)[number]; x: MotionValue<number>; y: MotionValue<number> }) {
  const tx = useTransform(x, (v) => -v * layer.depth);
  const ty = useTransform(y, (v) => -v * layer.depth);
  return (
    <m.div className={`absolute inset-0 ${layer.className}`} style={{ x: tx, y: ty }}>
      {layer.pieces.map((p) => (
        <div
          key={p.pos}
          className={`drift absolute ${p.pos} ${p.size}`}
          style={{ "--turn": `${p.turn}deg`, "--secs": `${p.secs}s` } as CSSProperties}
        >
          <Ingredient art={p.art} className="block w-full" />
        </div>
      ))}
    </m.div>
  );
}
