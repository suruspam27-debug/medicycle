import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  MEDICINE_CATEGORIES,
  MEDICINE_UNITS,
  Medicine,
} from '../types/database';
import { MedicineInput } from '../hooks/useMedicines';

interface MedicineFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: MedicineInput) => Promise<void>;
  initialMedicine?: Medicine | null;
}

export function MedicineFormModal({
  open,
  onClose,
  onSubmit,
  initialMedicine,
}: MedicineFormModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>(MEDICINE_CATEGORIES[0]);
  const [expiryDate, setExpiryDate] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState<string>(MEDICINE_UNITS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialMedicine) {
      setName(initialMedicine.name);
      setCategory(initialMedicine.category);
      setExpiryDate(initialMedicine.expiry_date);
      setQuantity(String(initialMedicine.quantity));
      setUnit(initialMedicine.unit);
      setNotes(initialMedicine.notes ?? '');
    } else {
      setName('');
      setCategory(MEDICINE_CATEGORIES[0]);
      setExpiryDate('');
      setQuantity('1');
      setUnit(MEDICINE_UNITS[0]);
      setNotes('');
    }
    setError(null);
  }, [initialMedicine, open]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter a medicine name.');
      return;
    }
    if (!expiryDate) {
      setError('Please select an expiry date.');
      return;
    }
    const parsedQty = Number(quantity);
    if (Number.isNaN(parsedQty) || parsedQty <= 0) {
      setError('Quantity must be greater than zero.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        category,
        expiry_date: expiryDate,
        quantity: parsedQty,
        unit,
        notes: notes.trim(),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save medicine.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A27]/45 dark:bg-[#0D110F]/75 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg bg-white dark:bg-[#202923] border border-[#DCE7DE] dark:border-[#354239] rounded-md shadow-sm"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE7DE] dark:border-[#354239]">
          <h2 className="text-lg font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            {initialMedicine ? 'Edit Medicine' : 'Add Medicine'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#252A27]/60 dark:text-[#A6B2A8] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Medicine Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Paracetamol 500mg"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
              >
                {MEDICINE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
                Expiry Date *
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
                Quantity *
              </label>
              <input
                type="number"
                step="any"
                min="0.01"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
                Unit *
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
              >
                {MEDICINE_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] dark:text-[#E8EEE9] mb-1">
              Optional Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Stored in hallway cabinet (avoid entering personal health history)"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#DCE7DE] dark:border-[#354239]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40 whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {submitting
                ? 'Saving...'
                : initialMedicine
                  ? 'Save Changes'
                  : 'Add Medicine'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
