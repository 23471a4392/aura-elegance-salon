import { DetailedPOSInvoice } from '../types/billing';
import { escapeHtml, sanitizeCsvCell } from '../security/sanitizer';
import { formatINR } from './formatters';

/**
 * Converts an array of objects into standard RFC-4180 CSV string format
 * with formula-injection protection for spreadsheet exports.
 */
export function exportToCsvString<T extends Record<string, any>>(
  data: T[],
  columns: { key: keyof T; header: string }[]
): string {
  if (!data || data.length === 0) return '';

  const headers = columns
    .map((col) => `"${sanitizeCsvCell(col.header).replace(/"/g, '""')}"`)
    .join(',');
  const rows = data.map((row) =>
    columns
      .map((col) => {
        const val = row[col.key];
        if (val === null || val === undefined) return '""';
        const strVal = sanitizeCsvCell(val).replace(/"/g, '""');
        return `"${strVal}"`;
      })
      .join(',')
  );

  return [headers, ...rows].join('\r\n');
}

/**
 * Triggers a client-side file download for CSV content in browser.
 */
export function triggerCsvDownload(csvContent: string, fileName: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', fileName.endsWith('.csv') ? fileName : `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates an executive print-ready HTML page for POS Invoices and triggers browser print dialogue.
 */
export function printInvoiceDocument(invoice: DetailedPOSInvoice): void {
  const printWindow = window.open('', '_blank', 'width=800,height=900');
  if (!printWindow) {
    alert('Please allow pop-ups in your browser to print the invoice.');
    return;
  }

  const itemsHtml = invoice.lineItems
    .map(
      (item, idx) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #E8DFC8; text-align: center;">${idx + 1}</td>
        <td style="padding: 8px; border-bottom: 1px solid #E8DFC8;">
          <strong>${escapeHtml(item.name)}</strong><br/>
          <span style="font-size: 11px; color: #78716c;">SAC/HSN: ${escapeHtml(item.hsnOrSacCode || '999721')} ${item.servicedBySpecialistName ? `| Specialist: ${escapeHtml(item.servicedBySpecialistName)}` : ''}</span>
        </td>
        <td style="padding: 8px; border-bottom: 1px solid #E8DFC8; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #E8DFC8; text-align: right;">${formatINR(item.unitPriceINR)}</td>
        <td style="padding: 8px; border-bottom: 1px solid #E8DFC8; text-align: right;">${formatINR(item.discountAmountINR)}</td>
        <td style="padding: 8px; border-bottom: 1px solid #E8DFC8; text-align: right;">${formatINR(item.totalLineAmountINR)}</td>
      </tr>
    `
    )
    .join('');

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Tax Invoice - ${escapeHtml(invoice.invoiceNumber)}</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1c1917; padding: 40px; margin: 0; background: #fff; }
          .header { border-bottom: 2px solid #8C2D4A; padding-bottom: 20px; margin-bottom: 25px; display: flex; justify-content: space-between; }
          .title { font-size: 24px; font-weight: bold; color: #8C2D4A; letter-spacing: 1px; }
          .subtitle { font-size: 13px; color: #78716c; margin-top: 4px; }
          .grid { display: flex; justify-content: space-between; margin-bottom: 25px; }
          .box { width: 48%; font-size: 12px; line-height: 1.6; }
          .box h4 { margin: 0 0 8px 0; color: #8C2D4A; font-size: 13px; text-transform: uppercase; border-bottom: 1px solid #f2e8dc; padding-bottom: 4px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12px; }
          th { background: #faf7f2; color: #1c1917; font-weight: bold; padding: 10px 8px; border-bottom: 2px solid #E8DFC8; text-align: left; }
          .totals { margin-left: auto; width: 350px; font-size: 12px; }
          .totals-row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #f5ede2; }
          .grand-total { font-size: 16px; font-weight: bold; color: #8C2D4A; border-top: 2px solid #8C2D4A; margin-top: 8px; padding-top: 8px; }
          .footer { margin-top: 40px; padding-top: 15px; border-top: 1px solid #E8DFC8; text-align: center; font-size: 11px; color: #a8a29e; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">AURA ELEGANCE</div>
            <div class="subtitle">Luxury Beauty Parlour & Aesthetic Wellness Clinic</div>
            <div class="subtitle">Branch: ${escapeHtml(invoice.branchName)} | GSTIN: ${escapeHtml(invoice.branchGstin)}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 18px; font-weight: bold; color: #1c1917;">TAX INVOICE</div>
            <div style="font-size: 12px; color: #78716c;">Invoice No: <strong>${escapeHtml(invoice.invoiceNumber)}</strong></div>
            <div style="font-size: 12px; color: #78716c;">Date: ${escapeHtml(invoice.createdAt)}</div>
            <div style="font-size: 12px; color: #10b981; font-weight: bold;">Status: ${escapeHtml(invoice.status.toUpperCase())}</div>
          </div>
        </div>

        <div class="grid">
          <div class="box">
            <h4>Billed To (Customer Details)</h4>
            <strong>${escapeHtml(invoice.customerName)}</strong><br/>
            Phone: ${escapeHtml(invoice.customerPhone)}<br/>
            ${invoice.customerEmail ? `Email: ${escapeHtml(invoice.customerEmail)}<br/>` : ''}
            ${invoice.customerGstin ? `Client GSTIN: ${escapeHtml(invoice.customerGstin)}<br/>` : ''}
            Cashier: ${escapeHtml(invoice.cashierStaffName)}
          </div>
          <div class="box">
            <h4>Salon Location & Facility</h4>
            ${escapeHtml(invoice.branchAddress)}<br/>
            Bengaluru, Karnataka, India<br/>
            Phone: +91 80 4122 8900 | contact@auraelegance.com<br/>
            SAC Code: 999721 (Beauty Services) | HSN: 3304 (Cosmetics)
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 30px; text-align: center;">#</th>
              <th>Description of Treatment / Product</th>
              <th style="width: 40px; text-align: center;">Qty</th>
              <th style="width: 90px; text-align: right;">Rate (₹)</th>
              <th style="width: 80px; text-align: right;">Disc (₹)</th>
              <th style="width: 90px; text-align: right;">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div class="totals">
          <div class="totals-row">
            <span>Subtotal Gross:</span>
            <span>${formatINR(invoice.subtotalGrossINR)}</span>
          </div>
          ${
            invoice.couponDiscountINR > 0
              ? `<div class="totals-row" style="color: #10b981;"><span>Coupon Discount (${invoice.couponCodeApplied}):</span><span>-${formatINR(invoice.couponDiscountINR)}</span></div>`
              : ''
          }
          ${
            invoice.membershipDiscountINR > 0
              ? `<div class="totals-row" style="color: #10b981;"><span>Membership Privilege Discount:</span><span>-${formatINR(invoice.membershipDiscountINR)}</span></div>`
              : ''
          }
          ${
            invoice.loyaltyPointsDiscountINR > 0
              ? `<div class="totals-row" style="color: #10b981;"><span>Loyalty Points Redeemed (${invoice.loyaltyPointsRedeemed} pts):</span><span>-${formatINR(invoice.loyaltyPointsDiscountINR)}</span></div>`
              : ''
          }
          <div class="totals-row">
            <span>Taxable Value:</span>
            <span>${formatINR(invoice.totalTaxableAmountINR)}</span>
          </div>
          <div class="totals-row">
            <span>Central GST (CGST 9%):</span>
            <span>${formatINR(invoice.cgstTotalINR)}</span>
          </div>
          <div class="totals-row">
            <span>Karnataka State GST (SGST 9%):</span>
            <span>${formatINR(invoice.sgstTotalINR)}</span>
          </div>
          ${
            invoice.staffTipAmountINR > 0
              ? `<div class="totals-row"><span>Staff Gratuity / Tip:</span><span>${formatINR(invoice.staffTipAmountINR)}</span></div>`
              : ''
          }
          <div class="totals-row grand-total">
            <span>GRAND TOTAL:</span>
            <span>${formatINR(invoice.grandTotalINR)}</span>
          </div>
        </div>

        <div class="footer">
          Thank you for choosing Aura Elegance! All treatments are performed using sterile clinical equipment.<br/>
          This is a computer-generated tax invoice and requires no physical signature.
        </div>
      </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  setTimeout(() => {
    printWindow.print();
  }, 300);
}
