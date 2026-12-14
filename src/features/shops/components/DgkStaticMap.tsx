import { MapPin } from 'lucide-react';
import type { MapCoordinates } from '../types';

interface DgkStaticMapProps {
  shopName: string;
  coordinates: MapCoordinates;
}

/**
 * Static vector street map of Dera Ghazi Khan highlighting major arteries
 * (Jampur Road, College Road, Quetta Road, Canal) and the selected shop's pin.
 */
export function DgkStaticMap({ shopName, coordinates }: DgkStaticMapProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#EEF2F1]">
      <svg
        viewBox="0 0 600 360"
        role="img"
        aria-label={`Static street map of ${shopName} near ${coordinates.landmark}, Dera Ghazi Khan`}
        className="block h-64 w-full sm:h-72"
      >
        {/* Subtle grid */}
        <defs>
          <pattern
            id="dgk-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#DCE4E2"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="600" height="360" fill="#EFF3F2" />
        <rect width="600" height="360" fill="url(#dgk-grid)" />

        {/* City blocks / parks */}
        <rect x="175" y="88" width="66" height="54" rx="6" fill="#DCE9E2" />
        <text
          x="208"
          y="118"
          textAnchor="middle"
          className="fill-[#0F5257] text-[9px] font-medium"
        >
          Gol Bagh
        </text>

        <rect x="258" y="164" width="48" height="44" rx="4" fill="#E3E8E7" />

        {/* D.G. Khan Canal */}
        <path
          d="M 420 0 C 415 110, 405 220, 445 360"
          fill="none"
          stroke="#9FC6CD"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <text
          x="452"
          y="78"
          className="fill-[#3C6E76] text-[9px] font-medium"
        >
          DG Khan Canal
        </text>

        {/* Major Roads */}
        {/* Quetta Road -> Traffic Chowk -> Indus Highway */}
        <path
          d="M 0 245 Q 160 232 310 215 T 600 185"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
        />
        <path
          d="M 0 245 Q 160 232 310 215 T 600 185"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />

        {/* College Road / Jampur Road North-South */}
        <path
          d="M 245 0 L 252 165 L 310 215 L 365 360"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9"
        />
        <path
          d="M 245 0 L 252 165 L 310 215 L 365 360"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />

        {/* Saddar Bazaar Connector */}
        <path
          d="M 252 165 L 310 175 L 430 145"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6"
        />

        {/* Traffic Chowk Roundabout */}
        <circle
          cx="310"
          cy="215"
          r="11"
          fill="#FFFFFF"
          stroke="#94A3B8"
          strokeWidth="2"
        />
        <circle cx="310" cy="215" r="4" fill="#CBD5E1" />

        {/* Road & Landmark Labels */}
        <text x="64" y="226" className="fill-slate-600 text-[10px] font-medium">
          Quetta Road
        </text>
        <text x="168" y="158" className="fill-slate-600 text-[10px] font-medium">
          College Road
        </text>
        <text x="275" y="182" className="fill-slate-600 text-[10px] font-medium">
          Saddar Bazaar
        </text>
        <text x="325" y="228" className="fill-slate-700 text-[10px] font-semibold">
          Traffic Chowk
        </text>
        <text x="352" y="295" className="fill-slate-600 text-[10px] font-medium">
          Jampur Road
        </text>
        <text x="448" y="136" className="fill-slate-600 text-[10px] font-medium">
          Chowk Churhatta
        </text>

        {/* Active Shop Marker */}
        <g transform={`translate(${coordinates.x}, ${coordinates.y})`}>
          <circle cx="0" cy="0" r="22" fill="#0F5257" fillOpacity="0.14" />
          <circle
            cx="0"
            cy="0"
            r="9"
            fill="#0F5257"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
        </g>
      </svg>

      {/* Clean bottom map bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-900">
          <MapPin className="h-3.5 w-3.5 text-[#0F5257]" aria-hidden="true" />
          {coordinates.landmark}, Dera Ghazi Khan
        </span>
        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
          {coordinates.latLabel} · {coordinates.lngLabel}
        </span>
      </div>
    </div>
  );
}
