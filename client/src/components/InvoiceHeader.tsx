import type { Invoice } from "../types/invoice";
import StatusBadge from "./StatusBadge";

interface InvoiceHeaderProps {
    invoice: Invoice;
    onArchive: () => void;
    onRestore: () => void;
}

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export default function InvoiceHeader({
    invoice,
    onArchive,
    onRestore,
}: InvoiceHeaderProps) {
    const isOverdue =
        invoice.status !== "PAID" && new Date(invoice.dueDate) < new Date();

    return (
        <div className="space-y-5">
            {/* Top bar */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                    <div className="flex items-center gap-3 flex-wrap">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            {invoice.invoiceNumber}
                        </h1>
                        <StatusBadge status={invoice.status} isOverdue={isOverdue} />
                    </div>
                    <p className="text-slate-500">
                        Billed to{" "}
                        <span className="font-semibold text-slate-800">
                            {invoice.customerName}
                        </span>
                    </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    {invoice.isArchived ? (
                        <button
                            onClick={onRestore}
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 active:scale-[0.97] cursor-pointer shadow-sm"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                            </svg>
                            Restore
                        </button>
                    ) : (
                        <button
                            onClick={onArchive}
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 active:scale-[0.97] cursor-pointer shadow-sm"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                            Archive
                        </button>
                    )}
                </div>
            </div>

            {/* Overdue warning */}
            {isOverdue && (
                <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-red-50 border border-red-200 text-red-700 animate-slide-down">
                    <svg className="w-5 h-5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                    <span className="text-sm font-semibold">
                        This invoice is overdue — payment was due on {formatDate(invoice.dueDate)}
                    </span>
                </div>
            )}

            {/* Archived banner */}
            {invoice.isArchived && (
                <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-slate-100 border border-slate-300 text-slate-600 animate-slide-down">
                    <svg className="w-5 h-5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span className="text-sm font-semibold">This invoice has been archived</span>
                </div>
            )}

            {/* Date cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="px-5 py-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                        Issue Date
                    </p>
                    <p className="text-base font-semibold text-slate-800">
                        {formatDate(invoice.issueDate)}
                    </p>
                </div>
                <div
                    className={`px-5 py-4 rounded-xl border ${isOverdue
                            ? "bg-red-50 border-red-200"
                            : "bg-slate-50 border-slate-200"
                        }`}
                >
                    <p
                        className={`text-[11px] font-bold uppercase tracking-widest mb-1.5 ${isOverdue ? "text-red-400" : "text-slate-400"
                            }`}
                    >
                        Due Date
                    </p>
                    <p
                        className={`text-base font-semibold ${isOverdue ? "text-red-700" : "text-slate-800"
                            }`}
                    >
                        {formatDate(invoice.dueDate)}
                    </p>
                </div>
            </div>
        </div>
    );
}
