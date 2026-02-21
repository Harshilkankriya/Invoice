import type { InvoiceStatus } from "../types/invoice";

interface StatusBadgeProps {
    status: InvoiceStatus;
    isOverdue?: boolean;
}

export default function StatusBadge({ status, isOverdue }: StatusBadgeProps) {
    if (status === "PAID") {
        return (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Paid
            </span>
        );
    }

    if (isOverdue) {
        return (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-red-100 text-red-700 border border-red-200">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Overdue
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Draft
        </span>
    );
}
