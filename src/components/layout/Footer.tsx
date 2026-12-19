import { brand } from "@/config/brand";
import { nameScale } from "@/lib/format";

export function Footer() {
  const { title, items } = brand.credits;
  return (
    <footer className="mx-auto max-w-[100rem] px-5 pb-36 pt-16 md:px-12">
      <p
        className="whitespace-nowrap font-medium leading-[0.8] tracking-[-0.075em]"
        style={{ fontSize: `calc(min(33vw, 34rem) * ${nameScale(5)})` }}
        aria-hidden="true"
      >
        {brand.name}
      </p>
      <div className="mt-12 grid gap-8 text-muted md:grid-cols-2">
        <p className="max-w-[46ch]">{brand.footer}</p>
        <div className="text-sm">
          <h2 className="text-sm font-semibold tracking-normal text-ink">{title}</h2>
          <ul className="mt-1">
            {items.map((c) => (
              <li key={c.href}>
                <a className="inline-block py-1 underline decoration-line underline-offset-4 hover:text-ink" href={c.href}>{c.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
