import { Armchair, Cpu, Shirt, UtensilsCrossed } from 'lucide-react';
import type { ShopCategory } from '../types';

interface ShopVisualProps {
  name: string;
  category: ShopCategory;
  neighborhood: string;
  establishedYear: number;
}

const CATEGORY_ICON: Record<ShopCategory, typeof Shirt> = {
  Clothing: Shirt,
  Food: UtensilsCrossed,
  Electronics: Cpu,
  Household: Armchair,
};

const TONE_MAP: Record<ShopCategory, string> = {
  Clothing: 'from-[#EFF4F4] via-[#F7F8FA] to-[#E5ECEC]',
  Food: 'from-[#FBF6EE] via-[#F9F7F3] to-[#F3EAD8]',
  Electronics: 'from-[#EEF2F6] via-[#F7F8FA] to-[#E2E8F0]',
  Household: 'from-[#EFF5F4] via-[#F8FAF9] to-[#E4EEEC]',
};

/**
 * Custom editorial architectural visual used for shops without photography
 * (keeping within the platform image generation cap while maintaining uniform 4:3 framing).
 */
export function ShopVisual({
  name,
  category,
  neighborhood,
  establishedYear,
}: ShopVisualProps) {
  const Icon = CATEGORY_ICON[category];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${TONE_MAP[category]} p-6`}
    >
      {/* Subtle architectural arch motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 240"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        preserveAspectRatio="none"
      >
        <path
          d="M40 240 V110 C40 50 160 50 160 110 V240"
          fill="none"
          stroke="#0F5257"
          strokeWidth="1.5"
        />
        <path
          d="M160 240 V110 C160 50 280 50 280 110 V240"
          fill="none"
          stroke="#0F5257"
          strokeWidth="1.5"
        />
        <line x1="0" y1="210" x2="320" y2="210" stroke="#0F5257" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-[#0F5257]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Est. {establishedYear}
        </span>
      </div>

      <div className="relative z-10 space-y-1">
        <p className="text-xs font-medium text-[#0F5257]">
          {category} · {neighborhood}
        </p>
        <p className="font-display text-lg font-semibold leading-snug text-slate-900">
          {name}
        </p>
      </div>
    </div>
  );
}
