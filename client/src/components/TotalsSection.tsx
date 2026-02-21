interface TotalsSectionProps {
    total: number;
    amountPaid: number;
    balanceDue: number;
}

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
}

export default function TotalsSection({
    total,
    amountPaid,
    balanceDue,
}: TotalsSectionProps) {
    return (
        <div>
            {/* Totals card aligned right */}
            <div className="flex justify-end">
                <div className="w-full sm:w-80 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
                    <div className="divide-y divide-slate-200">
                        <div className="flex justify-between items-center px-6 py-3.5">
                            <span className="text-sm text-slate-500">Subtotal</span>
                            <span className="text-sm font-semibold text-slate-700">
                                {formatCurrency(total)}
                            </span>
                        </div>

                        <div className="flex justify-between items-center px-6 py-3.5">
                            <span className="text-sm text-slate-500">Amount Paid</span>
                            <span className="text-sm font-semibold text-emerald-600">
                                − {formatCurrency(amountPaid)}
                            </span>
                        </div>

                        <div className="flex justify-between items-center px-6 py-4 bg-slate-100">
                            <span className="text-base font-bold text-slate-900">
                                Balance Due
                            </span>
                            <span
                                className={`text-xl font-extrabold ${balanceDue === 0 ? "text-emerald-600" : "text-slate-900"
                                    }`}
                            >
                                {formatCurrency(balanceDue)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
