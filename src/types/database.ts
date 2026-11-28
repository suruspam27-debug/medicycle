export type DisposalStatus = 'none' | 'disposal_pending' | 'disposed';

export type ExpiryCategory = 'Active' | 'Expiring Soon' | 'Expired';

export type ReminderPeriod = '30_days' | '7_days' | '1_day' | 'expiry_day';

export interface Profile {
  id: string;
  full_name: string;
  city: string;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Medicine {
  id: string;
  user_id: string;
  name: string;
  category: string;
  expiry_date: string; // YYYY-MM-DD
  quantity: number;
  unit: string;
  notes: string;
  disposal_status: DisposalStatus;
  created_at: string;
  updated_at: string;
}

export interface CollectionPoint {
  id: string;
  name: string;
  address: string;
  city: string;
  contact_info: string;
  accepted_categories: string[];
  is_verified: boolean;
  last_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DisposalRecord {
  id: string;
  user_id: string;
  medicine_id: string;
  collection_point_id: string | null;
  disposal_channel_note: string;
  status: 'pending' | 'disposed';
  marked_for_disposal_at: string;
  disposed_at: string | null;
  notes: string;
  updated_at: string;
  medicine?: Medicine;
  collection_point?: CollectionPoint | null;
}

export interface AppNotification {
  id: string;
  user_id: string;
  medicine_id: string;
  reminder_period: ReminderPeriod;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export const MEDICINE_CATEGORIES = [
  'Pain Relief',
  'Cold, Cough & Allergy',
  'First Aid & Antiseptics',
  'Gastrointestinal',
  'Prescription Medication',
  'Vitamins & Supplements',
  'Topical & Skin Care',
  'Eye, Ear & Nasal',
  'Other',
] as const;

export const MEDICINE_UNITS = [
  'Tablets',
  'Capsules',
  'Strips',
  'Bottles',
  'mL',
  'Tubes',
  'Sachets',
  'Boxes',
  'Drops',
  'Other',
] as const;
