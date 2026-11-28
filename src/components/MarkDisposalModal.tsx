import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CollectionPoint, Medicine } from '../types/database';

interface MarkDisposalModalProps {
  medicine: Medicine | null;
  collectionPoints: CollectionPoint[];
  onClose: () => void;
  onSubmit: (params: {
    medicineId: string;
    collectionPointId: string | null;
    disposalChannelNote: string;
    notes: string;
    markImmediatelyDisposed: boolean;
  }) => Promise<void>;
}

export function MarkDisposalModal({
  medicine,
  collectionPoints,
  onClose,
  onSubmit,
}: MarkDisposalModalProps) {
  const [collectionPointId, setCollectionPointId] = useState<string>('');
  const [channelNote, setChannelNote] = useState('');
  const [notes, setNotes] = useState('');
  const [markDisposed, setMarkDisposed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setCollectionPointId('');
    setChannelNote('');
    setNotes('');
    setMarkDisposed(false);
    setError(null);
  }, [medicine]);

  if (!medicine) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (markDisposed && !collectionPointId && !channelNote.trim()) {
      setError(
        'Please select a verified collection point or specify the verified local disposal channel you confirmed.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        medicineId: medicine.id,
        collectionPointId: collectionPointId || null,
        disposalChannelNote: channelNote.trim(),
        notes: notes.trim(),
        markImmediatelyDisposed: markDisposed,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update disposal record.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A27]/45 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-lg bg-white border border-[#DCE7DE] rounded-md shadow-sm"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE7DE]">
          <h2 className="text-lg font-semibold text-[#252A27]">
            Responsible Disposal — {medicine.name}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#252A27]/60 hover:bg-[#F8F8F3]"
            aria-label="Close disposal modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-md bg-[#C65B55]/10 border border-[#C65B55]/30 text-sm text-[#9B352F]">
              {error}
            </div>
          )}

          <div className="p-3 rounded-md bg-[#F8F8F3] border border-[#DCE7DE] text-xs text-[#252A27]/80 leading-relaxed">
            Do not flush medicines down sinks or toilets unless specifically instructed by local authorities. Disposal options depend on local availability and municipal regulations.
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] mb-1">
              Verified Collection Point (if listed)
            </label>
            <select
              value={collectionPointId}
              onChange={(e) => setCollectionPointId(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md bg-white focus:outline-none focus:border-[#214E3D]"
            >
              <option value="">
                {collectionPoints.length > 0
                  ? 'Select a verified collection point (optional)'
                  : 'No verified collection points listed yet'}
              </option>
              {collectionPoints.map((cp) => (
                <option key={cp.id} value={cp.id}>
                  {cp.name} — {cp.city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] mb-1">
              Confirmed Disposal Route / Local Authority Note
            </label>
            <input
              type="text"
              value={channelNote}
              onChange={(e) => setChannelNote(e.target.value)}
              placeholder="e.g., Confirmed take-back with local pharmacy"
              className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#252A27] mb-1">
              Disposal Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional reminder or packaging note"
              className="w-full px-3 py-2 text-sm border border-[#DCE7DE] rounded-md focus:outline-none focus:border-[#214E3D]"
            />
          </div>

          <label className="flex items-start gap-2.5 text-sm text-[#252A27] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={markDisposed}
              onChange={(e) => setMarkDisposed(e.target.checked)}
              className="mt-1 rounded border-[#DCE7DE] text-[#214E3D] focus:ring-[#214E3D]"
            />
            <span>
              I confirm this medicine has already been handed over or disposed of through an appropriate verified channel.
            </span>
          </label>

          <div className="pt-3 border-t border-[#DCE7DE] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] hover:bg-[#F8F8F3] whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {submitting
                ? 'Saving...'
                : markDisposed
                  ? 'Confirm Disposed'
                  : 'Mark as Disposal Pending'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
