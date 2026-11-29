import { Database } from 'lucide-react';

export function SupabaseSetupNotice() {
  return (
    <div className="p-5 rounded-md border border-[#D99A35]/40 bg-[#D99A35]/10 dark:bg-[#D99A35]/15 space-y-2.5 text-sm text-[#252A27] dark:text-[#E8EEE9]">
      <div className="flex items-center gap-2 font-semibold text-[#8A5A0C] dark:text-[#F0B85B]">
        <Database className="w-4 h-4 shrink-0" />
        <span>Supabase Configuration Required</span>
      </div>
      <p className="text-xs leading-relaxed text-[#252A27]/80 dark:text-[#A6B2A8]">
        To enable authentication and persistent medicine storage, configure{' '}
        <code className="px-1 py-0.5 rounded bg-white dark:bg-[#151B18] border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] text-[11px]">
          VITE_SUPABASE_URL
        </code>{' '}
        and{' '}
        <code className="px-1 py-0.5 rounded bg-white dark:bg-[#151B18] border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] text-[11px]">
          VITE_SUPABASE_ANON_KEY
        </code>{' '}
        in your environment and execute{' '}
        <code className="px-1 py-0.5 rounded bg-white dark:bg-[#151B18] border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] text-[11px]">
          supabase/schema.sql
        </code>{' '}
        in the Supabase SQL Editor.
      </p>
    </div>
  );
}
