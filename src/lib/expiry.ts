import { ExpiryCategory, Medicine, ReminderPeriod } from '../types/database';

/**
 * Parses a YYYY-MM-DD date string into local midnight to avoid UTC timezone drift.
 */
export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

export function getTodayLocal(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
}

export function getDaysUntilExpiry(expiryDateStr: string): number {
  const expiry = parseLocalDate(expiryDateStr);
  const today = getTodayLocal();
  const diffMs = expiry.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Computes expiry category strictly from the current date.
 * Disposal status never overrides whether a medicine is expired.
 */
export function getExpiryCategory(expiryDateStr: string): ExpiryCategory {
  const days = getDaysUntilExpiry(expiryDateStr);
  if (days < 0) return 'Expired';
  if (days <= 30) return 'Expiring Soon';
  return 'Active';
}

export function formatDaysRemaining(expiryDateStr: string): string {
  const days = getDaysUntilExpiry(expiryDateStr);
  if (days < -1) return `Expired ${Math.abs(days)} days ago`;
  if (days === -1) return 'Expired yesterday';
  if (days === 0) return 'Expires today';
  if (days === 1) return 'Expires tomorrow';
  return `${days} days remaining`;
}

export function formatReadableDate(dateStr: string): string {
  const date = dateStr.includes('T') ? new Date(dateStr) : parseLocalDate(dateStr);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getApplicableReminder(
  medicine: Medicine
): { period: ReminderPeriod; title: string; message: string } | null {
  if (medicine.disposal_status === 'disposed') {
    return null;
  }

  const days = getDaysUntilExpiry(medicine.expiry_date);

  if (days === 0) {
    return {
      period: 'expiry_day',
      title: `${medicine.name} expires today`,
      message: `${medicine.name} (${medicine.quantity} ${medicine.unit}) reaches its expiry date today (${formatReadableDate(medicine.expiry_date)}). Avoid using expired medicine and review responsible disposal options.`,
    };
  }

  if (days === 1) {
    return {
      period: '1_day',
      title: `${medicine.name} expires in 1 day`,
      message: `${medicine.name} expires tomorrow (${formatReadableDate(medicine.expiry_date)}).`,
    };
  }

  if (days >= 2 && days <= 7) {
    return {
      period: '7_days',
      title: `${medicine.name} expires within 7 days`,
      message: `${medicine.name} expires in ${days} days on ${formatReadableDate(medicine.expiry_date)}.`,
    };
  }

  if (days >= 8 && days <= 30) {
    return {
      period: '30_days',
      title: `${medicine.name} expires within 30 days`,
      message: `${medicine.name} expires in ${days} days on ${formatReadableDate(medicine.expiry_date)}.`,
    };
  }

  return null;
}
