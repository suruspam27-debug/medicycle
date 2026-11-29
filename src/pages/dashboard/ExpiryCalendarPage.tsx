import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Medicine } from '../../types/database';
import { getExpiryCategory, parseLocalDate } from '../../lib/expiry';
import { MedicineStatusGroup } from '../../components/StatusBadge';

interface ExpiryCalendarPageProps {
  medicines: Medicine[];
}

export function ExpiryCalendarPage({ medicines }: ExpiryCalendarPageProps) {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1)
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthLabel = currentMonth.toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOffset = new Date(year, month, 1).getDay();

  const medicinesByDay = useMemo(() => {
    const map = new Map<number, Medicine[]>();
    medicines.forEach((med) => {
      const exp = parseLocalDate(med.expiry_date);
      if (exp.getFullYear() === year && exp.getMonth() === month) {
        const day = exp.getDate();
        const existing = map.get(day) ?? [];
        existing.push(med);
        map.set(day, existing);
      }
    });
    return map;
  }, [medicines, year, month]);

  const monthMedicines = useMemo(() => {
    return medicines
      .filter((med) => {
        const exp = parseLocalDate(med.expiry_date);
        return exp.getFullYear() === year && exp.getMonth() === month;
      })
      .sort(
        (a, b) =>
          parseLocalDate(a.expiry_date).getTime() -
          parseLocalDate(b.expiry_date).getTime()
      );
  }, [medicines, year, month]);

  const goPrevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const goNextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
            Expiry Calendar
          </h1>
          <p className="text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
            Browse upcoming and past medicine expiry dates by month.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-white dark:bg-[#202923] border border-[#DCE7DE] dark:border-[#354239] rounded-md p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={goPrevMonth}
            className="p-1.5 rounded-md text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/50"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 text-sm font-semibold min-w-[140px] text-center text-[#252A27] dark:text-[#E8EEE9]">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            className="p-1.5 rounded-md text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/50"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Desktop / Tablet Grid Calendar */}
      <div className="hidden md:block rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] overflow-hidden">
        <div className="grid grid-cols-7 border-b border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#1A221D]">
          {weekdays.map((wd) => (
            <div
              key={wd}
              className="py-2.5 px-3 text-xs font-semibold text-[#252A27]/70 dark:text-[#A6B2A8] border-r last:border-r-0 border-[#DCE7DE] dark:border-[#354239]"
            >
              {wd}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {Array.from({ length: firstDayOffset }).map((_, idx) => (
            <div
              key={`empty-${idx}`}
              className="min-h-[104px] border-b border-r border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3]/40 dark:bg-[#151B18]/60"
            />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const dayMeds = medicinesByDay.get(day) ?? [];
            const isToday =
              now.getFullYear() === year &&
              now.getMonth() === month &&
              now.getDate() === day;

            return (
              <div
                key={day}
                className={`min-h-[104px] p-2 border-b border-r border-[#DCE7DE] dark:border-[#354239] space-y-1.5 ${
                  isToday
                    ? 'bg-[#DCE7DE]/25 dark:bg-[#7BAE8D]/10'
                    : 'bg-white dark:bg-[#202923]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isToday
                        ? 'px-1.5 py-0.5 rounded bg-[#214E3D] text-[#F8F8F3] dark:bg-[#7BAE8D] dark:text-[#151B18]'
                        : 'text-[#252A27]/75 dark:text-[#A6B2A8]'
                    }`}
                  >
                    {day}
                  </span>
                </div>

                <div className="space-y-1">
                  {dayMeds.map((med) => {
                    const cat = getExpiryCategory(med.expiry_date);
                    const badgeClass =
                      cat === 'Expired'
                        ? 'bg-[#C65B55]/15 text-[#9B352F] border-[#C65B55]/35 dark:bg-[#C65B55]/20 dark:text-[#F08A84] dark:border-[#C65B55]/45'
                        : cat === 'Expiring Soon'
                          ? 'bg-[#D99A35]/15 text-[#8A5A0C] border-[#D99A35]/35 dark:bg-[#D99A35]/20 dark:text-[#F0B85B] dark:border-[#D99A35]/45'
                          : 'bg-[#DCE7DE] text-[#214E3D] border-[#214E3D]/20 dark:bg-[#7BAE8D]/15 dark:text-[#96C8A7] dark:border-[#7BAE8D]/35';

                    return (
                      <div
                        key={med.id}
                        className={`px-1.5 py-1 rounded border text-[11px] font-medium truncate ${badgeClass}`}
                        title={`${med.name} (${cat})`}
                      >
                        {med.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Responsive Timeline List */}
      <div className="rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923]">
        <div className="px-5 py-3.5 border-b border-[#DCE7DE] dark:border-[#354239]">
          <h2 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            Medicines Expiring in {monthLabel}
          </h2>
        </div>

        {monthMedicines.length === 0 ? (
          <div className="p-6 text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
            No medicines scheduled to expire during {monthLabel}.
          </div>
        ) : (
          <div className="divide-y divide-[#DCE7DE] dark:divide-[#354239]">
            {monthMedicines.map((med) => {
              const dayNum = parseLocalDate(med.expiry_date).getDate();
              return (
                <div
                  key={med.id}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] tabular-nums">
                      {dayNum} {monthLabel} — {med.name}
                    </p>
                    <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8] tabular-nums">
                      {med.category} &middot; {med.quantity} {med.unit}
                    </p>
                  </div>
                  <MedicineStatusGroup
                    expiryDate={med.expiry_date}
                    disposalStatus={med.disposal_status}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
