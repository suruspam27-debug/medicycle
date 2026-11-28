import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Package,
  Plus,
  Recycle,
} from 'lucide-react';
import { Medicine } from '../../types/database';
import { MedicineInput } from '../../hooks/useMedicines';
import {
  formatDaysRemaining,
  formatReadableDate,
  getExpiryCategory,
} from '../../lib/expiry';
import { MedicineStatusGroup } from '../../components/StatusBadge';
import { MedicineFormModal } from '../../components/MedicineFormModal';

interface OverviewPageProps {
  medicines: Medicine[];
  loading: boolean;
  onAddMedicine: (input: MedicineInput) => Promise<Medicine>;
}

export function OverviewPage({
  medicines,
  loading,
  onAddMedicine,
}: OverviewPageProps) {
  const [addOpen, setAddOpen] = useState(false);

  // Real calculations strictly derived from Supabase records
  const totalMedicines = medicines.length;
  const activeCount = medicines.filter(
    (m) => getExpiryCategory(m.expiry_date) === 'Active' && m.disposal_status !== 'disposed'
  ).length;
  const expiringSoonList = medicines.filter(
    (m) =>
      getExpiryCategory(m.expiry_date) === 'Expiring Soon' &&
      m.disposal_status !== 'disposed'
  );
  const expiredList = medicines.filter(
    (m) => getExpiryCategory(m.expiry_date) === 'Expired'
  );
  const pendingDisposalCount = medicines.filter(
    (m) => m.disposal_status === 'disposal_pending'
  ).length;
  const disposedCount = medicines.filter(
    (m) => m.disposal_status === 'disposed'
  ).length;

  const alertItems = medicines
    .filter((m) => {
      const cat = getExpiryCategory(m.expiry_date);
      return (cat === 'Expiring Soon' || cat === 'Expired') && m.disposal_status !== 'disposed';
    })
    .slice(0, 5);

  const previewInventory = medicines.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#252A27]">
            Dashboard Overview
          </h1>
          <p className="text-sm text-[#252A27]/70">
            Live summary calculated from your saved medicine inventory.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Medicine
        </button>
      </div>

      {/* 4 Core KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-md border border-[#DCE7DE] bg-white">
          <div className="flex items-center justify-between text-[#252A27]/65 text-xs font-medium">
            <span>Total Medicines</span>
            <Package className="w-4 h-4 text-[#214E3D]" />
          </div>
          <p className="text-2xl font-bold text-[#252A27] mt-2 tabular-nums">
            {loading ? '—' : totalMedicines}
          </p>
          <p className="text-xs text-[#252A27]/60 mt-1">
            All tracked records
          </p>
        </div>

        <div className="p-5 rounded-md border border-[#D99A35]/40 bg-white">
          <div className="flex items-center justify-between text-[#8A5A0C] text-xs font-medium">
            <span>Expiring Soon</span>
            <AlertTriangle className="w-4 h-4 text-[#D99A35]" />
          </div>
          <p className="text-2xl font-bold text-[#252A27] mt-2 tabular-nums">
            {loading ? '—' : expiringSoonList.length}
          </p>
          <p className="text-xs text-[#252A27]/60 mt-1">
            Within the next 30 days
          </p>
        </div>

        <div className="p-5 rounded-md border border-[#C65B55]/40 bg-white">
          <div className="flex items-center justify-between text-[#9B352F] text-xs font-medium">
            <span>Expired Medicines</span>
            <AlertCircle className="w-4 h-4 text-[#C65B55]" />
          </div>
          <p className="text-2xl font-bold text-[#252A27] mt-2 tabular-nums">
            {loading ? '—' : expiredList.length}
          </p>
          <p className="text-xs text-[#252A27]/60 mt-1">
            Expiry date has passed
          </p>
        </div>

        <div className="p-5 rounded-md border border-[#DCE7DE] bg-white">
          <div className="flex items-center justify-between text-[#214E3D] text-xs font-medium">
            <span>Pending Disposal</span>
            <Recycle className="w-4 h-4 text-[#214E3D]" />
          </div>
          <p className="text-2xl font-bold text-[#252A27] mt-2 tabular-nums">
            {loading ? '—' : pendingDisposalCount}
          </p>
          <p className="text-xs text-[#252A27]/60 mt-1">
            Marked for verified disposal
          </p>
        </div>
      </div>

      {/* Expiry Summary */}
      <div className="p-5 rounded-md border border-[#DCE7DE] bg-white space-y-3">
        <h2 className="text-sm font-semibold text-[#252A27]">Expiry Summary</h2>
        {totalMedicines === 0 ? (
          <p className="text-xs text-[#252A27]/65">
            Add medicines to see your expiry breakdown.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded border border-[#DCE7DE] bg-[#F8F8F3]">
              <span className="text-[#252A27]/65">Active (&gt;30 days)</span>
              <p className="text-base font-semibold text-[#214E3D] mt-0.5 tabular-nums">
                {activeCount}
              </p>
            </div>
            <div className="p-3 rounded border border-[#D99A35]/30 bg-[#D99A35]/10">
              <span className="text-[#8A5A0C]">Expiring Soon</span>
              <p className="text-base font-semibold text-[#8A5A0C] mt-0.5 tabular-nums">
                {expiringSoonList.length}
              </p>
            </div>
            <div className="p-3 rounded border border-[#C65B55]/30 bg-[#C65B55]/10">
              <span className="text-[#9B352F]">Expired</span>
              <p className="text-base font-semibold text-[#9B352F] mt-0.5 tabular-nums">
                {expiredList.length}
              </p>
            </div>
            <div className="p-3 rounded border border-[#DCE7DE] bg-white">
              <span className="text-[#252A27]/65">Disposed</span>
              <p className="text-base font-semibold text-[#252A27] mt-0.5 tabular-nums">
                {disposedCount}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Upcoming Expiry Alerts & Inventory Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-md border border-[#DCE7DE] bg-white flex flex-col">
          <div className="px-5 py-4 border-b border-[#DCE7DE] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#252A27]">
              Upcoming &amp; Expired Alerts
            </h2>
            <Link
              to="/dashboard/calendar"
              className="text-xs font-medium text-[#214E3D] hover:underline"
            >
              View Calendar
            </Link>
          </div>

          <div className="divide-y divide-[#DCE7DE] flex-1">
            {loading ? (
              <div className="p-6 text-xs text-[#252A27]/60">Loading alerts...</div>
            ) : alertItems.length === 0 ? (
              <div className="p-6 text-xs text-[#252A27]/65">
                No medicines currently expiring within 30 days or expired.
              </div>
            ) : (
              alertItems.map((med) => (
                <div
                  key={med.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#252A27] truncate">
                      {med.name}
                    </p>
                    <p className="text-xs text-[#252A27]/65 tabular-nums">
                      {formatReadableDate(med.expiry_date)} &middot;{' '}
                      {formatDaysRemaining(med.expiry_date)}
                    </p>
                  </div>
                  <MedicineStatusGroup
                    expiryDate={med.expiry_date}
                    disposalStatus={med.disposal_status}
                  />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-md border border-[#DCE7DE] bg-white flex flex-col">
          <div className="px-5 py-4 border-b border-[#DCE7DE] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#252A27]">
              Medicine Inventory Preview
            </h2>
            <Link
              to="/dashboard/medicines"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#214E3D] hover:underline"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#DCE7DE] flex-1">
            {loading ? (
              <div className="p-6 text-xs text-[#252A27]/60">
                Loading medicines...
              </div>
            ) : previewInventory.length === 0 ? (
              <div className="p-6 text-center space-y-3">
                <p className="text-sm text-[#252A27]/70">
                  Your medicine inventory is currently empty.
                </p>
                <button
                  type="button"
                  onClick={() => setAddOpen(true)}
                  className="px-4 py-2 text-xs font-medium rounded-md bg-[#214E3D] text-[#F8F8F3]"
                >
                  Add Your First Medicine
                </button>
              </div>
            ) : (
              previewInventory.map((med) => (
                <div
                  key={med.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#252A27] truncate">
                      {med.name}
                    </p>
                    <p className="text-xs text-[#252A27]/65 tabular-nums">
                      {med.category} &middot; {med.quantity} {med.unit}
                    </p>
                  </div>
                  <MedicineStatusGroup
                    expiryDate={med.expiry_date}
                    disposalStatus={med.disposal_status}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <MedicineFormModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={async (input) => {
          await onAddMedicine(input);
        }}
      />
    </div>
  );
}
