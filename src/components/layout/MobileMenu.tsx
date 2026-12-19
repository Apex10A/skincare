import * as m from "motion/react-m";
import Image from "next/image";
import { brand } from "@/config/brand";
import { glide } from "@/lib/motion";

/** Opens inside the floating bar: each section as a large word beside its photo. */
export function MobileMenu({ onChoose }: { onChoose: () => void }) {
  return (
    <m.nav
      className="overflow-hidden"
      initial={{ height: 0 }}
      animate={{ height: "auto" }}
      exit={{ height: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <ul className="px-4 pb-4 pt-3">
        {brand.menu.map(({ label, href, photo }, i) => (
          <m.li
            key={href}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ ...glide, delay: 0.06 + i * 0.06 }}
          >
            <a
              href={href}
              onClick={onChoose}
              className="flex items-center justify-between gap-4 py-2 text-[clamp(1.9rem,11vw,3.25rem)] font-medium leading-none tracking-[-0.055em] transition-transform active:translate-x-1.5"
            >
              {label}
              <span className="relative h-18 w-24 shrink-0 overflow-hidden rounded-xl">
                <Image src={photo} alt="" fill sizes="96px" className="object-cover" />
              </span>
            </a>
          </m.li>
        ))}
      </ul>
    </m.nav>
  );
}
