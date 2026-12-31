// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_ATTENDANCE,
  INITIAL_BILLS,
  INITIAL_CLEANING_TASKS,
  INITIAL_FEEDBACK,
  INITIAL_INVENTORY,
  INITIAL_LEAVES,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SERVICES,
  INITIAL_STAFF_REVIEWS,
  INITIAL_USERS,
} from '../src/data/seedData';

describe('seedData relational integrity', () => {
  it('has unique IDs across all core seeded collections', () => {
    const collections = [
      INITIAL_USERS,
      INITIAL_SERVICES,
      INITIAL_PRODUCTS,
      INITIAL_INVENTORY,
      INITIAL_APPOINTMENTS,
      INITIAL_BILLS,
      INITIAL_ATTENDANCE,
      INITIAL_LEAVES,
      INITIAL_FEEDBACK,
      INITIAL_STAFF_REVIEWS,
      INITIAL_CLEANING_TASKS,
      INITIAL_ORDERS,
      INITIAL_NOTIFICATIONS,
    ];
    for (const col of collections) {
      expect(col.length).toBeGreaterThan(0);
      const ids = new Set(col.map((row) => row.id));
      expect(ids.size).toBe(col.length);
    }
  });

  it('maintains valid prices, stock, and user role coverage', () => {
    const roles = new Set(INITIAL_USERS.map((u) => u.role));
    expect(roles.has('customer')).toBe(true);
    expect(roles.has('beautician')).toBe(true);
    expect(roles.has('manager')).toBe(true);

    for (const s of INITIAL_SERVICES) {
      expect(s.price).toBeGreaterThan(0);
      expect(s.durationMinutes).toBeGreaterThan(0);
    }
    for (const p of INITIAL_PRODUCTS) {
      expect(p.price).toBeGreaterThan(0);
      expect(p.stock).toBeGreaterThanOrEqual(0);
    }
  });
});
