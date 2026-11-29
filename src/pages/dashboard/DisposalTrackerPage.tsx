import { useState } from 'react';
import { CheckCircle2, Plus, RotateCcw } from 'lucide-react';
import { CollectionPoint, DisposalRecord, Medicine } from '../../types/database';
import { formatReadableDate } from '../../lib/expiry';
import { MedicineStatusGroup } from '../../components/StatusBadge';
import { MarkDisposalModal } from '../../components/MarkDisposalModal';
import { ConfirmModal } from '../../components/ConfirmModal';

interface DisposalTrackerPageProps {
  medicines: Medicine[];
  records: DisposalRecord[];
  collectionPoints: CollectionPoint[];
  loading: boolean;
  onMarkDisposal: (params: {
    medicineId: string;
    collectionPointId: string | null;
    disposalChannelNote: string;
    notes: string;
    markImmediatelyDisposed: boolean;
  }) => Promise<void>;
  onConfirmDisposed: (record: DisposalRecord) => Promise<void>;
  onRevertToInventory: (record: DisposalRecord) => Promise<void>;
}

export function DisposalTrackerPage({
  medicines,
  records,
  collectionPoints,
  loading,
  onMarkDisposal,
  onConfirmDisposed,
  onRevertToInventory,
}: DisposalTrackerPageProps) {
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [confirmingRecord, setConfirmingRecord] = useState<DisposalRecord | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const eligibleMedicines = medicines.filter(
    (m) => m.disposal_status === 'none'
  );
  const pendingRecords = records.filter((r) => r.status === 'pending');
  const completedRecords = records.filter((r) => r.status === 'disposed');

  const executeConfirmDisposed = async (record: DisposalRecord) => {
    setError(null);
    setFeedback(null);
    try {
      await onConfirmDisposed(record);
      setFeedback('Marked as responsibly disposed.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update disposal record.');
    }
  };

  const handleConfirmClick = async (record: DisposalRecord) => {
    if (!record.collection_point_id && !record.disposal_channel_note.trim()) {
      setConfirmingRecord(record);
      return;
    }
    await executeConfirmDisposed(record);
  };

  const handleRevert = async (record: DisposalRecord) => {
    setError(null);
    setFeedback(null);
    try {
      await onRevertToInventory(record);
      setFeedback('Returned item to regular inventory status.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to revert status.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
            Disposal Tracker
          </h1>
          <p className="text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
            Track medicines awaiting disposal and confirm completed handovers through verified local routes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPickerOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Mark Medicine for Disposal
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
          {error}
        </div>
      )}

      {feedback && (
        <div className="p-3 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 border border-[#214E3D]/25 dark:border-[#7BAE8D]/35 text-sm text-[#214E3D] dark:text-[#96C8A7]">
          {feedback}
        </div>
      )}

      {pickerOpen && (
        <div className="p-5 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] space-y-3">
          <h2 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
            Select a medicine from your inventory to mark for disposal
          </h2>
          {eligibleMedicines.length === 0 ? (
            <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8]">
              All currently tracked medicines are already in the disposal tracker, or your inventory is empty.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {eligibleMedicines.map((med) => (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => {
                    setSelectedMed(med);
                    setPickerOpen(false);
                  }}
                  className="p-3 text-left rounded-md border border-[#DCE7DE] dark:border-[#354239] hover:border-[#214E3D] dark:hover:border-[#7BAE8D] bg-[#F8F8F3]/60 dark:bg-[#151B18] space-y-1.5"
                >
                  <p className="text-sm font-medium text-[#252A27] dark:text-[#E8EEE9]">
                    {med.name}
                  </p>
                  <p className="text-xs text-[#252A27]/65 dark:text-[#A6B2A8] tabular-nums">
                    Exp: {formatReadableDate(med.expiry_date)} &middot; {med.quantity}{' '}
                    {med.unit}
                  </p>
                  <MedicineStatusGroup
                    expiryDate={med.expiry_date}
                    disposalStatus={med.disposal_status}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Pending Disposal Section */}
      <div className="rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#DCE7DE] dark:border-[#354239]">
          <h2 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9] tabular-nums">
            Pending Disposal ({pendingRecords.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
            Loading records...
          </div>
        ) : pendingRecords.length === 0 ? (
          <div className="p-6 text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
            No medicines are currently pending disposal.
          </div>
        ) : (
          <div className="divide-y divide-[#DCE7DE] dark:divide-[#354239]">
            {pendingRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                      {rec.medicine?.name || 'Medicine'}
                    </span>
                    {rec.medicine && (
                      <MedicineStatusGroup
                        expiryDate={rec.medicine.expiry_date}
                        disposalStatus={rec.medicine.disposal_status}
                      />
                    )}
                  </div>
                  <p className="text-xs text-[#252A27]/70 dark:text-[#A6B2A8] tabular-nums">
                    Quantity: {rec.medicine?.quantity} {rec.medicine?.unit} &middot;
                    Expiry:{' '}
                    {rec.medicine
                      ? formatReadableDate(rec.medicine.expiry_date)
                      : '—'}{' '}
                    &middot; Marked:{' '}
                    {formatReadableDate(rec.marked_for_disposal_at)}
                  </p>
                  {(rec.collection_point || rec.disposal_channel_note) && (
                    <p className="text-xs text-[#214E3D] dark:text-[#7BAE8D]">
                      Channel:{' '}
                      {rec.collection_point
                        ? `${rec.collection_point.name} (${rec.collection_point.city})`
                        : rec.disposal_channel_note}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleConfirmClick(rec)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] whitespace-nowrap shrink-0"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Confirm Disposed
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRevert(rec)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[#DCE7DE] dark:border-[#354239] text-[#252A27] dark:text-[#E8EEE9] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Return to Inventory
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Disposal History */}
      <div className="rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#DCE7DE] dark:border-[#354239]">
          <h2 className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9] tabular-nums">
            Disposal History ({completedRecords.length})
          </h2>
        </div>

        {completedRecords.length === 0 ? (
          <div className="p-6 text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
            Completed medicine disposals confirmed by you will appear here.
          </div>
        ) : (
          <div className="divide-y divide-[#DCE7DE] dark:divide-[#354239]">
            {completedRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#252A27] dark:text-[#E8EEE9]">
                      {rec.medicine?.name || 'Medicine'}
                    </span>
                    {rec.medicine && (
                      <MedicineStatusGroup
                        expiryDate={rec.medicine.expiry_date}
                        disposalStatus={rec.medicine.disposal_status}
                      />
                    )}
                  </div>
                  <p className="text-xs text-[#252A27]/70 dark:text-[#A6B2A8] tabular-nums">
                    Quantity: {rec.medicine?.quantity} {rec.medicine?.unit} &middot;
                    Confirmed disposed:{' '}
                    {rec.disposed_at ? formatReadableDate(rec.disposed_at) : '—'}
                  </p>
                  {(rec.collection_point || rec.disposal_channel_note) && (
                    <p className="text-xs text-[#252A27]/75 dark:text-[#A6B2A8]">
                      Route:{' '}
                      {rec.collection_point
                        ? `${rec.collection_point.name} — ${rec.collection_point.city}`
                        : rec.disposal_channel_note}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <MarkDisposalModal
        medicine={selectedMed}
        collectionPoints={collectionPoints}
        onClose={() => setSelectedMed(null)}
        onSubmit={async (params) => {
          await onMarkDisposal(params);
          setFeedback('Medicine added to Disposal Tracker.');
        }}
      />

      <ConfirmModal
        open={confirmingRecord !== null}
        title="Confirm Responsible Disposal"
        description={`Confirm that you have handed over or disposed of "${confirmingRecord?.medicine?.name ?? 'this medicine'}" through an appropriate local verified channel?`}
        confirmLabel="Confirm Disposed"
        onClose={() => setConfirmingRecord(null)}
        onConfirm={async () => {
          if (confirmingRecord) {
            await executeConfirmDisposed(confirmingRecord);
          }
        }}
      />
    </div>
  );
}
