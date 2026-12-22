import { Coffee, MapPin, Truck } from "lucide-react";

export function TrackingIllustration() {
  return (
    <figure className="relative overflow-hidden rounded-3xl bg-sand">
      <svg viewBox="0 0 600 360" role="img" aria-label="Demo delivery route illustration, not a live map" className="block w-full text-card">
        <rect width="600" height="360" fill="var(--sand)" />
        <g fill="var(--sand-deep)" stroke="var(--card)" strokeWidth="9" transform="rotate(-9 300 180)">
          {[0, 1, 2, 3, 4, 5].map((column) =>
            [0, 1, 2, 3].map((row) => (
              <rect key={`${column}-${row}`} x={column * 110 - 30} y={row * 100 - 30} width="110" height="100" rx="6" />
            )),
          )}
        </g>
        <path d="M-20 310 L620 20 M20 -20 L550 400" stroke="var(--card)" strokeWidth="15" />
        <path d="M155 267 L393 231 L373 128 L270 143 L257 73" fill="none" stroke="var(--orange)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="9 9" />
        <path className="cafe-route-draw" pathLength="1" d="M155 267 L393 231 L373 128" fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="155" cy="267" r="12" fill="var(--primary)" stroke="var(--card)" strokeWidth="4" />
        <circle cx="257" cy="73" r="12" fill="var(--orange)" stroke="var(--card)" strokeWidth="4" />
        <circle cx="305" cy="244" r="22" fill="var(--card)" />
        <foreignObject x="292" y="231" width="26" height="26"><Truck className="size-6 text-primary" aria-hidden /></foreignObject>
      </svg>
      <span className="absolute top-4 left-4 rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-primary shadow-soft">Illustration · not live</span>
      <figcaption className="flex items-center justify-between gap-3 bg-card px-5 py-4 text-xs font-medium text-primary">
        <span className="flex items-center gap-2"><Coffee className="size-4" aria-hidden />Brew &amp; Co</span>
        <span className="flex items-center gap-2"><MapPin className="size-4 text-orange" aria-hidden />Your office</span>
      </figcaption>
    </figure>
  );
}