import { useState } from "react";

export default function NewInvoice() {
    const [invoiceNumber, setInvoiceNumber] = useState("UXERFLOW-INV001");
    const [dueDate, setDueDate] = useState("2024-08-27");
    const [address, setAddress] = useState("1901 Thornridge Cir. Shiloh, Hawaii, USA. 81063");

    const [items, setItems] = useState([
        { id: 1, name: "Web Design", qty: 2, rate: 500 },
        { id: 2, name: "Rebranding", qty: 1, rate: 500 },
        { id: 3, name: "Marketing SEO", qty: 1, rate: 500 },
    ]);

    const handleAddItem = () => {
        setItems([...items, { id: Date.now(), name: "", qty: 1, rate: 0 }]);
    };

    const handleItemChange = (id: number, field: string, value: string | number) => {
        setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0
        }).format(amount);
    };

    const subtotal = items.reduce((sum, item) => sum + (item.qty * item.rate), 0);

    return (
        <div className="flex flex-col h-full bg-[#f8faf9] text-gray-900 font-sans">
            {/* Page Header */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 bg-white shrink-0">
                <div className="flex items-center gap-6">
                    <h1 className="text-[22px] font-bold tracking-tight">New Invoice</h1>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-600">Show Preview</span>
                        <button className="w-10 h-5.5 bg-[#88e895] rounded-full flex items-center p-0.5 justify-end shadow-inner transition-colors">
                            <div className="bg-white w-4.5 h-4.5 rounded-full shadow-sm"></div>
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="px-4 py-2 text-[13px] font-bold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                        Save as Draft
                    </button>
                    <button className="px-5 py-2 text-[13px] font-bold text-[#ffffff] bg-[#3554e4] rounded-full hover:bg-[#a0e5a0] transition-colors shadow-sm">
                        Send Invoice
                    </button>
                </div>
            </div>

            {/* Scrollable Content Grid */}
            <div className="flex-1 overflow-y-auto p-6 lg:p-10">
                <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10 items-start">

                    {/* ─── Left Column: Form ──────────────────── */}
                    <div className="space-y-6">
                        {/* Invoice details card */}
                        <div className="bg-white border border-gray-100 rounded-[32px] p-8 lg:p-10 shadow-sm">
                            <h2 className="text-[20px] font-bold text-gray-900 mb-8">Invoice details</h2>

                            <div className="space-y-5">
                                {/* Bill to */}
                                <div>
                                    <label className="text-[13px] font-semibold text-gray-700 mb-2 block">Bill to</label>
                                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-xl cursor-pointer hover:border-green-400 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-[14px] font-bold text-gray-900">Acme Enterprise</p>
                                                <p className="text-[12px] text-gray-500 font-medium">cma@enterprise.com</p>
                                            </div>
                                        </div>
                                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[13px] font-semibold text-gray-700 mb-2 block">Invoice number</label>
                                        <input
                                            type="text"
                                            value={invoiceNumber}
                                            onChange={(e) => setInvoiceNumber(e.target.value)}
                                            className="w-full px-4 py-3 text-[14px] font-semibold text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[13px] font-semibold text-gray-700 mb-2 block">Due date</label>
                                        <input
                                            type="date"
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            className="w-full px-4 py-3 text-[14px] font-semibold text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[13px] font-semibold text-gray-700 mb-2 block">Address</label>
                                    <input
                                        type="text"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        className="w-full px-4 py-3 text-[14px] font-semibold text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Invoice items card */}
                        <div className="bg-white border border-gray-100 rounded-[32px] p-8 lg:p-10 shadow-sm">
                            <h2 className="text-[20px] font-bold text-gray-900 mb-8">Invoice items</h2>

                            <div className="space-y-6">
                                {/* Currency */}
                                <div>
                                    <label className="text-[13px] font-semibold text-gray-700 mb-2 block">Currency</label>
                                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-xl cursor-pointer hover:border-green-400 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-4 rounded-sm overflow-hidden border border-gray-200 relative">
                                                <div className="absolute inset-0 bg-blue-600"></div>
                                                <div className="absolute top-0 left-0 w-[40%] h-[50%] bg-blue-800"></div>
                                                <div className="absolute inset-0 flex flex-col justify-between py-[1px]">
                                                    <div className="h-[2px] bg-red-600 w-full"></div>
                                                    <div className="h-[2px] bg-white w-full"></div>
                                                    <div className="h-[2px] bg-red-600 w-full"></div>
                                                </div>
                                            </div>
                                            <span className="text-[14px] font-bold text-gray-900">US Dollar</span>
                                        </div>
                                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Items Table Area */}
                                <div className="space-y-3">
                                    <div className="grid grid-cols-[1fr_60px_80px_80px] gap-3 px-1">
                                        <div className="text-[12px] font-semibold text-gray-500">Items</div>
                                        <div className="text-[12px] font-semibold text-gray-500 text-center">QTY</div>
                                        <div className="text-[12px] font-semibold text-gray-500 text-center">Rate</div>
                                        <div className="text-[12px] font-semibold text-gray-500 text-right">Total</div>
                                    </div>

                                    {items.map((item) => (
                                        <div key={item.id} className="grid grid-cols-[1fr_60px_80px_80px] gap-3">
                                            <input
                                                type="text"
                                                value={item.name}
                                                onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                                                className="w-full px-4 py-2.5 text-[14px] font-semibold text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow"
                                            />
                                            <input
                                                type="number"
                                                value={item.qty}
                                                onChange={(e) => handleItemChange(item.id, 'qty', parseInt(e.target.value) || 0)}
                                                className="w-full px-2 py-2.5 text-[14px] font-semibold text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow text-center appearance-none"
                                            />
                                            <input
                                                type="number"
                                                value={item.rate}
                                                onChange={(e) => handleItemChange(item.id, 'rate', parseInt(e.target.value) || 0)}
                                                className="w-full px-2 py-2.5 text-[14px] font-semibold text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow text-center appearance-none"
                                            />
                                            <div className="w-full px-3 py-2.5 text-[14px] font-semibold text-gray-300 bg-gray-50 border border-gray-100 rounded-xl text-right flex items-center justify-end">
                                                {item.qty * item.rate > 0 ? (item.qty * item.rate).toLocaleString() : '0'}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={handleAddItem}
                                    className="flex items-center gap-1.5 text-[14px] font-bold text-gray-600 hover:text-green-600 transition-colors mt-2"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    Add Item
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* ─── Right Column: Preview ───────────────── */}
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 lg:p-12 shadow-sm sticky top-10">
                        {/* Preview Header */}
                        <div className="mb-12">
                            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Invoice</h2>
                            <p className="text-[12px] text-gray-500 mt-2 font-medium">
                                Invoice Number <span className="font-bold text-gray-900 ml-1">{invoiceNumber}</span>
                            </p>
                        </div>

                        {/* Preview Bill To & Due Date */}
                        <div className="grid grid-cols-2 gap-6 bg-white border border-gray-200 rounded-xl p-5 mb-6">
                            <div>
                                <p className="text-[11px] text-gray-500 font-semibold mb-1">Billed to</p>
                                <p className="text-[13px] font-bold text-gray-900">Acme Enterprise</p>
                                <p className="text-[13px] font-semibold text-gray-900">cma@enterprise.com</p>
                            </div>
                            <div>
                                <p className="text-[11px] text-gray-500 font-semibold mb-1">Due date</p>
                                <p className="text-[13px] font-bold text-gray-900">
                                    {dueDate ? new Date(dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
                                </p>
                            </div>
                            <div className="col-span-2 pt-3 border-t border-gray-100">
                                <p className="text-[11px] text-gray-500 font-semibold mb-1">Address</p>
                                <p className="text-[13px] font-bold text-gray-900">{address}</p>
                            </div>
                        </div>

                        {/* Preview Items Table */}
                        <div className="border border-gray-200 rounded-xl overflow-hidden mb-6">
                            <table className="w-full text-[13px]">
                                <thead>
                                    <tr className="border-b border-gray-200">
                                        <th className="text-left font-semibold text-gray-500 px-5 py-3">Items</th>
                                        <th className="text-center font-semibold text-gray-500 px-3 py-3">QTY</th>
                                        <th className="text-center font-semibold text-gray-500 px-3 py-3">Rate</th>
                                        <th className="text-right font-semibold text-gray-500 px-5 py-3">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.filter(item => item.name || item.qty > 0).map((item, index, arr) => (
                                        <tr key={item.id} className={index !== arr.length - 1 ? "border-b border-gray-100" : ""}>
                                            <td className="px-5 py-3.5 font-bold text-gray-900">{item.name || '-'}</td>
                                            <td className="px-3 py-3.5 font-semibold text-gray-900 text-center">{item.qty}</td>
                                            <td className="px-3 py-3.5 font-semibold text-gray-900 text-center">{item.rate > 0 ? `$${item.rate}` : '-'}</td>
                                            <td className="px-5 py-3.5 font-bold text-gray-900 text-right">{item.qty * item.rate > 0 ? `$${(item.qty * item.rate).toLocaleString()}` : '-'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Preview Totals */}
                        <div className="flex justify-end">
                            <div className="w-[240px]">
                                <div className="flex justify-between py-2 text-[13px]">
                                    <span className="font-semibold text-gray-500">Subtotal</span>
                                    <span className="font-bold text-gray-900">{formatCurrency(subtotal)}</span>
                                </div>
                                <div className="flex justify-between py-2 text-[13px]">
                                    <span className="font-semibold text-gray-500">Discount</span>
                                    <span className="font-bold text-gray-900">$0</span>
                                </div>
                                <div className="flex justify-between py-2 text-[13px]">
                                    <span className="font-semibold text-gray-500">Tax</span>
                                    <span className="font-bold text-gray-900">$0</span>
                                </div>
                                <div className="flex justify-between py-4 text-[15px] border-t border-gray-200 mt-2">
                                    <span className="font-bold text-gray-500">Total</span>
                                    <span className="font-extrabold text-gray-900">{formatCurrency(subtotal)}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
