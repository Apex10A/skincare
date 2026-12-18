import { existsSync } from "node:fs";
import { join } from "node:path";
import data from "@/data/products.json";
import type { Product, ShopProduct } from "@/types/product";

/** Server only. Uses the finished cutout when it exists, so images can be dropped in with no code change. */
export const products: ShopProduct[] = (data as Product[]).map((p) => ({
  ...p,
  imageSrc: existsSync(join(process.cwd(), "public", "products", p.image))
    ? `/products/${p.image}`
    : null,
}));
