import type { Invoice, ApiResponse } from "../types/invoice";

const API_BASE = "/api/invoices";

// ─── Fetch invoice by ID ──────────────────────────────────────────
export async function fetchInvoice(id: string): Promise<Invoice> {
    const res = await fetch(`${API_BASE}/${id}`);
    const json: ApiResponse<Invoice> = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to fetch invoice");
    }
    return json.data;
}

// ─── Fetch all invoices ───────────────────────────────────────────
export async function fetchInvoices(): Promise<Invoice[]> {
    const res = await fetch(API_BASE);
    const json: ApiResponse<Invoice[]> = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to fetch invoices");
    }
    return json.data;
}

// ─── Add payment ──────────────────────────────────────────────────
export async function addPayment(
    invoiceId: string,
    amount: number
): Promise<Invoice> {
    const res = await fetch(`${API_BASE}/${invoiceId}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
    });
    const json: ApiResponse<Invoice> = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to add payment");
    }
    return json.data;
}

// ─── Archive invoice ──────────────────────────────────────────────
export async function archiveInvoice(invoiceId: string): Promise<Invoice> {
    const res = await fetch(`${API_BASE}/archive`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId }),
    });
    const json: ApiResponse<Invoice> = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to archive invoice");
    }
    return json.data;
}

// ─── Restore invoice ─────────────────────────────────────────────
export async function restoreInvoice(invoiceId: string): Promise<Invoice> {
    const res = await fetch(`${API_BASE}/restore`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId }),
    });
    const json: ApiResponse<Invoice> = await res.json();
    if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to restore invoice");
    }
    return json.data;
}
