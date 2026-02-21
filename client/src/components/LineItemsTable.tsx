import type { InvoiceLine } from "../types/invoice";

interface LineItemsTableProps {
    lineItems: InvoiceLine[];
}

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(amount);
}

export default function LineItemsTable({ lineItems }: LineItemsTableProps) {
    return (
        <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
                Line Items
            </h2>

            {/* Desktop table */}
            <div className="hidden sm:block overflow-hidden rounded-xl border border-slate-200 bg-white">
                <table className="w-full">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                            <th className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest px-6 py-4">
                                Description
                            </th>
                            <th className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest px-6 py-4">
                                Qty
                            </th>
                            <th className="text-right text-[11px] font-bold text-slate-400 uppercase tracking-widest px-6 py-4">
                                Unit Price
                            </th>
                            <th className="text-right text-[11px] font-bold text-slate-400 uppercase tracking-widest px-6 py-4">
                                Total
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {lineItems.map((item) => (
                            <tr
                                key={item._id}
                                className="hover:bg-emerald-50/30 transition-colors duration-200"
                            >
                                <td className="px-6 py-4 text-sm font-medium text-slate-800">
                                    {item.description}
                                </td>
                                <td className="px-6 py-4 text-sm text-center text-slate-600 font-medium">
                                    {item.quantity}
                                </td>
                                <td className="px-6 py-4 text-sm text-right text-slate-600">
                                    {formatCurrency(item.unitPrice)}
                                </td>
                                <td className="px-6 py-4 text-sm text-right font-bold text-slate-800">
                                    {formatCurrency(item.lineTotal)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden space-y-3">
                {lineItems.map((item) => (
                    <div
                        key={item._id}
                        className="bg-slate-50 rounded-xl p-4 border border-slate-200"
                    >
                        <p className="font-semibold text-slate-800 mb-2">
                            {item.description}
                        </p>
                        <div className="flex justify-between text-sm text-slate-600">
                            <span>
                                {item.quantity} × {formatCurrency(item.unitPrice)}
                            </span>
                            <span className="font-bold text-slate-800">
                                {formatCurrency(item.lineTotal)}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
