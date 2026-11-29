export function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8">
      <div className="space-y-2 border-b border-[#DCE7DE] dark:border-[#354239] pb-6">
        <h1 className="font-display text-3xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#252A27]/60 dark:text-[#A6B2A8]">
          Last updated: November 2026 &middot; Informational policy (not legal advice)
        </p>
      </div>

      <div className="space-y-6 text-sm text-[#252A27]/85 dark:text-[#A6B2A8] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            1. Information MediCycle Collects
          </h2>
          <p>
            When you create an account, MediCycle collects your email address, an optional display name and city, and the medicine inventory details you enter: medicine name, category, expiry date, quantity, unit, optional storage notes, and disposal tracking records. MediCycle intentionally does not ask for prescriptions, medical diagnoses, or personal health histories.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            2. Why Inventory Information Is Stored
          </h2>
          <p>
            Your medicine inventory and disposal records are stored solely to calculate expiry statuses, generate in-app expiry reminders, display your expiry calendar, and maintain your personal disposal tracker across sessions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            3. How User Accounts Are Managed
          </h2>
          <p>
            Authentication and user session management are handled using Supabase Auth with email and password credentials. Passwords are managed through Supabase authentication and are never stored in plain text by MediCycle.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            4. How Data Is Protected
          </h2>
          <p>
            Database tables storing user profiles, medicines, disposal records, and notifications enforce PostgreSQL Row Level Security (RLS). This ensures that authenticated users can only read, insert, update, or delete records associated with their own user ID. Communications occur over HTTPS/TLS provided by our hosting and database infrastructure.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            5. Third-Party Services Used
          </h2>
          <p>
            MediCycle uses Supabase for authentication and PostgreSQL database storage. We do not sell your personal data or medicine inventory records to third parties, advertisers, or data brokers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            6. Deleting Your Information
          </h2>
          <p>
            You can edit or delete individual medicines at any time from the My Medicines page. You can also permanently delete your account and all associated medicine, disposal, and notification records directly from the Settings page inside your dashboard.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-[#DCE7DE] dark:border-[#354239]">
          <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8]/80">
            This Privacy Policy describes MediCycle’s current technical practices honestly and does not constitute formal legal advice or represent third-party regulatory certifications.
          </p>
        </section>
      </div>
    </div>
  );
}
