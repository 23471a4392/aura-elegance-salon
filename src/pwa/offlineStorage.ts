import { safeJsonParse } from '../security/sanitizer';

export interface OfflineBookingRecord {
  id: string;
  customerName: string;
  serviceName: string;
  branchId: string;
  savedAt: string;
}

const OFFLINE_BOOKINGS_KEY = 'aura_offline_bookings_v1';

export class OfflineStorageVault {
  private storage: Storage;

  constructor(storage: Storage = globalThis.localStorage) {
    this.storage = storage;
  }

  listPendingBookings(): OfflineBookingRecord[] {
    return safeJsonParse<OfflineBookingRecord[]>(this.storage.getItem(OFFLINE_BOOKINGS_KEY), []);
  }

  savePendingBooking(record: Omit<OfflineBookingRecord, 'savedAt'>): OfflineBookingRecord[] {
    const current = this.listPendingBookings().filter((b) => b.id !== record.id);
    const updated: OfflineBookingRecord[] = [
      ...current,
      { ...record, savedAt: new Date().toISOString() },
    ];
    this.storage.setItem(OFFLINE_BOOKINGS_KEY, JSON.stringify(updated));
    return updated;
  }

  removePendingBooking(id: string): OfflineBookingRecord[] {
    const updated = this.listPendingBookings().filter((b) => b.id !== id);
    this.storage.setItem(OFFLINE_BOOKINGS_KEY, JSON.stringify(updated));
    return updated;
  }

  clearAll(): void {
    this.storage.removeItem(OFFLINE_BOOKINGS_KEY);
  }
}
