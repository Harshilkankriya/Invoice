import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchInvoices } from "../api/invoices";
import type { Invoice } from "../types/invoice";

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
}

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function InvoiceList() {
    const navigate = useNavigate();
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInvoices()
            .then(setInvoices)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 rounded-full border-[3px] border-gray-200 border-t-emerald-500 animate-spin" />
                    <p className="text-sm text-gray-400">Loading invoices...</p>
                </div>
            </div>
        );
    }

    if (invoices.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-3">
                <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <p className="text-sm text-gray-500 font-medium">No invoices found</p>
                <p className="text-xs text-gray-400">Create your first invoice to get started</p>
            </div>
        );
    }

    // Auto-redirect to first invoice if only one
    if (invoices.length === 1) {
        navigate(`/invoices/${invoices[0].id}`, { replace: true });
        return null;
    }

    return (
        <div className="p-6 lg:p-8 max-w-[900px] animate-fade-in">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-900">Invoices</h1>
                <span className="text-sm text-gray-400">{invoices.length} total</span>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Invoice</th>
                            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Customer</th>
                            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Date</th>
                            <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Amount</th>
                            <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {invoices.map((inv) => {
                            const isOverdue = inv.status !== "PAID" && new Date(inv.dueDate) < new Date();
                            return (
                                <tr
                                    key={inv.id}
                                    onClick={() => navigate(`/invoices/${inv.id}`)}
                                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                                >
                                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">{inv.invoiceNumber}</td>
                                    <td className="px-5 py-4 text-sm text-gray-600">{inv.customerName}</td>
                                    <td className="px-5 py-4 text-sm text-gray-500 hidden sm:table-cell">{formatDate(inv.issueDate)}</td>
                                    <td className="px-5 py-4 text-sm text-right font-semibold text-gray-800">{formatCurrency(inv.total)}</td>
                                    <td className="px-5 py-4 text-center">
                                        {inv.status === "PAID" ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                Paid
                                            </span>
                                        ) : isOverdue ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-red-50 text-red-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                                Overdue
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-50 text-amber-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                                Draft
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
