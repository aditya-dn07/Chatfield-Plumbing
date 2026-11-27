export function WaterFlow({ idPrefix = "water-flow" }: { idPrefix?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- Reusable SVG stays crisp at every viewport without hydration.
  return <img className="water-flow" src="/decorations/water-flow.svg" data-water-flow={idPrefix} width={1440} height={150} alt="" aria-hidden="true" loading="eager" fetchPriority="low" decoding="async" />;
}
