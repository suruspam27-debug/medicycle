import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  requiredKeyword?: string;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  requiredKeyword,
  onClose,
  onConfirm,
}: ConfirmModalProps) {
  const [typed, setTyped] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setTyped('');
      setSubmitting(false);
    }
  }, [open]);

  if (!open) return null;

  const canConfirm = !requiredKeyword || typed.trim() === requiredKeyword;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canConfirm || submitting) return;
    setSubmitting(true);
    try {
      await onConfirm();
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A27]/45 dark:bg-[#0D110F]/75 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md bg-white dark:bg-[#202923] border border-[#DCE7DE] dark:border-[#354239] rounded-md shadow-sm"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE7DE] dark:border-[#354239]">
          <h2 className="text-base font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#252A27]/60 dark:text-[#A6B2A8] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40"
            aria-label="Close confirmation dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-sm text-[#252A27]/80 dark:text-[#A6B2A8] leading-relaxed">
            {description}
          </p>

          {requiredKeyword && (
            <div>
              <label className="block text-xs font-medium text-[#252A27]/75 dark:text-[#A6B2A8] mb-1.5">
                Type{' '}
                <span className="font-semibold text-[#9B352F] dark:text-[#F08A84]">
                  {requiredKeyword}
                </span>{' '}
                to confirm
              </label>
              <input
                type="text"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={requiredKeyword}
                autoFocus
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#C65B55]"
              />
            </div>
          )}

          <div className="pt-2 border-t border-[#DCE7DE] dark:border-[#354239] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="px-4 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40 whitespace-nowrap shrink-0"
            >
              {cancelLabel}
            </button>
            <button
              type="submit"
              disabled={!canConfirm || submitting}
              className={`px-4 py-2 text-sm font-medium rounded-md disabled:opacity-50 whitespace-nowrap shrink-0 ${
                destructive
                  ? 'bg-[#C65B55] text-white hover:bg-[#A94943]'
                  : 'bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F]'
              }`}
            >
              {submitting ? 'Processing...' : confirmLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
