import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Calendar, ClipboardPlus, Recycle } from 'lucide-react';

export function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Create your private inventory',
      description:
        'Register with your email and password. Add each medicine stored at home using only practical inventory details: medicine name, category, quantity, unit, expiry date, and optional storage notes.',
      icon: ClipboardPlus,
    },
    {
      number: '02',
      title: 'Automatic expiry status calculation',
      description:
        'MediCycle compares each expiry date against today’s date automatically. Items are grouped into Active (more than 30 days left), Expiring Soon (within 30 days), and Expired (past expiry date).',
      icon: Calendar,
    },
    {
      number: '03',
      title: 'In-app expiry reminders',
      description:
        'When a medicine enters the 30-day, 7-day, 1-day, or same-day expiry window, an in-app notification is created in your workspace notification centre without duplicate alerts.',
      icon: Bell,
    },
    {
      number: '04',
      title: 'Responsible disposal tracking',
      description:
        'Move expired or unwanted items into the Disposal Tracker as Disposal Pending. Consult verified collection points or your local pharmacist/municipality, then confirm disposal once completed.',
      icon: Recycle,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
          How MediCycle Works
        </h1>
        <p className="text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
          A straightforward workflow built around accuracy, household privacy, and responsible medicine disposal awareness.
        </p>
      </div>

      <div className="space-y-6">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="p-6 sm:p-8 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded border border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#151B18] text-[#214E3D] dark:text-[#7BAE8D] tabular-nums">
                  Step {step.number}
                </span>
                <Icon className="w-5 h-5 text-[#214E3D] dark:text-[#7BAE8D]" />
              </div>
              <div className="md:col-span-9 space-y-2">
                <h2 className="text-xl font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                  {step.title}
                </h2>
                <p className="text-sm sm:text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4">
        <Link
          to="/sign-up"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] whitespace-nowrap shrink-0"
        >
          Create Your Account
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
