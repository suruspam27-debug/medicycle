import { X } from 'lucide-react';
import { Medicine } from '../types/database';
import { formatDaysRemaining, formatReadableDate } from '../lib/expiry';
import { MedicineStatusGroup } from './StatusBadge';

interface MedicineDetailModalProps {
  medicine: Medicine | null;
  onClose: () => void;
  onEdit: (medicine: Medicine) => void;
  onMarkDisposal: (medicine: Medicine) => void;
}

export function MedicineDetailModal({
  medicine,
  onClose,
  onEdit,
  onMarkDisposal,
}: MedicineDetailModalProps) {
  if (!medicine) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252A27]/45 p-4">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md bg-white border border-[#DCE7DE] rounded-md shadow-sm"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#DCE7DE]">
          <h2 className="text-lg font-semibold text-[#252A27]">{medicine.name}</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#252A27]/60 hover:bg-[#F8F8F3]"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#252A27]/65">Current Status</span>
            <MedicineStatusGroup
              expiryDate={medicine.expiry_date}
              disposalStatus={medicine.disposal_status}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#DCE7DE]">
            <div>
              <p className="text-xs text-[#252A27]/60">Category</p>
              <p className="font-medium mt-0.5">{medicine.category}</p>
            </div>
            <div>
              <p className="text-xs text-[#252A27]/60">Quantity</p>
              <p className="font-medium mt-0.5 tabular-nums">
                {medicine.quantity} {medicine.unit}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252A27]/60">Expiry Date</p>
              <p className="font-medium mt-0.5 tabular-nums">
                {formatReadableDate(medicine.expiry_date)}
              </p>
              <p className="text-xs text-[#252A27]/65">
                {formatDaysRemaining(medicine.expiry_date)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252A27]/60">Date Added</p>
              <p className="font-medium mt-0.5 tabular-nums">
                {formatReadableDate(medicine.created_at)}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-[#252A27]/60 mb-1">Notes</p>
            <p className="text-[#252A27]/85">
              {medicine.notes ? medicine.notes : 'No notes added.'}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#DCE7DE] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(medicine);
            }}
            className="px-3.5 py-2 text-sm font-medium rounded-md border border-[#DCE7DE] hover:bg-[#F8F8F3] whitespace-nowrap shrink-0"
          >
            Edit
          </button>
          {medicine.disposal_status !== 'disposed' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onMarkDisposal(medicine);
              }}
              className="px-3.5 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] whitespace-nowrap shrink-0"
            >
              Manage Disposal
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
