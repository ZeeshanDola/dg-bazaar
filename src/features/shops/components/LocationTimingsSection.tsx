import { Clock, Compass, MapPin } from 'lucide-react';
import { ErrorBoundary } from '../../../shared/components/ErrorBoundary';
import type { Shop } from '../types';
import { DgkStaticMap } from './DgkStaticMap';

interface LocationTimingsSectionProps {
  shop: Shop;
}

export function LocationTimingsSection({ shop }: LocationTimingsSectionProps) {
  const daysOfWeek = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const todayName = daysOfWeek[new Date().getDay()];

  return (
    <section aria-labelledby="location-heading" className="space-y-6">
      <div>
        <h2
          id="location-heading"
          className="font-display text-2xl font-semibold tracking-tight text-slate-900"
        >
          Location & Timings
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Street address, neighborhood landmarks, and weekly opening schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Map + Address */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <ErrorBoundary
            sectionName="Map"
            fallbackMessage="Map currently unavailable."
          >
            <DgkStaticMap
              shopName={shop.name}
              coordinates={shop.coordinates}
            />
          </ErrorBoundary>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 text-[#0F5257] shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-slate-500">Full address</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {shop.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Compass
                className="mt-0.5 h-4 w-4 text-[#0F5257] shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-slate-500">Directions</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {shop.directionsHint}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Opening & Closing Hours for Each Day */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <Clock className="h-4 w-4 text-[#0F5257]" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">
              Weekly Opening Hours
            </h3>
          </div>

          <dl className="mt-3 divide-y divide-slate-100">
            {shop.hours.map((entry) => {
              const isToday = entry.day === todayName;

              return (
                <div
                  key={entry.day}
                  className={`flex items-start justify-between gap-4 py-3 text-sm ${
                    isToday ? 'font-semibold text-slate-900' : 'text-slate-600'
                  }`}
                >
                  <dt className="flex items-center gap-2">
                    <span>{entry.day}</span>
                    {isToday && (
                      <span className="text-[11px] font-medium text-[#0F5257]">
                        · Today
                      </span>
                    )}
                  </dt>

                  <dd className="text-right">
                    {entry.isClosed ? (
                      <span className="text-slate-400">Closed</span>
                    ) : (
                      <span className="font-mono text-xs sm:text-sm tabular-nums">
                        {entry.open} – {entry.close}
                      </span>
                    )}
                    {entry.note && (
                      <p className="mt-0.5 text-[11px] font-normal text-slate-500">
                        {entry.note}
                      </p>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
