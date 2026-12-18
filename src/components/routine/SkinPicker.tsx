"use client";

import { capitalise } from "@/lib/format";

type Props<T extends string> = {
  name: string;
  legend: string;
  options: readonly T[];
  value: T | null;
  onPick: (value: T) => void;
};

export function SkinPicker<T extends string>({ name, legend, options, value, onPick }: Props<T>) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="relative grid min-h-12 cursor-pointer place-items-center rounded-full border border-line px-5 transition-[transform,background-color,color] duration-200 active:scale-95 has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent-text"
          >
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onPick(o)} className="sr-only" />
            {capitalise(o)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
