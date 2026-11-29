import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ResponsibleDisposalPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#252A27] dark:text-[#E8EEE9] text-balance">
          Responsible Disposal
        </h1>
        <p className="text-base text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
          Knowing when a medicine expires is only half of the cycle. Disposing of unused or expired medicines carefully protects household members and the surrounding environment.
        </p>
      </div>

      <div className="p-6 rounded-md border border-[#D99A35]/40 dark:border-[#D99A35]/45 bg-[#D99A35]/10 dark:bg-[#D99A35]/15 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#8A5A0C] dark:text-[#F0B85B] shrink-0 mt-0.5" />
        <div className="text-sm text-[#252A27]/85 dark:text-[#E8EEE9]/90 space-y-1">
          <p className="font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            Important Safety &amp; Regulatory Notice
          </p>
          <p className="leading-relaxed dark:text-[#A6B2A8]">
            MediCycle does not provide medical advice or recommend taking expired medicines. Collection and disposal programmes vary by city, pharmacy policy, and municipal regulations. Never assume every local pharmacy accepts returned medicines—always confirm with your local pharmacy, healthcare provider, or municipal waste authority first.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3">
          <h2 className="text-lg font-semibold text-[#214E3D] dark:text-[#7BAE8D]">
            Recommended Practices
          </h2>
          <ul className="space-y-2.5 text-sm text-[#252A27]/80 dark:text-[#A6B2A8]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] mt-0.5 shrink-0" />
              <span>Separate expired medicines from active household stock immediately.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] mt-0.5 shrink-0" />
              <span>Ask your local pharmacy or municipal health authority about official medicine take-back programmes.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D] mt-0.5 shrink-0" />
              <span>Keep medicines in their original labelled containers until handover unless instructed otherwise by a verified collection site.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3">
          <h2 className="text-lg font-semibold text-[#9B352F] dark:text-[#F08A84]">
            Practices to Avoid
          </h2>
          <ul className="space-y-2.5 text-sm text-[#252A27]/80 dark:text-[#A6B2A8]">
            <li className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#C65B55] dark:text-[#F08A84] mt-0.5 shrink-0" />
              <span>Do not use or share expired medications.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#C65B55] dark:text-[#F08A84] mt-0.5 shrink-0" />
              <span>Do not pour liquid medicines or flush tablets down sinks, drains, or toilets unless explicitly directed by official local health guidelines.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#C65B55] dark:text-[#F08A84] mt-0.5 shrink-0" />
              <span>Do not discard loose medicines where children, pets, or sanitation workers could encounter them.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="p-6 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3">
        <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
          How MediCycle handles collection points
        </h2>
        <p className="text-sm text-[#252A27]/75 dark:text-[#A6B2A8] leading-relaxed">
          Inside the authenticated workspace, the Collection Points directory displays only locations whose name, address, accepted categories, and contact information have been verified. When no verified collection points are available for an area, MediCycle clearly prompts users to verify disposal rules directly with local pharmacies or municipal authorities rather than showing unverified listings.
        </p>
        <div className="pt-2">
          <Link
            to="/sign-up"
            className="inline-flex px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F]"
          >
            Start Tracking Your Inventory
          </Link>
        </div>
      </div>
    </div>
  );
}
