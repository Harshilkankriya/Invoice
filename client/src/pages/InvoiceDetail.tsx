import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    fetchInvoice,
    addPayment,
    archiveInvoice,
    restoreInvoice,
} from "../api/invoices";
import PaymentModal from "../components/PaymentModal";

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
}

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatDateShort(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function InvoiceDetail() {
    const { id } = useParams<{ id: string }>();
    const queryClient = useQueryClient();
    const [showPaymentModal, setShowPaymentModal] = useState(false);

    const {
        data: invoice,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["invoice", id],
        queryFn: () => fetchInvoice(id!),
        enabled: !!id,
    });

    const paymentMutation = useMutation({
        mutationFn: (amount: number) => addPayment(id!, amount),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["invoice", id] });
            setShowPaymentModal(false);
        },
    });

    const archiveMutation = useMutation({
        mutationFn: () => archiveInvoice(id!),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["invoice", id] }),
    });

    const restoreMutation = useMutation({
        mutationFn: () => restoreInvoice(id!),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["invoice", id] }),
    });

    if (!id) return <Navigate to="/" replace />;

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-[3px] border-gray-200 border-t-emerald-500 animate-spin" />
                    <p className="text-sm text-gray-400">Loading invoice...</p>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-3">
                <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center">
                    <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                    </svg>
                </div>
                <p className="text-sm font-medium text-gray-700">Failed to load invoice</p>
                <p className="text-xs text-gray-400">{(error as Error)?.message}</p>
            </div>
        );
    }

    if (!invoice) return null;

    const isOverdue =
        invoice.status !== "PAID" && new Date(invoice.dueDate) < new Date();

    return (
        <>
            <div className="p-6 lg:p-8 max-w-[1200px] animate-fade-in">
                {/* ─── Breadcrumb + Actions ──────────────────── */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                        <Link to="/" className="text-gray-400 hover:text-gray-600 transition-colors">
                            Invoices
                        </Link>
                        <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                        <span className="text-gray-800 font-semibold">{invoice.invoiceNumber}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        {invoice.balanceDue > 0 && (
                            <button
                                onClick={() => setShowPaymentModal(true)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Add Payment
                            </button>
                        )}
                        {invoice.isArchived ? (
                            <button
                                onClick={() => restoreMutation.mutate()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                            >
                                Restore
                            </button>
                        ) : (
                            <button
                                onClick={() => archiveMutation.mutate()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                            >
                                Archive
                            </button>
                        )}
                    </div>
                </div>

                {/* ─── Overdue / archived banners ─────────────── */}
                {isOverdue && (
                    <div className="flex items-center gap-3 px-4 py-3 mb-5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium animate-fade-in">
                        <svg className="w-5 h-5 shrink-0 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                        </svg>
                        This invoice is overdue — payment was due on {formatDate(invoice.dueDate)}
                    </div>
                )}

                {invoice.isArchived && (
                    <div className="flex items-center gap-3 px-4 py-3 mb-5 rounded-lg bg-gray-100 border border-gray-200 text-gray-600 text-sm font-medium animate-fade-in">
                        <svg className="w-5 h-5 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        This invoice has been archived
                    </div>
                )}

                {/* ─── Two-column layout ─────────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                    {/* ── Left column: Invoice details ──────────── */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Invoice details card */}
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-5">Invoice details</h2>

                            <div className="space-y-5">
                                {/* Bill to */}
                                <div>
                                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Bill to</label>
                                    <div className="mt-1.5 flex items-center gap-3">
                                        <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 text-sm font-bold">
                                            {invoice.customerName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800">{invoice.customerName}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Invoice number + due date */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Invoice number</label>
                                        <div className="mt-1.5 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800">
                                            {invoice.invoiceNumber}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Due date</label>
                                        <div className={`mt-1.5 px-3.5 py-2.5 border rounded-lg text-sm font-medium ${isOverdue
                                            ? "bg-red-50 border-red-200 text-red-700"
                                            : "bg-gray-50 border-gray-200 text-gray-800"
                                            }`}>
                                            {formatDate(invoice.dueDate)}
                                        </div>
                                    </div>
                                </div>

                                {/* Issue date + Status */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Issue date</label>
                                        <div className="mt-1.5 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800">
                                            {formatDate(invoice.issueDate)}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</label>
                                        <div className="mt-1.5">
                                            {invoice.status === "PAID" ? (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                                    Paid
                                                </span>
                                            ) : isOverdue ? (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold bg-red-50 text-red-700 border border-red-200">
                                                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                                    Overdue
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                                                    Draft
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Line items card */}
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-5">Invoice items</h2>

                            {/* Desktop table */}
                            <div className="hidden sm:block overflow-hidden rounded-lg border border-gray-200">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-50">
                                            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Items</th>
                                            <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">QTY</th>
                                            <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Rate</th>
                                            <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {invoice.lineItems.map((item) => (
                                            <tr key={item._id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-4 py-3.5 text-sm font-medium text-gray-800">{item.description}</td>
                                                <td className="px-4 py-3.5 text-sm text-center text-gray-600">{item.quantity}</td>
                                                <td className="px-4 py-3.5 text-sm text-right text-gray-600">{formatCurrency(item.unitPrice)}</td>
                                                <td className="px-4 py-3.5 text-sm text-right font-semibold text-gray-800">{formatCurrency(item.lineTotal)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile cards */}
                            <div className="sm:hidden space-y-3">
                                {invoice.lineItems.map((item) => (
                                    <div key={item._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                                        <div>
                                            <p className="text-sm font-medium text-gray-800">{item.description}</p>
                                            <p className="text-xs text-gray-500 mt-1">{item.quantity} × {formatCurrency(item.unitPrice)}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-800">{formatCurrency(item.lineTotal)}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="mt-4 flex justify-end">
                                <div className="w-full sm:w-64 space-y-0">
                                    <div className="flex justify-between py-2.5 text-sm">
                                        <span className="text-gray-500">Subtotal</span>
                                        <span className="font-medium text-gray-700">{formatCurrency(invoice.total)}</span>
                                    </div>
                                    <div className="flex justify-between py-2.5 text-sm border-b border-gray-200">
                                        <span className="text-gray-500">Amount Paid</span>
                                        <span className="font-medium text-emerald-600">− {formatCurrency(invoice.amountPaid)}</span>
                                    </div>
                                    <div className="flex justify-between py-3 text-base">
                                        <span className="font-bold text-gray-900">Balance Due</span>
                                        <span className={`font-extrabold ${invoice.balanceDue === 0 ? "text-emerald-600" : "text-gray-900"}`}>
                                            {formatCurrency(invoice.balanceDue)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payments card */}
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-gray-900">Payments</h2>
                                <span className="text-xs font-medium text-gray-400">{invoice.payments.length} recorded</span>
                            </div>

                            {invoice.payments.length === 0 ? (
                                <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
                                    <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                                    </svg>
                                    <p className="text-sm text-gray-400">No payments recorded yet</p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {invoice.payments.map((payment) => (
                                        <div
                                            key={payment._id}
                                            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                                                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">{formatCurrency(payment.amount)}</p>
                                                    <p className="text-xs text-gray-400">{formatDateShort(payment.paymentDate)}</p>
                                                </div>
                                            </div>
                                            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                                                Completed
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ── Right column: Preview ─────────────────── */}
                    <div className="lg:col-span-2">
                        <div className="bg-white border border-gray-200 rounded-xl p-6 lg:sticky lg:top-8">
                            <h2 className="text-lg font-bold text-gray-900 mb-5">Preview</h2>

                            {/* Mini invoice preview */}
                            <div className="border border-gray-200 rounded-lg p-5 space-y-5">
                                {/* Header */}
                                <div>
                                    <h3 className="text-lg font-extrabold text-gray-900">Invoice</h3>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        Invoice Number &nbsp;
                                        <span className="font-semibold text-gray-700">{invoice.invoiceNumber}</span>
                                    </p>
                                </div>

                                {/* Billed to + Due date */}
                                <div className="grid grid-cols-2 gap-3 bg-emerald-50/50 rounded-lg p-3 border border-emerald-100">
                                    <div>
                                        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest mb-1">Billed to</p>
                                        <p className="text-xs font-semibold text-gray-800">{invoice.customerName}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest mb-1">Due date</p>
                                        <p className={`text-xs font-semibold ${isOverdue ? "text-red-600" : "text-gray-800"}`}>
                                            {formatDate(invoice.dueDate)}
                                        </p>
                                    </div>
                                </div>

                                {/* Mini line items */}
                                <div className="overflow-hidden rounded-md border border-gray-200">
                                    <table className="w-full text-xs">
                                        <thead>
                                            <tr className="bg-gray-50">
                                                <th className="text-left font-semibold text-gray-500 px-3 py-2">Items</th>
                                                <th className="text-center font-semibold text-gray-500 px-2 py-2">QTY</th>
                                                <th className="text-right font-semibold text-gray-500 px-2 py-2">Rate</th>
                                                <th className="text-right font-semibold text-gray-500 px-3 py-2">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {invoice.lineItems.map((item) => (
                                                <tr key={item._id}>
                                                    <td className="px-3 py-2 text-gray-700 font-medium">{item.description}</td>
                                                    <td className="px-2 py-2 text-center text-gray-500">{item.quantity}</td>
                                                    <td className="px-2 py-2 text-right text-gray-500">{formatCurrency(item.unitPrice)}</td>
                                                    <td className="px-3 py-2 text-right font-semibold text-gray-700">{formatCurrency(item.lineTotal)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Totals in preview */}
                                <div className="space-y-1.5 pt-1">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Subtotal</span>
                                        <span className="font-semibold text-gray-700">{formatCurrency(invoice.total)}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Amount Paid</span>
                                        <span className="font-semibold text-emerald-600">− {formatCurrency(invoice.amountPaid)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                                        <span className="font-bold text-gray-900">Total</span>
                                        <span className="font-extrabold text-gray-900">{formatCurrency(invoice.balanceDue)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Modal */}
            {showPaymentModal && (
                <PaymentModal
                    balanceDue={invoice.balanceDue}
                    onSubmit={async (amount) => {
                        await paymentMutation.mutateAsync(amount);
                    }}
                    onClose={() => setShowPaymentModal(false)}
                />
            )}
        </>
    );
}
