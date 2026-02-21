import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../api/transactions";
import type { TransactionResponse } from "../api/transactions";

export default function Transactions() {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    const { data: transactionsData, isLoading } = useQuery({
        queryKey: ['transactions', filter, search],
        queryFn: () => getTransactions(filter, search)
    });

    // Derive metrics locally
    const { totalBalance, totalIncome, totalExpenses } = useMemo(() => {
        if (!transactionsData) return { totalBalance: 94250, totalIncome: 0, totalExpenses: 0 };
        return transactionsData.reduce((acc: any, curr: TransactionResponse) => {
            if (curr.type === 'income' && curr.status === 'Completed') {
                acc.totalIncome += curr.amount;
            } else if (curr.type === 'expense' && curr.status === 'Completed') {
                acc.totalExpenses += Math.abs(curr.amount);
            }
            return acc;
        }, { totalBalance: 94250, totalIncome: 0, totalExpenses: 0 });
        // Note: Balance is hardcoded base for aesthetic since it's not a computed column yet.
    }, [transactionsData]);

    // Group items by date using the backend response
    const groupedTransactions = useMemo(() => {
        if (!transactionsData) return [];
        const groups: Record<string, TransactionResponse[]> = {};

        transactionsData.forEach(tx => {
            const dateStr = new Date(tx.date).toLocaleDateString(undefined, {
                weekday: 'short', month: 'short', day: 'numeric'
            });
            if (!groups[dateStr]) groups[dateStr] = [];
            groups[dateStr].push(tx);
        });

        return Object.entries(groups).map(([dateGroup, items]) => ({
            dateGroup,
            items
        }));
    }, [transactionsData]);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Completed': return 'bg-gray-100 text-gray-700';
            case 'Pending': return 'bg-amber-50 text-amber-700';
            case 'Processing': return 'bg-blue-50 text-blue-700';
            default: return 'bg-gray-50 text-gray-700';
        }
    };

    const getIconStyle = (type: string) => {
        return type === 'income'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-gray-100 text-gray-700';
    };

    return (
        <div className="flex flex-col h-full bg-[#f8faf9] text-gray-900 font-sans">
            {/* Page Header */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-gray-100 bg-white shrink-0">
                <div>
                    <h1 className="text-[26px] font-bold tracking-tight">Transactions</h1>
                    <p className="text-[14px] text-gray-500 font-medium tracking-wide mt-1">Manage and track your incoming and outgoing funds.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-5 py-2 text-[13px] font-bold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        Export CSV
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 text-[13px] font-bold text-[#1e3a5f] bg-[#bfdbfe] rounded-full hover:bg-[#93c5fd] transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Manual Entry
                    </button>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                <div className="max-w-[1600px] mx-auto space-y-10">

                    {/* Metrics Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-gray-500 mb-0.5">Total Balance</p>
                                <p className="text-[22px] font-extrabold text-gray-900 tracking-tight">${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                            </div>
                        </div>

                        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-[#dbeafe] flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-gray-500 mb-0.5">Total Income</p>
                                <p className="text-[22px] font-extrabold text-blue-700 tracking-tight">+${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                            </div>
                        </div>

                        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-gray-500 mb-0.5">Total Expenses</p>
                                <p className="text-[22px] font-extrabold text-gray-900 tracking-tight">-${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                            </div>
                        </div>
                    </div>

                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex bg-gray-200/50 p-1 rounded-xl w-fit">
                            {['All', 'Income', 'Expenses'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setFilter(tab)}
                                    className={`px-5 py-2 text-[13px] font-bold rounded-lg transition-all ${filter === tab
                                        ? 'bg-white text-gray-900 shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search transactions"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-[13px] font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-[240px]"
                                />
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-[13px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                                </svg>
                                Filter
                            </button>
                        </div>
                    </div>

                    {/* Transaction List */}
                    <div className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm">
                        {isLoading && (
                            <div className="p-10 text-center text-gray-500">Loading transactions...</div>
                        )}
                        {!isLoading && groupedTransactions.length === 0 && (
                            <div className="p-10 text-center text-gray-500">No transactions found.</div>
                        )}
                        {!isLoading && groupedTransactions.map((group, idx) => {
                            // Filter is already applied by the API backend search now
                            const filteredItems = group.items;
                            if (filteredItems.length === 0) return null;

                            return (
                                <div key={idx}>
                                    {/* Date Group Header */}
                                    <div className="px-10 py-4 bg-gray-50/80 border-b border-gray-100 border-t first:border-t-0 border-t-gray-100 text-[13px] font-bold text-gray-500 uppercase tracking-wider">
                                        {group.dateGroup}
                                    </div>

                                    {/* List Items */}
                                    <div className="divide-y divide-gray-100">
                                        {filteredItems.map(item => (
                                            <div key={item._id} className="flex items-center justify-between px-10 py-6 hover:bg-[#f0f4f8] transition-colors group cursor-pointer">

                                                {/* Left side: Icon + Text */}
                                                <div className="flex items-center gap-5">
                                                    <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-[15px] ${getIconStyle(item.type)}`}>
                                                        {item.icon || (item.title ? item.title[0] : '?')}
                                                    </div>
                                                    <div>
                                                        <p className="text-[14px] font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-200">{item.title}</p>
                                                        <p className="text-[13px] font-medium text-gray-500 mt-0.5">{item.subtitle}</p>
                                                    </div>
                                                </div>

                                                {/* Right side: Amount + Status + Action */}
                                                <div className="flex items-center gap-8">
                                                    <div className="text-right">
                                                        <p className={`text-[15px] font-extrabold ${item.amount > 0 ? 'text-blue-600' : 'text-gray-900'}`}>
                                                            {item.amount > 0 ? '+' : ''}${Math.abs(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                                        </p>
                                                    </div>

                                                    <div className="w-24 text-right">
                                                        <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${getStatusStyle(item.status)}`}>
                                                            {item.status}
                                                        </span>
                                                    </div>

                                                    <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors opacity-0 group-hover:opacity-100">
                                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                                                        </svg>
                                                    </button>
                                                </div>

                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </div>
    );
}
