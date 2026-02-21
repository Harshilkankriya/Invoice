// ─── Invoice Types ────────────────────────────────────────────────

export type InvoiceStatus = "DRAFT" | "PAID";

export interface InvoiceLine {
    _id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
}

export interface Payment {
    _id: string;
    amount: number;
    paymentDate: string;
}

export interface Invoice {
    _id: string;
    id: string;
    invoiceNumber: string;
    customerName: string;
    issueDate: string;
    dueDate: string;
    status: InvoiceStatus;
    total: number;
    amountPaid: number;
    balanceDue: number;
    isArchived: boolean;
    lineItems: InvoiceLine[];
    payments: Payment[];
    createdAt: string;
    updatedAt: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
}
