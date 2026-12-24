const FLAKE_COUNT = 40;

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createFlake(): HTMLElement {
  // Browsers snap boxes to whole pixels, so a fractional size would not be round.
  const size = Math.round(randomBetween(2, 6));
  const duration = randomBetween(9, 18);

  const flake = document.createElement("div");
  flake.className = "snowfall__flake";
  flake.style.setProperty("--flake-size", `${size}px`);
  flake.style.setProperty("--flake-left", `${randomBetween(0, 100)}%`);
  flake.style.setProperty("--flake-drift", `${randomBetween(-60, 60)}px`);
  flake.style.setProperty("--flake-duration", `${duration}s`);
  // A negative delay starts each flake partway down, so the screen is already full on load.
  flake.style.setProperty("--flake-delay", `${-randomBetween(0, duration)}s`);
  return flake;
}

/** A decorative layer of falling snow, drawn behind the page content. */
export function createSnowfall(): HTMLElement {
  const snowfall = document.createElement("div");
  snowfall.className = "snowfall";
  snowfall.setAttribute("aria-hidden", "true");
  snowfall.append(...Array.from({ length: FLAKE_COUNT }, createFlake));
  return snowfall;
}
