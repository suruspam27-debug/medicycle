import { getExpiryCategory } from '../lib/expiry';
import { DisposalStatus } from '../types/database';

interface StatusBadgeProps {
  expiryDate: string;
  disposalStatus?: DisposalStatus;
}

export function ExpiryStatusBadge({ expiryDate }: { expiryDate: string }) {
  const category = getExpiryCategory(expiryDate);

  const styles: Record<typeof category, string> = {
    Active: 'bg-[#DCE7DE] text-[#214E3D] border-[#214E3D]/20',
    'Expiring Soon': 'bg-[#D99A35]/15 text-[#8A5A0C] border-[#D99A35]/40',
    Expired: 'bg-[#C65B55]/15 text-[#9B352F] border-[#C65B55]/40',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border whitespace-nowrap shrink-0 ${styles[category]}`}
    >
      {category}
    </span>
  );
}

export function DisposalStatusBadge({ status }: { status: DisposalStatus }) {
  if (status === 'none') return null;

  if (status === 'disposal_pending') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border bg-[#D99A35]/10 text-[#8A5A0C] border-[#D99A35]/35 whitespace-nowrap shrink-0">
        Disposal Pending
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border bg-[#214E3D]/10 text-[#214E3D] border-[#214E3D]/25 whitespace-nowrap shrink-0">
      Disposed
    </span>
  );
}

export function MedicineStatusGroup({
  expiryDate,
  disposalStatus = 'none',
}: StatusBadgeProps) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <ExpiryStatusBadge expiryDate={expiryDate} />
      <DisposalStatusBadge status={disposalStatus} />
    </div>
  );
}
