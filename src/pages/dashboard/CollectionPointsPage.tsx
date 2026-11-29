import { useMemo, useState } from 'react';
import { Building2, CheckCircle2, Info, Phone, Search } from 'lucide-react';
import { CollectionPoint } from '../../types/database';
import { formatReadableDate } from '../../lib/expiry';

interface CollectionPointsPageProps {
  collectionPoints: CollectionPoint[];
  loading: boolean;
  error: string | null;
}

export function CollectionPointsPage({
  collectionPoints,
  loading,
  error,
}: CollectionPointsPageProps) {
  const [cityQuery, setCityQuery] = useState('');

  const filtered = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return collectionPoints;
    return collectionPoints.filter(
      (cp) =>
        cp.city.toLowerCase().includes(q) ||
        cp.name.toLowerCase().includes(q) ||
        cp.address.toLowerCase().includes(q)
    );
  }, [collectionPoints, cityQuery]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
          Verified Collection Points
        </h1>
        <p className="text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
          Directory of genuinely verified medicine collection and disposal locations.
        </p>
      </div>

      <div className="p-4 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] flex items-start gap-3 text-xs text-[#252A27]/80 dark:text-[#A6B2A8] leading-relaxed">
        <Info className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] shrink-0 mt-0.5" />
        <p>
          Collection and disposal options depend on local availability and applicable regulations. Not all pharmacies accept expired medicines. Always confirm acceptance policies before travelling to a drop-off location.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="p-8 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] text-center text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
          Checking verified collection points...
        </div>
      ) : collectionPoints.length === 0 ? (
        <div className="p-8 sm:p-10 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-4">
          <div className="w-10 h-10 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 text-[#214E3D] dark:text-[#7BAE8D] flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            No verified collection points are currently available
          </h2>
          <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] max-w-2xl leading-relaxed">
            MediCycle only displays medicine collection centres that have been genuinely verified. Because no verified collection points are currently listed in our directory, please contact your local pharmacy, healthcare provider, or relevant municipal authority to confirm an appropriate medicine disposal route in your area.
          </p>
        </div>
      ) : (
        <>
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#252A27]/50 dark:text-[#A6B2A8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Filter by city, name, or address..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
              No verified collection points match &ldquo;{cityQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((cp) => (
                <div
                  key={cp.id}
                  className="p-5 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                        {cp.name}
                      </h3>
                      <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8]">
                        {cp.address}, {cp.city}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded border bg-[#DCE7DE] text-[#214E3D] border-[#214E3D]/20 dark:bg-[#7BAE8D]/15 dark:text-[#96C8A7] dark:border-[#7BAE8D]/35 shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#252A27]/80 dark:text-[#A6B2A8]">
                    <Phone className="w-3.5 h-3.5 text-[#214E3D] dark:text-[#7BAE8D]" />
                    <span>{cp.contact_info}</span>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium text-[#252A27]/60 dark:text-[#A6B2A8] mb-1">
                      Accepted Categories
                    </p>
                    <p className="text-xs text-[#252A27]/80 dark:text-[#E8EEE9]/90">
                      {cp.accepted_categories.join(' · ')}
                    </p>
                  </div>

                  {cp.last_verified_at && (
                    <p className="text-[11px] text-[#252A27]/55 dark:text-[#A6B2A8]/75 pt-1 border-t border-[#DCE7DE] dark:border-[#354239] tabular-nums">
                      Last verified: {formatReadableDate(cp.last_verified_at)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
