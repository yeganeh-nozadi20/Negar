import { Customer, Invoice } from './types';
import { normalizePhoneNumber } from '../utils/phone';
import { getInvoices } from './invoices-store';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase';

let inMemoryCustomers: Customer[] = [];

export async function getCustomers(): Promise<Customer[]> {
  try {
    if (isSupabaseConfigured()) {
      const { data, error } = await getSupabaseAdmin()
        .from('customers')
        .select('*')
        .order('updated_at', { ascending: false });

      if (!error && data && data.length > 0) {
        inMemoryCustomers = data.map((row) => ({
          id: String(row.id),
          name: String(row.name || ''),
          phone: String(row.phone || ''),
          originalPhone: String(row.original_phone || row.phone || ''),
          totalInvoicesCount: Number(row.total_invoices_count) || 0,
          totalBilledAmount: Number(row.total_billed_amount) || 0,
          totalPaidAmount: Number(row.total_paid_amount) || 0,
          totalUnpaidAmount: Number(row.total_unpaid_amount) || 0,
          lastInvoiceDate: String(row.last_invoice_date || ''),
          lastInvoiceNumber: String(row.last_invoice_number || ''),
          createdAt: String(row.created_at || new Date().toISOString()),
          updatedAt: String(row.updated_at || new Date().toISOString()),
        }));
        return inMemoryCustomers;
      }
      if (error) console.warn('Reading customers from Supabase fallback:', error.message);
    }

    const invoices = await getInvoices();
    return syncCustomersFromInvoices(invoices);
  } catch (err) {
    console.error('Error in getCustomers():', err);
    return inMemoryCustomers;
  }
}

async function persistCustomers(customers: Customer[]): Promise<void> {
  if (!isSupabaseConfigured() || customers.length === 0) return;

  const rows = customers.map((customer) => ({
    name: customer.name,
    phone: customer.phone,
    original_phone: customer.originalPhone,
    total_invoices_count: customer.totalInvoicesCount,
    total_billed_amount: customer.totalBilledAmount,
    total_paid_amount: customer.totalPaidAmount,
    total_unpaid_amount: customer.totalUnpaidAmount,
    last_invoice_date: customer.lastInvoiceDate,
    last_invoice_number: customer.lastInvoiceNumber,
    created_at: customer.createdAt,
    updated_at: customer.updatedAt,
  }));

  const { error } = await getSupabaseAdmin().from('customers').upsert(rows, { onConflict: 'phone' });
  if (error) console.error('Persisting customer aggregates failed:', error.message);
}

export function syncCustomersFromInvoices(invoices: Invoice[]): Customer[] {
  const customerMap = new Map<string, Customer>();

  // Sort invoices by date ascending so latest invoice updates name & dates
  const sorted = [...invoices].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  for (const inv of sorted) {
    const normPhone = normalizePhoneNumber(inv.customerPhone) || inv.customerPhone.trim();
    if (!normPhone) continue;

    const existing: Customer = customerMap.get(normPhone) || {
      id: `cust-${normPhone}`,
      name: inv.customerName || 'مشتری بدون نام',
      phone: normPhone,
      originalPhone: inv.customerPhone,
      totalInvoicesCount: 0,
      totalBilledAmount: 0,
      totalPaidAmount: 0,
      totalUnpaidAmount: 0,
      lastInvoiceDate: inv.issueDate || inv.createdAt,
      lastInvoiceNumber: inv.invoiceNumber,
      createdAt: inv.createdAt,
      updatedAt: inv.updatedAt,
    };

    // Update name to latest non-empty name
    if (inv.customerName && inv.customerName.trim()) {
      existing.name = inv.customerName.trim();
    }
    existing.originalPhone = inv.customerPhone;
    existing.lastInvoiceDate = inv.issueDate || inv.createdAt;
    existing.lastInvoiceNumber = inv.invoiceNumber;
    existing.updatedAt = inv.updatedAt;

    if (inv.status !== 'cancelled') {
      existing.totalInvoicesCount += 1;
      existing.totalBilledAmount += inv.total;

      if (inv.status === 'paid') {
        existing.totalPaidAmount += inv.total;
      } else if (inv.status === 'unpaid') {
        existing.totalUnpaidAmount += inv.total;
      }
    }

    customerMap.set(normPhone, existing);
  }

  const result = Array.from(customerMap.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  inMemoryCustomers = result;
  void persistCustomers(result).catch((error) => {
    console.error('Persisting customer aggregates failed:', error);
  });
  return result;
}
