import "./style.css";
import { apps, type AppCategory } from "./apps";
import { createAppCard } from "./components/app-card";
import { createSnowfall } from "./components/snowfall";
import { isWinterSeason } from "./season";

function renderApps(): void {
  const grids: Record<AppCategory, HTMLDivElement | null> = {
    bbqs: document.querySelector<HTMLDivElement>("#bbqs-app-grid"),
    community: document.querySelector<HTMLDivElement>("#community-app-grid"),
  };
  apps.forEach((app) => grids[app.category]?.append(createAppCard(app)));
}

renderApps();

if (isWinterSeason(new Date())) {
  document.body.append(createSnowfall());
}
