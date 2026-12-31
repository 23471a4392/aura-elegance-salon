import { LUXURY_SALON_SERVICES } from '../data/servicesData';
import { EXPANDED_RETAIL_PRODUCTS } from '../data/productsData';
import { LUXURY_BRANCHES } from '../data/branchesData';

export type SearchEntityKind = 'service' | 'product' | 'branch';

export interface UnifiedSearchEntry {
  id: string;
  kind: SearchEntityKind;
  title: string;
  subtitle: string;
  priceINR?: number;
  category?: string;
}

let CACHED_ENTRIES: UnifiedSearchEntry[] | null = null;
let TOKEN_INDEX: Map<string, Set<number>> | null = null;

function tokenize(text: string): string[] {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
}

function ensureBuilt(): { entries: UnifiedSearchEntry[]; index: Map<string, Set<number>> } {
  if (CACHED_ENTRIES && TOKEN_INDEX) {
    return { entries: CACHED_ENTRIES, index: TOKEN_INDEX };
  }
  const entries: UnifiedSearchEntry[] = [
    ...LUXURY_SALON_SERVICES.map((s) => ({
      id: s.id,
      kind: 'service' as const,
      title: s.name,
      subtitle: s.category,
      priceINR: s.basePriceINR,
      category: s.category,
    })),
    ...EXPANDED_RETAIL_PRODUCTS.map((p) => ({
      id: p.id,
      kind: 'product' as const,
      title: p.name,
      subtitle: `${p.brand} • ${p.category}`,
      priceINR: p.price,
      category: p.category,
    })),
    ...LUXURY_BRANCHES.map((b) => ({
      id: b.id,
      kind: 'branch' as const,
      title: b.name,
      subtitle: `${b.locality}, ${b.city}`,
      category: 'Branch',
    })),
  ];

  const index = new Map<string, Set<number>>();
  entries.forEach((entry, idx) => {
    for (const token of tokenize(`${entry.title} ${entry.subtitle}`)) {
      let bucket = index.get(token);
      if (!bucket) {
        bucket = new Set<number>();
        index.set(token, bucket);
      }
      bucket.add(idx);
    }
  });

  CACHED_ENTRIES = entries;
  TOKEN_INDEX = index;
  return { entries, index };
}

export function searchSalonCatalog(
  query: string,
  options: { kind?: SearchEntityKind; maxPriceINR?: number; limit?: number } = {}
): UnifiedSearchEntry[] {
  const { entries, index } = ensureBuilt();
  const limit = Math.max(1, Math.min(100, options.limit ?? 20));
  const tokens = tokenize(query);

  let candidates: UnifiedSearchEntry[];
  if (tokens.length === 0) {
    candidates = entries;
  } else {
    let hitSet: Set<number> | null = null;
    for (const qTok of tokens) {
      const local = new Set<number>();
      for (const [indexedTok, idSet] of index.entries()) {
        if (indexedTok.startsWith(qTok) || indexedTok.includes(qTok)) {
          for (const idx of idSet) local.add(idx);
        }
      }
      if (hitSet === null) {
        hitSet = local;
      } else {
        const next = new Set<number>();
        for (const id of hitSet) if (local.has(id)) next.add(id);
        hitSet = next;
      }
      if (hitSet.size === 0) break;
    }
    candidates = hitSet ? Array.from(hitSet).map((i) => entries[i]) : [];
  }

  return candidates
    .filter((e) => {
      if (options.kind && e.kind !== options.kind) return false;
      if (options.maxPriceINR !== undefined && e.priceINR !== undefined && e.priceINR > options.maxPriceINR) {
        return false;
      }
      return true;
    })
    .slice(0, limit);
}

export function getSearchIndexStats(): { totalEntries: number; services: number; products: number; branches: number } {
  const { entries } = ensureBuilt();
  return {
    totalEntries: entries.length,
    services: entries.filter((e) => e.kind === 'service').length,
    products: entries.filter((e) => e.kind === 'product').length,
    branches: entries.filter((e) => e.kind === 'branch').length,
  };
}
