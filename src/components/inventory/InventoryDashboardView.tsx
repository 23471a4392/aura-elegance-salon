import React, { useState, useMemo } from 'react';
import { RetailProductDetailed } from '../../data/productsData';
import { SearchBar } from '../ui/SearchBar';
import { DataTable, ColumnDef } from '../ui/DataTable';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Pagination } from '../ui/Pagination';
import { formatINR } from '../../utils/formatters';
import { Package, AlertTriangle, Plus, ShoppingBag, Eye, RefreshCw } from 'lucide-react';

export interface InventoryDashboardViewProps {
  products: RetailProductDetailed[];
  onSelectProduct?: (product: RetailProductDetailed) => void;
  onCreatePO?: () => void;
  onAdjustStock?: (product: RetailProductDetailed) => void;
}

export const InventoryDashboardView: React.FC<InventoryDashboardViewProps> = ({
  products,
  onSelectProduct,
  onCreatePO,
  onAdjustStock,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockStatusFilter, setStockStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        prod.name.toLowerCase().includes(q) ||
        prod.brand.toLowerCase().includes(q) ||
        prod.sku.toLowerCase().includes(q);

      const matchesCat = categoryFilter === 'all' || prod.category === categoryFilter;

      const isLow = prod.stock <= 10 && prod.stock > 0;
      const isOut = prod.stock === 0;
      const matchesStock =
        stockStatusFilter === 'all' ||
        (stockStatusFilter === 'low' && isLow) ||
        (stockStatusFilter === 'out' && isOut) ||
        (stockStatusFilter === 'in_stock' && prod.stock > 10);

      return matchesSearch && matchesCat && matchesStock;
    });
  }, [products, searchQuery, categoryFilter, stockStatusFilter]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  const columns: ColumnDef<RetailProductDetailed>[] = [
    {
      key: 'name',
      header: 'Cosmetic Product & Brand',
      sortable: true,
      render: (prod) => (
        <div className="flex items-center gap-3">
          <img
            src={prod.image}
            alt={prod.name}
            className="w-10 h-10 rounded-xl object-cover border border-[#E8DFC8] shrink-0"
          />
          <div className="min-w-0">
            <strong className="text-stone-900 block truncate hover:text-[#8C2D4A] cursor-pointer">
              {prod.name}
            </strong>
            <span className="text-[10px] text-stone-400">
              {prod.brand} • SKU: <span className="font-mono">{prod.sku}</span>
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (prod) => (
        <span className="capitalize text-xs text-stone-600 font-medium">
          {prod.category.replace(/_/g, ' ')}
        </span>
      ),
    },
    {
      key: 'price',
      header: 'Retail MRP (₹)',
      sortable: true,
      align: 'right',
      render: (prod) => (
        <strong className="text-xs font-mono font-bold text-stone-900">
          {formatINR(prod.price)}
        </strong>
      ),
    },
    {
      key: 'stock',
      header: 'Available Stock',
      sortable: true,
      align: 'center',
      render: (prod) => {
        if (prod.stock === 0) {
          return <Badge variant="danger" size="xs" withDot>Out of Stock</Badge>;
        }
        if (prod.stock <= 10) {
          return <Badge variant="warning" size="xs" withDot>{prod.stock} Left (Low)</Badge>;
        }
        return <Badge variant="success" size="xs" withDot>{prod.stock} In Stock</Badge>;
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (prod) => (
        <div className="flex items-center justify-end gap-1.5">
          {onAdjustStock && (
            <button
              onClick={() => onAdjustStock(prod)}
              className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
              title="Stock Count Audit / Adjustment"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 bg-white rounded-2xl border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Catalog Items</span>
          <p className="font-serif text-lg font-bold text-stone-900">{products.length} Products</p>
        </div>
        <div className="p-3.5 bg-white rounded-2xl border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Low Stock Threshold</span>
          <p className="font-serif text-lg font-bold text-amber-700">
            {products.filter((p) => p.stock <= 10 && p.stock > 0).length} Items
          </p>
        </div>
        <div className="p-3.5 bg-white rounded-2xl border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Out of Stock Alert</span>
          <p className="font-serif text-lg font-bold text-rose-600">
            {products.filter((p) => p.stock === 0).length} Items
          </p>
        </div>
        <div className="p-3.5 bg-white rounded-2xl border border-[#E8DFC8] space-y-1">
          <span className="text-[10px] uppercase font-bold text-stone-400">Total Retail Value</span>
          <p className="font-serif text-lg font-bold text-emerald-700">
            {formatINR(products.reduce((sum, p) => sum + p.price * p.stock, 0))}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#E8DFC8] shadow-xs">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search product name, brand, SKU..."
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs bg-white border border-[#E8DFC8] rounded-xl px-3 py-2 text-stone-800 outline-none"
          >
            <option value="all">All Categories</option>
            <option value="haircare">Hair Care & Serums</option>
            <option value="skincare">Clinical Skin Care</option>
            <option value="styling_tools">Styling Hardware</option>
          </select>

          <select
            value={stockStatusFilter}
            onChange={(e) => setStockStatusFilter(e.target.value)}
            className="text-xs bg-white border border-[#E8DFC8] rounded-xl px-3 py-2 text-stone-800 outline-none"
          >
            <option value="all">All Stock Statuses</option>
            <option value="low">Low Stock Only</option>
            <option value="out">Out of Stock</option>
            <option value="in_stock">Healthy Stock</option>
          </select>

          {onCreatePO && (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={onCreatePO}
            >
              Generate PO
            </Button>
          )}
        </div>
      </div>

      {/* Main Ledger Table */}
      <DataTable
        columns={columns}
        data={paginatedProducts}
        keyExtractor={(p) => p.id}
        onRowClick={onSelectProduct}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredProducts.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newSize) => {
          setItemsPerPage(newSize);
          setCurrentPage(1);
        }}
      />
    </div>
  );
};
