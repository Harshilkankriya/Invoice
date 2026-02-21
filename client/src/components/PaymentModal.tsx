import { useState } from "react";

interface PaymentModalProps {
    balanceDue: number;
    onSubmit: (amount: number) => Promise<void>;
    onClose: () => void;
}

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
}

export default function PaymentModal({
    balanceDue,
    onSubmit,
    onClose,
}: PaymentModalProps) {
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const numAmount = parseFloat(amount);

        if (!amount || isNaN(numAmount)) {
            setError("Please enter a valid amount");
            return;
        }

        if (numAmount <= 0) {
            setError("Amount must be greater than 0");
            return;
        }

        if (numAmount > balanceDue) {
            setError(`Amount cannot exceed balance due (${formatCurrency(balanceDue)})`);
            return;
        }

        try {
            setIsSubmitting(true);
            await onSubmit(numAmount);
        } catch (err: any) {
            setError(err.message || "Failed to record payment");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 animate-scale-in overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                    <h3 className="text-base font-bold text-gray-900">Record Payment</h3>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {/* Balance info */}
                    <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg border border-gray-200">
                        <span className="text-sm text-gray-500">Balance Due</span>
                        <span className="text-sm font-bold text-gray-900">{formatCurrency(balanceDue)}</span>
                    </div>

                    {/* Amount input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                            Payment Amount
                        </label>
                        <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">$</span>
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                max={balanceDue}
                                value={amount}
                                onChange={(e) => {
                                    setAmount(e.target.value);
                                    setError("");
                                }}
                                placeholder="0.00"
                                autoFocus
                                className="w-full pl-8 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-gray-300"
                            />
                        </div>
                        {error && (
                            <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                </svg>
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Quick amounts */}
                    <div>
                        <p className="text-xs text-gray-400 mb-2">Quick amounts</p>
                        <div className="flex gap-2">
                            {[
                                { label: "25%", value: balanceDue * 0.25 },
                                { label: "50%", value: balanceDue * 0.5 },
                                { label: "Full", value: balanceDue },
                            ].map((preset) => (
                                <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => {
                                        setAmount(preset.value.toFixed(2));
                                        setError("");
                                    }}
                                    className="flex-1 py-2 text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 hover:text-gray-800 transition-colors cursor-pointer"
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 py-2.5 text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                            {isSubmitting ? "Recording..." : "Record Payment"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
