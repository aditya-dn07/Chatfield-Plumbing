export function DrainagePattern() {
  return <svg className="drainage-pattern" viewBox="0 0 128 52" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 11h118M5 41h118" />{[14, 34, 54, 74, 94, 114].map((x) => <path key={x} d={`M${x} 19v14`} strokeLinecap="round" />)}</svg>;
}

export function TemperatureMarkers() {
  return <div className="temperature-markers"><span>Hot</span><span>Cold</span></div>;
}
