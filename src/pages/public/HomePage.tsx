import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function HomePage() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wide text-[#214E3D] dark:text-[#7BAE8D]">
              Home Medicine Inventory &amp; Disposal Platform
            </p>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#252A27] dark:text-[#E8EEE9] leading-[1.12] text-balance">
              Your medicines deserve a better cycle.
            </h1>

            <p className="text-base sm:text-lg text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed max-w-xl">
              Keep track of the medicines at home, stay ahead of expiry dates, and make responsible disposal easier.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={user ? '/dashboard' : '/sign-up'}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] transition-colors whitespace-nowrap shrink-0"
              >
                Start Managing Medicines
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center px-5 py-3 text-sm font-medium rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#DCE7DE]/40 dark:hover:bg-[#354239]/40 transition-colors whitespace-nowrap shrink-0"
              >
                How It Works
              </Link>
            </div>
          </div>

          {/* Realistic Product Interface Preview */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-[#202923] border border-[#DCE7DE] dark:border-[#354239] rounded-md shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#1A221D] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                  MediCycle Workspace — Interface Preview
                </span>
                <span className="text-[11px] text-[#252A27]/60 dark:text-[#A6B2A8]">
                  Sample view
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18]">
                    <p className="text-[11px] text-[#252A27]/65 dark:text-[#A6B2A8]">
                      Tracked Items
                    </p>
                    <p className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9] mt-0.5 tabular-nums">
                      3
                    </p>
                  </div>
                  <div className="p-3 rounded-md border border-[#D99A35]/35 dark:border-[#D99A35]/45 bg-[#D99A35]/10 dark:bg-[#D99A35]/15">
                    <p className="text-[11px] text-[#8A5A0C] dark:text-[#F0B85B]">
                      Expiring Soon
                    </p>
                    <p className="text-lg font-semibold text-[#8A5A0C] dark:text-[#F0B85B] mt-0.5 tabular-nums">
                      1
                    </p>
                  </div>
                  <div className="p-3 rounded-md border border-[#C65B55]/35 dark:border-[#C65B55]/45 bg-[#C65B55]/10 dark:bg-[#C65B55]/15">
                    <p className="text-[11px] text-[#9B352F] dark:text-[#F08A84]">
                      Expired
                    </p>
                    <p className="text-lg font-semibold text-[#9B352F] dark:text-[#F08A84] mt-0.5 tabular-nums">
                      1
                    </p>
                  </div>
                </div>

                <div className="border border-[#DCE7DE] dark:border-[#354239] rounded-md divide-y divide-[#DCE7DE] dark:divide-[#354239]">
                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                        Paracetamol 500mg
                      </p>
                      <p className="text-[#252A27]/60 dark:text-[#A6B2A8]">
                        Pain Relief &middot; 12 Tablets
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded border bg-[#DCE7DE] text-[#214E3D] border-[#214E3D]/20 dark:bg-[#7BAE8D]/15 dark:text-[#96C8A7] dark:border-[#7BAE8D]/35 font-medium whitespace-nowrap shrink-0">
                      Active
                    </span>
                  </div>

                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                        Cetirizine 10mg
                      </p>
                      <p className="text-[#252A27]/60 dark:text-[#A6B2A8]">
                        Cold &amp; Allergy &middot; 10 Tablets
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded border bg-[#D99A35]/15 text-[#8A5A0C] border-[#D99A35]/40 dark:bg-[#D99A35]/20 dark:text-[#F0B85B] dark:border-[#D99A35]/45 font-medium whitespace-nowrap shrink-0">
                      Expiring Soon
                    </span>
                  </div>

                  <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                        Cough Syrup
                      </p>
                      <p className="text-[#252A27]/60 dark:text-[#A6B2A8]">
                        Cold &amp; Allergy &middot; 1 Bottle
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded border bg-[#C65B55]/15 text-[#9B352F] border-[#C65B55]/40 dark:bg-[#C65B55]/20 dark:text-[#F08A84] dark:border-[#C65B55]/45 font-medium whitespace-nowrap">
                        Expired
                      </span>
                      <span className="px-2 py-0.5 rounded border bg-[#D99A35]/10 text-[#8A5A0C] border-[#D99A35]/35 dark:bg-[#D99A35]/15 dark:text-[#F0B85B] dark:border-[#D99A35]/40 font-medium whitespace-nowrap">
                        Disposal Pending
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Main Steps */}
      <section className="border-y border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
              Three practical steps for home medicine care
            </h2>
            <p className="text-sm sm:text-base text-[#252A27]/70 dark:text-[#A6B2A8] mt-2">
              Designed to keep household medicine cabinets organised without collecting unnecessary personal health data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18] space-y-3">
              <span className="inline-block text-xs font-semibold text-[#214E3D] dark:text-[#7BAE8D] tabular-nums">
                01. Record Inventory
              </span>
              <h3 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Add your medicines.
              </h3>
              <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                Record medicine names, categories, quantities, and expiry dates in one clean digital inventory—without uploading prescriptions or medical histories.
              </p>
            </div>

            <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18] space-y-3">
              <span className="inline-block text-xs font-semibold text-[#214E3D] dark:text-[#7BAE8D] tabular-nums">
                02. Stay Informed
              </span>
              <h3 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Track expiry dates.
              </h3>
              <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                View automatic Active, Expiring Soon, and Expired statuses along with a monthly expiry calendar and in-app reminders at 30, 7, 1, and 0 days.
              </p>
            </div>

            <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18] space-y-3">
              <span className="inline-block text-xs font-semibold text-[#214E3D] dark:text-[#7BAE8D] tabular-nums">
                03. Safe Handover
              </span>
              <h3 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Find responsible disposal options.
              </h3>
              <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                Separate expired or unwanted items for disposal, review verified collection points when listed, and confirm safe handover through local approved channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Expiry Management Matters */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
              Why medicine expiry management matters
            </h2>
            <p className="text-sm sm:text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
              Medicines stored in drawers, cupboards, and travel kits are easy to forget. Without visibility, households often buy duplicates of items they already have, discover medicines only after they have expired, or feel unsure about what to do with leftover packs.
            </p>
            <p className="text-sm sm:text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
              Keeping an accurate expiry log reduces accidental use of expired items and encourages timely review before a product goes out of date.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-2">
              <CalendarClock className="w-5 h-5 text-[#214E3D] dark:text-[#7BAE8D]" />
              <h3 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Early visibility
              </h3>
              <p className="text-xs text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                Notice medicines approaching their expiry date 30 days in advance rather than after the date has passed.
              </p>
            </div>

            <div className="p-5 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-2">
              <ClipboardList className="w-5 h-5 text-[#214E3D] dark:text-[#7BAE8D]" />
              <h3 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Less household clutter
              </h3>
              <p className="text-xs text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                Check what is already in your home cabinet before purchasing routine over-the-counter items.
              </p>
            </div>

            <div className="p-5 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-2">
              <Bell className="w-5 h-5 text-[#214E3D] dark:text-[#7BAE8D]" />
              <h3 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Structured reminders
              </h3>
              <p className="text-xs text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                In-app alerts notify you across clear milestones without cluttering your inbox.
              </p>
            </div>

            <div className="p-5 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-2">
              <ShieldAlert className="w-5 h-5 text-[#C65B55] dark:text-[#F08A84]" />
              <h3 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                Clear expired separation
              </h3>
              <p className="text-xs text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                Expired status remains visible even when a medicine is moved to the disposal tracker.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MediCycle's Approach to Responsible Disposal */}
      <section className="border-t border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
                Our approach to responsible disposal
              </h2>
              <p className="text-sm sm:text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                Flushing leftover medicines down sinks or discarding them loosely in household waste can introduce active pharmaceutical ingredients into water and soil systems. At the same time, take-back availability varies widely by city and country.
              </p>
              <p className="text-sm sm:text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                MediCycle only lists collection points that have been verified, never assumes every pharmacy accepts returned medicines, and clearly advises users to confirm local municipal or healthcare authority guidelines.
              </p>
              <Link
                to="/responsible-disposal"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#214E3D] dark:text-[#7BAE8D] hover:underline"
              >
                Read our Responsible Disposal guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-5 p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18] space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] mt-0.5 shrink-0" />
                <p className="text-sm text-[#252A27]/80 dark:text-[#A6B2A8]">
                  Tracks medicines marked as Disposal Pending separately from active stock.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] mt-0.5 shrink-0" />
                <p className="text-sm text-[#252A27]/80 dark:text-[#A6B2A8]">
                  Records disposal completion only when you confirm handover via a verified channel.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] mt-0.5 shrink-0" />
                <p className="text-sm text-[#252A27]/80 dark:text-[#A6B2A8]">
                  Displays only verified collection locations with last verification dates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="p-8 sm:p-12 rounded-md border border-[#214E3D]/20 dark:border-[#354239] bg-[#214E3D] dark:bg-[#202923] text-[#F8F8F3] dark:text-[#E8EEE9] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-balance">
              Organise your home medicine shelf today.
            </h2>
            <p className="text-sm sm:text-base text-[#F8F8F3]/80 dark:text-[#A6B2A8]">
              Create a free personal account to catalogue your medicines, view upcoming expiry dates, and track responsible disposal.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={user ? '/dashboard' : '/sign-up'}
              className="px-5 py-3 text-sm font-medium rounded-md bg-[#F8F8F3] text-[#214E3D] hover:bg-[#DCE7DE] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] transition-colors whitespace-nowrap shrink-0"
            >
              {user ? 'Go to Dashboard' : 'Start Managing Medicines'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
