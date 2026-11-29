import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Edit3,
  Eye,
  Plus,
  Recycle,
  Search,
  Trash2,
} from 'lucide-react';
import {
  CollectionPoint,
  MEDICINE_CATEGORIES,
  Medicine,
} from '../../types/database';
import { MedicineInput } from '../../hooks/useMedicines';
import {
  formatDaysRemaining,
  formatReadableDate,
  getExpiryCategory,
  parseLocalDate,
} from '../../lib/expiry';
import { MedicineStatusGroup } from '../../components/StatusBadge';
import { MedicineFormModal } from '../../components/MedicineFormModal';
import { MedicineDetailModal } from '../../components/MedicineDetailModal';
import { MarkDisposalModal } from '../../components/MarkDisposalModal';
import { ConfirmModal } from '../../components/ConfirmModal';

interface MedicinesPageProps {
  medicines: Medicine[];
  collectionPoints: CollectionPoint[];
  loading: boolean;
  error: string | null;
  onAdd: (input: MedicineInput) => Promise<Medicine>;
  onUpdate: (id: string, input: MedicineInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onMarkDisposal: (params: {
    medicineId: string;
    collectionPointId: string | null;
    disposalChannelNote: string;
    notes: string;
    markImmediatelyDisposed: boolean;
  }) => Promise<void>;
}

export function MedicinesPage({
  medicines,
  collectionPoints,
  loading,
  error,
  onAdd,
  onUpdate,
  onDelete,
  onMarkDisposal,
}: MedicinesPageProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortAsc, setSortAsc] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);
  const [viewingMed, setViewingMed] = useState<Medicine | null>(null);
  const [disposalMed, setDisposalMed] = useState<Medicine | null>(null);
  const [deletingMed, setDeletingMed] = useState<Medicine | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return medicines
      .filter((med) => {
        const matchesQuery =
          !q ||
          med.name.toLowerCase().includes(q) ||
          med.category.toLowerCase().includes(q) ||
          med.notes.toLowerCase().includes(q);

        const matchesCategory =
          categoryFilter === 'All' || med.category === categoryFilter;

        const expiryCat = getExpiryCategory(med.expiry_date);
        const matchesStatus =
          statusFilter === 'All' ||
          statusFilter === expiryCat ||
          (statusFilter === 'Disposal Pending' &&
            med.disposal_status === 'disposal_pending') ||
          (statusFilter === 'Disposed' && med.disposal_status === 'disposed');

        return matchesQuery && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        const tA = parseLocalDate(a.expiry_date).getTime();
        const tB = parseLocalDate(b.expiry_date).getTime();
        return sortAsc ? tA - tB : tB - tA;
      });
  }, [medicines, search, categoryFilter, statusFilter, sortAsc]);

  const confirmDelete = async () => {
    if (!deletingMed) return;
    setActionError(null);
    setFeedback(null);
    try {
      await onDelete(deletingMed.id);
      setFeedback(`Removed "${deletingMed.name}".`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete medicine.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#252A27] dark:text-[#E8EEE9]">
            My Medicines
          </h1>
          <p className="text-sm text-[#252A27]/70 dark:text-[#A6B2A8]">
            Search, filter, update, and track disposal for medicines at home.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingMed(null);
            setFormOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F] whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Medicine
        </button>
      </div>

      {(error || actionError) && (
        <div className="p-3 rounded-md bg-[#C65B55]/10 dark:bg-[#C65B55]/20 border border-[#C65B55]/30 dark:border-[#C65B55]/45 text-sm text-[#9B352F] dark:text-[#F08A84]">
          {error || actionError}
        </div>
      )}

      {feedback && (
        <div className="p-3 rounded-md bg-[#DCE7DE]/60 dark:bg-[#7BAE8D]/15 border border-[#214E3D]/25 dark:border-[#7BAE8D]/35 text-sm text-[#214E3D] dark:text-[#96C8A7]">
          {feedback}
        </div>
      )}

      {/* Search, Filters & Sort Controls */}
      <div className="p-4 rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#252A27]/50 dark:text-[#A6B2A8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by medicine name, category, or notes..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] placeholder:text-[#252A27]/45 dark:placeholder:text-[#A6B2A8]/60 border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
          >
            <option value="All">All Categories</option>
            {MEDICINE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] border border-[#DCE7DE] dark:border-[#354239] rounded-md focus:outline-none focus:border-[#214E3D] dark:focus:border-[#7BAE8D]"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Expiring Soon">Expiring Soon</option>
            <option value="Expired">Expired</option>
            <option value="Disposal Pending">Disposal Pending</option>
            <option value="Disposed">Disposed</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="button"
            onClick={() => setSortAsc((prev) => !prev)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#151B18] text-[#252A27] dark:text-[#E8EEE9] rounded-md hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40 whitespace-nowrap"
          >
            <ArrowUpDown className="w-4 h-4" />
            {sortAsc ? 'Soonest First' : 'Latest First'}
          </button>
        </div>
      </div>

      {/* Table / Empty State */}
      <div className="rounded-md border border-[#DCE7DE] dark:border-[#354239] bg-white dark:bg-[#202923] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
            Loading medicine records...
          </div>
        ) : medicines.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-base font-medium text-[#252A27] dark:text-[#E8EEE9]">
              No medicines recorded yet
            </p>
            <p className="text-sm text-[#252A27]/65 dark:text-[#A6B2A8] max-w-md mx-auto">
              Add medicines currently stored at home to begin tracking expiry dates and disposal options.
            </p>
            <button
              type="button"
              onClick={() => {
                setEditingMed(null);
                setFormOpen(true);
              }}
              className="px-4 py-2 text-sm font-medium rounded-md bg-[#214E3D] text-[#F8F8F3] hover:bg-[#193C2F] dark:bg-[#7BAE8D] dark:text-[#151B18] dark:hover:bg-[#8DC09F]"
            >
              Add Medicine
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#252A27]/65 dark:text-[#A6B2A8]">
            No medicines match your current search or filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE7DE] dark:border-[#354239] bg-[#F8F8F3] dark:bg-[#1A221D] text-xs font-semibold text-[#252A27]/70 dark:text-[#A6B2A8]">
                  <th className="py-3 px-4">Medicine</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Expiry Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE7DE] dark:divide-[#354239] text-sm">
                {filtered.map((med) => (
                  <tr
                    key={med.id}
                    className="hover:bg-[#F8F8F3]/60 dark:hover:bg-[#151B18]/50"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#252A27] dark:text-[#E8EEE9]">
                        {med.name}
                      </p>
                      <p className="text-xs text-[#252A27]/55 dark:text-[#A6B2A8] tabular-nums">
                        Added {formatReadableDate(med.created_at)}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-[#252A27]/80 dark:text-[#A6B2A8]">
                      {med.category}
                    </td>
                    <td className="py-3.5 px-4 text-[#252A27]/80 dark:text-[#E8EEE9] tabular-nums">
                      {med.quantity} {med.unit}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#252A27] dark:text-[#E8EEE9] tabular-nums">
                        {formatReadableDate(med.expiry_date)}
                      </p>
                      <p className="text-xs text-[#252A27]/60 dark:text-[#A6B2A8] tabular-nums">
                        {formatDaysRemaining(med.expiry_date)}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <MedicineStatusGroup
                        expiryDate={med.expiry_date}
                        disposalStatus={med.disposal_status}
                      />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewingMed(med)}
                          title="View details"
                          className="p-1.5 rounded-md border border-[#DCE7DE] dark:border-[#354239] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40"
                        >
                          <Eye className="w-4 h-4 text-[#252A27]/75 dark:text-[#A6B2A8]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMed(med);
                            setFormOpen(true);
                          }}
                          title="Edit medicine"
                          className="p-1.5 rounded-md border border-[#DCE7DE] dark:border-[#354239] hover:bg-[#F8F8F3] dark:hover:bg-[#354239]/40"
                        >
                          <Edit3 className="w-4 h-4 text-[#252A27]/75 dark:text-[#A6B2A8]" />
                        </button>
                        {med.disposal_status !== 'disposed' && (
                          <button
                            type="button"
                            onClick={() => setDisposalMed(med)}
                            title="Mark for disposal / disposed"
                            className="p-1.5 rounded-md border border-[#DCE7DE] dark:border-[#354239] hover:bg-[#DCE7DE]/50 dark:hover:bg-[#7BAE8D]/15"
                          >
                            <Recycle className="w-4 h-4 text-[#214E3D] dark:text-[#7BAE8D]" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setDeletingMed(med)}
                          title="Delete medicine"
                          className="p-1.5 rounded-md border border-[#DCE7DE] dark:border-[#354239] hover:bg-[#C65B55]/10 dark:hover:bg-[#C65B55]/20"
                        >
                          <Trash2 className="w-4 h-4 text-[#C65B55] dark:text-[#F08A84]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <MedicineFormModal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingMed(null);
        }}
        initialMedicine={editingMed}
        onSubmit={async (input) => {
          setFeedback(null);
          if (editingMed) {
            await onUpdate(editingMed.id, input);
            setFeedback(`Updated "${input.name}".`);
          } else {
            await onAdd(input);
            setFeedback(`Added "${input.name}" to your inventory.`);
          }
        }}
      />

      <MedicineDetailModal
        medicine={viewingMed}
        onClose={() => setViewingMed(null)}
        onEdit={(m) => {
          setEditingMed(m);
          setFormOpen(true);
        }}
        onMarkDisposal={(m) => setDisposalMed(m)}
      />

      <MarkDisposalModal
        medicine={disposalMed}
        collectionPoints={collectionPoints}
        onClose={() => setDisposalMed(null)}
        onSubmit={async (params) => {
          await onMarkDisposal(params);
          setFeedback('Disposal status updated.');
        }}
      />

      <ConfirmModal
        open={deletingMed !== null}
        title="Remove Medicine"
        description={`Remove "${deletingMed?.name ?? ''}" from your medicine inventory? Any linked disposal record or reminder for this item will also be deleted.`}
        confirmLabel="Remove"
        destructive
        onClose={() => setDeletingMed(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
