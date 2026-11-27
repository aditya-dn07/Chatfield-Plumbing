export function WaterFlow({ idPrefix = "water-flow" }: { idPrefix?: string }) {
  return <svg className="water-flow" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${idPrefix}-body`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#008bce" stopOpacity=".72" /><stop offset=".5" stopColor="#9fddf9" stopOpacity=".45" /><stop offset="1" stopColor="#fff" /></linearGradient>
      <linearGradient id={`${idPrefix}-light`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#b4e8ff" stopOpacity=".1" /></linearGradient>
    </defs>
    <path d="M0 67C100 17 138 19 232 54s112 30 215 1 179-49 301-3 228 91 367 64S1323 53 1440 9v141H0Z" fill={`url(#${idPrefix}-body)`} />
    <path d="M0 67C98 18 139 21 232 54s114 27 215 1 180-45 301-3 228 87 367 64S1323 53 1440 9" fill="none" stroke="#fff" strokeWidth="4" />
    <path d="M0 77C95 31 144 27 240 63s114 20 214-7 180-37 297 6 227 83 366 61S1327 63 1440 18" fill="none" stroke="#087bba" strokeWidth="2" opacity=".7" />
    <path d="M0 90C127 46 156 56 255 82s130-5 222-21 163-12 279 30 226 65 373 35 206-56 311-94v118H0Z" fill={`url(#${idPrefix}-light)`} />
    <path d="M0 83C112 40 163 45 255 73s122-3 217-22 167-16 288 25 223 78 369 45 210-58 311-94" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".9" />
    <path d="M0 103C122 80 174 89 270 97s134-13 229-18 167 18 287 50 220 23 357-4 201-57 297-82v107H0Z" fill="#fff" />
    <path d="M0 94C119 62 167 77 267 88s136-12 228-18 174 16 293 50 221 28 353-2 203-59 299-84" fill="none" stroke="#fff" strokeWidth="2.2" />
  </svg>;
}
