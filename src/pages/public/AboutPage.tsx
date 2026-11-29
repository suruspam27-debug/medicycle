export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8">
      <div className="space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
          About MediCycle
        </h1>
        <p className="text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
          MediCycle is an early-stage healthcare sustainability platform built to address an everyday household blind spot: tracking the shelf life of medicines kept at home and encouraging responsible disposal once they expire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            The Problem
          </h2>
          <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
            In many households, medicines are purchased for short-term illnesses or kept in first-aid kits and forgotten over months or years. Expiry dates go unnoticed, leading to unnecessary wastage, confusion over what is still valid, and improper disposal in household bins or drains.
          </p>
        </div>

        <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            Our Principles
          </h2>
          <ul className="space-y-2 text-sm text-[#252A27]/75 dark:text-[#A6B2A8]">
            <li>&bull; Minimal data collection—no diagnoses, prescriptions, or health histories.</li>
            <li>&bull; Honest expiry status calculation that never hides expired states.</li>
            <li>&bull; Verified-only disposal directory with transparent local guidance.</li>
            <li>&bull; Clear boundaries: an inventory tool, never a replacement for medical care.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
