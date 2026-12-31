import React, { useState } from 'react';
import { Tabs } from '../ui/Tabs';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import { exportToCsvString, triggerCsvDownload } from '../../utils/exportUtils';
import { FileSpreadsheet, Printer, Download, TrendingUp, DollarSign, Calendar, BarChart3 } from 'lucide-react';

export const ReportsCenterView: React.FC = () => {
  const [activeReportTab, setActiveReportTab] = useState<'dsr' | 'gst' | 'payroll' | 'inventory'>('dsr');

  const reportTabs = [
    { id: 'dsr' as const, label: 'Daily Sales Report (DSR)' },
    { id: 'gst' as const, label: 'GST GSTR-1 Tax Ledger' },
    { id: 'payroll' as const, label: 'Staff Commission & Payroll' },
    { id: 'inventory' as const, label: 'Inventory COGS & Valuation' },
  ];

  // Simulated DSR data
  const dsrRows = [
    { branch: 'Indiranagar 100ft Flagship', serviceGross: 148500, retailGross: 32000, discounts: 14500, gstCollected: 29880, netCollected: 195880 },
    { branch: 'Lavelle Road Sanctuary', serviceGross: 122000, retailGross: 24500, discounts: 11000, gstCollected: 24390, netCollected: 159890 },
    { branch: 'Whitefield Prestige Suite', serviceGross: 110000, retailGross: 18000, discounts: 9500, gstCollected: 21330, netCollected: 139830 },
    { branch: 'Koramangala Atelier', serviceGross: 98000, retailGross: 16500, discounts: 8000, gstCollected: 19170, netCollected: 125670 },
    { branch: 'Sadashivanagar Heritage', serviceGross: 105000, retailGross: 22000, discounts: 9000, gstCollected: 21240, netCollected: 139240 },
  ];

  // Simulated GST data
  const gstRows = [
    { sacHsn: 'SAC 999721', description: 'Beauty Treatment Services (Hair, Spa, Skin)', taxableValue: 485000, cgst9: 43650, sgst9: 43650, totalGst: 87300 },
    { sacHsn: 'HSN 3304', description: 'Prestige Skincare Retail Cosmetics', taxableValue: 68000, cgst9: 6120, sgst9: 6120, totalGst: 12240 },
    { sacHsn: 'HSN 3305', description: 'Luxury Haircare Products & Shampoos', taxableValue: 45000, cgst9: 4050, sgst9: 4050, totalGst: 8100 },
    { sacHsn: 'HSN 8516', description: 'Professional Styling Electro-Thermic Tools', taxableValue: 49900, cgst9: 4491, sgst9: 4491, totalGst: 8982 },
  ];

  const handleExport = () => {
    if (activeReportTab === 'dsr') {
      const csv = exportToCsvString(dsrRows, [
        { key: 'branch', header: 'Branch Sanctuary' },
        { key: 'serviceGross', header: 'Service Gross (INR)' },
        { key: 'retailGross', header: 'Retail Gross (INR)' },
        { key: 'discounts', header: 'Discounts (INR)' },
        { key: 'gstCollected', header: 'GST 18% (INR)' },
        { key: 'netCollected', header: 'Net Cash Collected (INR)' },
      ]);
      triggerCsvDownload(csv, `Daily_Sales_Report_${new Date().toISOString().split('T')[0]}`);
    } else if (activeReportTab === 'gst') {
      const csv = exportToCsvString(gstRows, [
        { key: 'sacHsn', header: 'SAC / HSN Code' },
        { key: 'description', header: 'Description' },
        { key: 'taxableValue', header: 'Taxable Turnover (INR)' },
        { key: 'cgst9', header: 'Central GST 9% (INR)' },
        { key: 'sgst9', header: 'State GST 9% (INR)' },
        { key: 'totalGst', header: 'Total GST Liability (INR)' },
      ]);
      triggerCsvDownload(csv, `GST_GSTR1_Ledger_${new Date().toISOString().split('T')[0]}`);
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#F3EDE2]">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#8C2D4A]" />
            Enterprise Financial & Tax Intelligence Reports
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Audit-ready Daily Sales Reports, GST GSTR-1 Ledgers, and Staff Commission Ledgers
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Download className="w-4 h-4 text-emerald-700" />}
            onClick={handleExport}
          >
            Export Active Report (CSV)
          </Button>
        </div>
      </div>

      <Tabs tabs={reportTabs} activeTab={activeReportTab} onChange={setActiveReportTab} />

      {/* DSR TAB */}
      {activeReportTab === 'dsr' && (
        <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs">
          <h4 className="font-serif font-bold text-base text-stone-900">
            Daily Consolidated Multi-Branch Turnover
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
                  <th className="p-3">Sanctuary Branch</th>
                  <th className="p-3 text-right">Service Gross (₹)</th>
                  <th className="p-3 text-right">Retail Gross (₹)</th>
                  <th className="p-3 text-right">Discounts (₹)</th>
                  <th className="p-3 text-right">GST Collected (₹)</th>
                  <th className="p-3 text-right">Net Revenue (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {dsrRows.map((r, i) => (
                  <tr key={i} className="hover:bg-stone-50/60">
                    <td className="p-3 font-bold text-stone-900">{r.branch}</td>
                    <td className="p-3 text-right font-mono">{formatINR(r.serviceGross)}</td>
                    <td className="p-3 text-right font-mono">{formatINR(r.retailGross)}</td>
                    <td className="p-3 text-right font-mono text-rose-600">-{formatINR(r.discounts)}</td>
                    <td className="p-3 text-right font-mono text-stone-600">{formatINR(r.gstCollected)}</td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-700">{formatINR(r.netCollected)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* GST TAB */}
      {activeReportTab === 'gst' && (
        <div className="space-y-4 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs">
          <h4 className="font-serif font-bold text-base text-stone-900">
            Monthly Indian GST Compliance Ledger (Intrastate CGST + SGST 18%)
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#E8DFC8] text-[11px] font-bold text-stone-600 uppercase tracking-wider">
                  <th className="p-3">SAC / HSN Code</th>
                  <th className="p-3">Category Classification</th>
                  <th className="p-3 text-right">Taxable Turnover (₹)</th>
                  <th className="p-3 text-right">CGST 9% (₹)</th>
                  <th className="p-3 text-right">SGST 9% (₹)</th>
                  <th className="p-3 text-right">Total Tax Liability (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE2]">
                {gstRows.map((r, i) => (
                  <tr key={i} className="hover:bg-stone-50/60">
                    <td className="p-3 font-mono font-bold text-[#8C2D4A]">{r.sacHsn}</td>
                    <td className="p-3 text-stone-700">{r.description}</td>
                    <td className="p-3 text-right font-mono font-bold text-stone-900">{formatINR(r.taxableValue)}</td>
                    <td className="p-3 text-right font-mono text-stone-600">{formatINR(r.cgst9)}</td>
                    <td className="p-3 text-right font-mono text-stone-600">{formatINR(r.sgst9)}</td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-700">{formatINR(r.totalGst)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PAYROLL TAB */}
      {activeReportTab === 'payroll' && (
        <div className="p-8 text-center bg-white rounded-2xl border border-[#E8DFC8] text-stone-500 space-y-2">
          <DollarSign className="w-10 h-10 mx-auto text-[#8C2D4A]" />
          <h4 className="font-serif font-bold text-base text-stone-900">
            Automated Staff Payroll & Progressive Commission Slab Ledger
          </h4>
          <p className="max-w-md mx-auto">
            Review detailed payslips, retail incentives, and statutory deductions in the Staff Commission module.
          </p>
        </div>
      )}

      {/* INVENTORY TAB */}
      {activeReportTab === 'inventory' && (
        <div className="p-8 text-center bg-white rounded-2xl border border-[#E8DFC8] text-stone-500 space-y-2">
          <FileSpreadsheet className="w-10 h-10 mx-auto text-[#D4AF37]" />
          <h4 className="font-serif font-bold text-base text-stone-900">
            Cost of Goods Sold (COGS) & Inventory Valuation
          </h4>
          <p className="max-w-md mx-auto">
            Manage reorder thresholds, purchase orders, and stock adjustments in the Inventory Management suite.
          </p>
        </div>
      )}
    </div>
  );
};
