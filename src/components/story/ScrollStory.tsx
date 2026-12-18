import type { MotionValue } from "motion/react";
import { brand } from "@/config/brand";
import ingredients from "@/data/ingredients.json";
import { IngredientCard, type StoryIngredient } from "./IngredientCard";

const items = ingredients as StoryIngredient[];
export const storyLength = items.length;

export function ScrollStory({ scroll }: { scroll: MotionValue<number> }) {
  return (
    <div className="story">
      <h2 className="sr-only">{brand.copy.story.title}</h2>
      <ul className="contents">
        {items.map((item, i) => (
          <IngredientCard key={item.name} item={item} index={i} count={items.length} scroll={scroll} />
        ))}
      </ul>
    </div>
  );
}
