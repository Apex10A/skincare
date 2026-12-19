"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { settle } from "@/lib/motion";
import { currentRoutine, fitsTime } from "@/lib/routine";
import { addMissing, useCart } from "@/state/cart";
import { answer, editRoutine, useRoutine } from "@/state/routine";
import { setMode, useMode } from "@/state/theme";
import { CONCERNS, SKIN_TYPES, type Product, type Time } from "@/types/product";
import { RoutineTimeline } from "./RoutineTimeline";
import { SkinPicker } from "./SkinPicker";

export function RoutineBuilder({ products }: { products: Product[] }) {
  const copy = brand.copy.routine;
  const photo = brand.photos.routine;
  const state = useRoutine();
  const cart = useCart();
  const time: Time = useMode() === "night" ? "pm" : "am";
  const { skin, concern } = state;

  const items = currentRoutine(products, state, time);
  const ids = items.map((p) => p.id);
  const others = products.filter((p) => fitsTime(p, time) && !ids.includes(p.id));
  const missing = items.filter((p) => !cart[p.id]);
  const cost = missing.reduce((sum, p) => sum + p.price, 0);

  return (
    <section id="routine" className="mx-auto max-w-[100rem] px-5 py-24 md:px-12 md:py-40">
      <div className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <h2 className="max-w-[12ch] text-[clamp(2.5rem,10.5vw,5rem)]">{copy.title}</h2>
            <div className="mt-10 grid gap-8">
              <SkinPicker name="skin" legend={copy.skin} options={SKIN_TYPES} value={skin} onPick={(v) => answer({ skin: v })} />
              <SkinPicker name="concern" legend={copy.concern} options={CONCERNS} value={concern} onPick={(v) => answer({ concern: v })} />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="inline-flex rounded-xl bg-surface p-1" role="group" aria-label="Time of day">
            {(["am", "pm"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={time === t}
                onClick={(e) => setMode(t === "pm" ? "night" : "day", e.currentTarget)}
                className="min-h-11 rounded-xl px-6 font-semibold text-muted aria-pressed:bg-ink aria-pressed:text-ground"
              >
                {copy[t]}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-[34rem]">
            {skin && concern ? (
              <div key={time}>
                <p className="sr-only" role="status">
                  {copy[time]}: {items.map((p) => p.name).join(", ")}
                </p>
                <RoutineTimeline
                  key={`${skin}-${concern}`}
                  items={items}
                  skin={skin}
                  concern={concern}
                  onRemove={(id) => editRoutine(time, ids.filter((x) => x !== id))}
                />
                {items.length > 0 && (
                  <m.button
                    layout="position"
                    transition={settle}
                    type="button"
                    aria-disabled={missing.length === 0}
                    onClick={() => missing.length > 0 && addMissing(ids)}
                    className="mt-6 min-h-13 w-full rounded-xl bg-accent px-6 font-semibold text-on-accent aria-disabled:bg-surface aria-disabled:text-ink"
                  >
                    {missing.length ? `${copy.addAll}, ${formatPrice(cost)}` : copy.allAdded}
                  </m.button>
                )}
                {others.length > 0 && (
                  <m.div layout="position" transition={settle} className="mt-8">
                    <p className="font-semibold">{copy.more}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {others.map((p) => (
                          <m.li
                            key={p.id}
                            layout="position"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={settle}
                          >
                            <button
                              type="button"
                              onClick={() => editRoutine(time, [...ids, p.id])}
                              className="min-h-11 rounded-xl border border-line px-4 text-left transition-transform active:scale-95"
                            >
                              <span aria-hidden="true">+ </span>
                              {p.name}
                            </button>
                          </m.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </m.div>
                )}
              </div>
            ) : (
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent p-6 pt-28 text-2xl font-medium leading-tight tracking-[-0.03em] text-white md:p-8 md:pt-36 md:text-3xl">
                  <span className="block max-w-[22ch]">{copy.empty}</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
