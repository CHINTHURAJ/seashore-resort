import { createFileRoute } from "@tanstack/react-router";
import { DishMenu } from "@/components/site/DishMenu";
import { InfoPage } from "@/components/site/InfoPage";
import { routeMeta } from "@/lib/seo";

export const Route = createFileRoute("/dining")({
  head: () =>
    routeMeta(
      "Home-style island meals | Seashore Beach Resort",
      "Rotating breakfast, lunch and dinner menus in the meal package.",
      "/dining",
    ),
  component: () => (
    <InfoPage
      title="Home-style island meals"
      points={[
        "Breakfast: dosa, idli, puttu, poori, idiyappam, appam, upma, bread and butter",
        "Lunch and dinner: steamed rice, chapati, fish curry, chicken curry, Butter Chicken, Paneer Butter Masala, sambar or Dal Curry, mixed vegetable curry",
        "Menus rotate daily and fish depends on the catch. The menu for your dates is confirmed on WhatsApp.",
      ]}
    >
      <DishMenu />
    </InfoPage>
  ),
});
