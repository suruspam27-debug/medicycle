import {
  BellRing,
  CalendarDays,
  Database,
  Lock,
  Recycle,
  Search,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Database,
    title: 'Digital Medicine Inventory',
    description:
      'Add, edit, search, filter, and sort household medicines by expiry date without storing sensitive diagnoses or prescriptions.',
  },
  {
    icon: BellRing,
    title: 'Deduplicated Expiry Reminders',
    description:
      'In-app notifications trigger at 30 days, 7 days, 1 day, and on the expiry date so you stay informed without repeated alerts.',
  },
  {
    icon: CalendarDays,
    title: 'Interactive Expiry Calendar',
    description:
      'Browse medicines across months in a responsive calendar layout showing expiry status indicators at a glance.',
  },
  {
    icon: Recycle,
    title: 'Disposal Tracker & History',
    description:
      'Mark medicines as Disposal Pending, record confirmed disposal channels, and keep a clear log of completed disposals.',
  },
  {
    icon: Search,
    title: 'Verified Collection Directory',
    description:
      'Displays only genuinely verified collection centres with contact details, accepted categories, and verification dates.',
  },
  {
    icon: Lock,
    title: 'Private Account Isolation',
    description:
      'Protected by Supabase Authentication and PostgreSQL Row Level Security so only you can view or edit your records.',
  },
];

export function FeaturesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
          Features
        </h1>
        <p className="text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
          Every feature in MediCycle is focused on helping households track expiry dates accurately and manage disposal responsibly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.title}
              className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3"
            >
              <div className="w-10 h-10 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 text-[#214E3D] dark:text-[#7BAE8D] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                {feat.title}
              </h2>
              <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                {feat.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
