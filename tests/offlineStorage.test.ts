// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { installMockStorage } from './mockStorage';
import { OfflineStorageVault } from '../src/pwa/offlineStorage';

describe('Offline Bookings Storage Vault', () => {
  it('saves, deduplicates, removes, and clears offline booking records', () => {
    const storage = installMockStorage();
    const vault = new OfflineStorageVault(storage);
    vault.savePendingBooking({ id: 'b1', customerName: 'Ananya', serviceName: 'Spa', branchId: 'ind' });
    vault.savePendingBooking({ id: 'b1', customerName: 'Ananya', serviceName: 'Balayage', branchId: 'ind' });
    expect(vault.listPendingBookings().length).toBe(1);
    expect(vault.listPendingBookings()[0].serviceName).toBe('Balayage');
    vault.removePendingBooking('b1');
    expect(vault.listPendingBookings().length).toBe(0);
    vault.savePendingBooking({ id: 'b2', customerName: 'Meera', serviceName: 'Peel', branchId: 'lav' });
    vault.clearAll();
    expect(vault.listPendingBookings().length).toBe(0);
  });
});
