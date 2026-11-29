export function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8">
      <div className="space-y-2 border-b border-[#DCE7DE] dark:border-[#354239] pb-6">
        <h1 className="font-display text-3xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
          Terms and Conditions
        </h1>
        <p className="text-xs text-[#252A27]/60 dark:text-[#A6B2A8]">
          Last updated: November 2026 &middot; Informational terms (not legal advice)
        </p>
      </div>

      <div className="space-y-6 text-sm text-[#252A27]/85 dark:text-[#A6B2A8] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            1. Purpose of MediCycle
          </h2>
          <p>
            MediCycle is a personal digital inventory and expiry tracking platform designed to help users organise household medicines and track responsible disposal routes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            2. Limitation of Medical Advice
          </h2>
          <p>
            MediCycle is not a medical advice, pharmacy, or healthcare diagnostic service. Nothing in the application recommends taking, altering, or discontinuing any medication, and you must never consume expired medicines. Always consult a qualified physician or pharmacist for medical questions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            3. User Responsibilities &amp; Accuracy of Information
          </h2>
          <p>
            You are responsible for keeping your account credentials secure and for accurately entering medicine names, quantities, and expiry dates from physical product packaging. Always verify the printed expiry date and storage instructions on the original packaging before relying on any digital entry.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            4. Limitations of Expiry Reminders
          </h2>
          <p>
            In the current version of MediCycle, reminders are delivered in-app within your authenticated workspace. MediCycle does not guarantee external email or push notification delivery, and you should periodically inspect physical medicine containers directly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            5. Responsible Disposal Limitations
          </h2>
          <p>
            Disposal options and pharmaceutical take-back programmes depend on local availability and applicable municipal or national regulations. MediCycle does not collect or transport medicines itself and cannot guarantee that any specific local pharmacy accepts returned medicines.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            6. Service Availability
          </h2>
          <p>
            MediCycle is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. While we aim for reliable uptime and data persistence, temporary maintenance or network interruptions may occur.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-[#DCE7DE] dark:border-[#354239]">
          <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8]/80">
            These Terms and Conditions are provided for transparency regarding platform usage and do not constitute formal legal advice.
          </p>
        </section>
      </div>
    </div>
  );
}
