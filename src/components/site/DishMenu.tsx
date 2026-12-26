import { useRef, useState } from "react";

const B = "Breakfast";
const M = "Lunch & Dinner";
const DISHES = [
  ["dosa", "Dosa", B],
  ["idli", "Idli", B],
  ["puttu", "Puttu", B],
  ["poori", "Poori", B],
  ["idiyappam", "Idiyappam", B],
  ["appam", "Appam", B],
  ["chapati", "Chapati", M],
  ["steamed-rice", "Steamed Rice", M],
  ["fish-curry", "Fish Curry", M],
  ["chicken-curry", "Chicken Curry", M],
  ["butter-chicken", "Butter Chicken", M],
  ["paneer-butter-masala", "Paneer Butter Masala", M],
  ["dal-curry", "Dal Curry", M],
  ["vegetable-curry", "Mixed Vegetable Curry", M],
] as const;

export function DishMenu() {
  const [meal, setMeal] = useState<string>(B);
  const [dish, setDish] = useState<(typeof DISHES)[number]>(DISHES[0]);
  const ref = useRef<HTMLDialogElement>(null);
  const src = (id: string) => `/images/dining/dish-${id}.webp`;
  return (
    <div className="mt-6">
      <div className="flex gap-2">
        {[B, M].map((m) => (
          <button
            key={m}
            aria-pressed={m === meal}
            onClick={() => setMeal(m)}
            className={`rounded-full border border-border px-5 py-3 text-sm font-semibold ${m === meal ? "bg-obsidian text-white" : "bg-white"}`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {DISHES.filter((d) => d[2] === meal).map((d) => (
          <button
            key={d[0]}
            onClick={() => {
              setDish(d);
              ref.current?.showModal();
            }}
            className="lift rounded-3xl border border-border bg-white p-3 text-center"
          >
            <img
              src={src(d[0])}
              alt=""
              loading="lazy"
              width={400}
              height={400}
              className="aspect-square w-full object-contain"
            />
            <span className="block text-sm font-semibold">{d[1]}</span>
            <span className="text-xs text-muted-foreground">Quick view</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Dish images are illustrative. Menus rotate and fish depends on the catch.
      </p>
      <dialog
        ref={ref}
        aria-label={dish[1]}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto w-[min(92vw,26rem)] rounded-3xl bg-white p-0 backdrop:bg-black/60"
      >
        <div className="p-5 text-center">
          <img
            src={src(dish[0])}
            alt={`${dish[1]} (illustrative)`}
            className="mx-auto max-h-[55dvh] w-full object-contain"
          />
          <h3 className="font-display text-2xl">{dish[1]}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {dish[2]} · part of the meal package on rotation
          </p>
          <button
            onClick={() => ref.current?.close()}
            className="mt-4 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}
