/**
 * Formats a numeric value as standard Indian Rupee notation (e.g. ₹12,450).
 */
export function formatINR(amount: number, includeSymbol: boolean = true): string {
  const safeAmount = Math.round(Number(amount) || 0);
  const formatted = safeAmount.toLocaleString('en-IN');
  return includeSymbol ? `₹${formatted}` : formatted;
}

/**
 * Formats large amounts into Lakhs and Crores for high-level management dashboards.
 * Example: 250000 -> "₹2.50 Lakhs", 15000000 -> "₹1.50 Cr"
 */
export function formatIndianDenominations(amount: number): string {
  const safe = Number(amount) || 0;
  if (safe >= 10000000) {
    return `₹${(safe / 10000000).toFixed(2)} Cr`;
  }
  if (safe >= 100000) {
    return `₹${(safe / 100000).toFixed(2)} Lakhs`;
  }
  return formatINR(safe);
}

/**
 * Formats duration in minutes into a concise humanized string.
 * Example: 45 -> "45m", 90 -> "1h 30m", 120 -> "2h"
 */
export function formatDurationMinutes(minutes: number): string {
  if (!minutes || minutes <= 0) return '0m';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}m`;
}

/**
 * Formats a date string (YYYY-MM-DD) into a humanized relative or formatted string.
 */
export function formatHumanDate(dateStr: string): string {
  if (!dateStr) return '';
  const todayStr = new Date().toISOString().split('T')[0];

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (dateStr === todayStr) return 'Today';
  if (dateStr === tomorrowStr) return 'Tomorrow';
  if (dateStr === yesterdayStr) return 'Yesterday';

  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Formats a full date with weekday.
 * Example: "Monday, 14 Sep 2026"
 */
export function formatFullDateWithDay(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Masks sensitive phone numbers for privacy display.
 * Example: "9876543210" -> "+91 98*** **210"
 */
export function maskPhoneNumber(phone: string): string {
  if (!phone) return '';
  const clean = phone.replace(/[^0-9]/g, '');
  if (clean.length < 10) return phone;
  const start = clean.substring(clean.length - 10, clean.length - 8);
  const end = clean.substring(clean.length - 3);
  return `+91 ${start}*** **${end}`;
}

/**
 * Masks sensitive customer email addresses.
 * Example: "customer@example.com" -> "c***r@example.com"
 */
export function maskEmailAddress(email: string): string {
  if (!email || !email.includes('@')) return email;
  const [user, domain] = email.split('@');
  if (user.length <= 2) return `${user[0]}***@${domain}`;
  return `${user[0]}***${user[user.length - 1]}@${domain}`;
}

/**
 * Returns consistent Tailwind badge color classes based on appointment or invoice status.
 */
export function getStatusBadgeTheme(status: string): {
  bg: string;
  text: string;
  border: string;
  dot: string;
} {
  switch (status.toLowerCase()) {
    case 'confirmed':
    case 'paid':
    case 'service_completed':
    case 'active':
    case 'in_stock':
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        dot: 'bg-emerald-500',
      };
    case 'in_progress':
    case 'customer_checked_in':
    case 'service_in_progress':
    case 'in_transit':
      return {
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-200',
        dot: 'bg-amber-500',
      };
    case 'requested':
    case 'draft':
    case 'pending':
    case 'low_stock':
      return {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
        dot: 'bg-blue-500',
      };
    case 'cancelled':
    case 'cancelled_by_customer':
    case 'cancelled_by_salon':
    case 'no_show':
    case 'refunded':
    case 'void':
    case 'out_of_stock':
      return {
        bg: 'bg-rose-50',
        text: 'text-rose-700',
        border: 'border-rose-200',
        dot: 'bg-rose-500',
      };
    case 'rescheduled':
      return {
        bg: 'bg-purple-50',
        text: 'text-purple-700',
        border: 'border-purple-200',
        dot: 'bg-purple-500',
      };
    default:
      return {
        bg: 'bg-stone-50',
        text: 'text-stone-700',
        border: 'border-stone-200',
        dot: 'bg-stone-400',
      };
  }
}
