export default function Wallet() {
    return (
        <div className="flex flex-col h-full bg-[#f8faf9] text-gray-900 font-sans">
            {/* Page Header */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-gray-100 bg-white shrink-0">
                <div>
                    <h1 className="text-[26px] font-bold tracking-tight">My Wallet</h1>
                    <p className="text-[14px] text-gray-500 font-medium tracking-wide mt-1">Manage your connected accounts and cards.</p>
                </div>
                <div>
                    <button className="flex items-center gap-2 px-5 py-2 text-[13px] font-bold text-[#1e3a5f] bg-[#bfdbfe] rounded-full hover:bg-[#93c5fd] transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Add Payment Method
                    </button>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                <div className="max-w-[1200px] mx-auto space-y-10">

                    {/* Primary Balance Section */}
                    <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2d4a7f] rounded-[32px] p-10 text-white shadow-lg relative overflow-hidden">
                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 -m-16 w-64 h-64 rounded-full bg-white opacity-5"></div>
                        <div className="absolute bottom-0 right-32 -m-8 w-32 h-32 rounded-full bg-white opacity-5"></div>

                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div>
                                <p className="text-blue-200 font-medium tracking-wider text-[13px] uppercase mb-2">Available Balance</p>
                                <h2 className="text-[48px] font-bold tracking-tight">$94,250.00</h2>
                            </div>
                            <div className="flex items-center gap-3">
                                <button className="px-6 py-3 bg-white text-[#1e3a5f] text-[14px] font-bold rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
                                    Withdraw Funds
                                </button>
                                <button className="px-6 py-3 bg-[#ffffff20] border border-[#ffffff40] text-white text-[14px] font-bold rounded-xl hover:bg-[#ffffff30] transition-colors">
                                    Transfer
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Connected Accounts Section */}
                    <div>
                        <h3 className="text-[18px] font-bold text-gray-900 mb-5">Connected Methods</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Bank Account */}
                            <div className="bg-white border border-gray-100 rounded-[24px] p-6 shadow-sm flex flex-col justify-between min-h-[160px] group cursor-pointer hover:border-gray-200 transition-colors">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                                            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-[15px] font-bold text-gray-900">Chase Business Checking</p>
                                            <p className="text-[13px] font-semibold text-gray-500 mt-0.5">•••• 4589</p>
                                        </div>
                                    </div>
                                    <span className="bg-gray-100 text-gray-600 text-[11px] font-bold px-2 py-1 rounded-md">Default</span>
                                </div>
                                <div className="mt-4 flex justify-end">
                                    <button className="text-[13px] font-bold text-gray-400 hover:text-gray-900 transition-colors opacity-0 group-hover:opacity-100">
                                        Edit
                                    </button>
                                </div>
                            </div>

                            {/* Credit Card */}
                            <div className="bg-white border border-gray-100 rounded-[24px] p-6 shadow-sm flex flex-col justify-between min-h-[160px] group cursor-pointer hover:border-gray-200 transition-colors">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
                                            <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-[15px] font-bold text-gray-900">Mastercard</p>
                                            <p className="text-[13px] font-semibold text-gray-500 mt-0.5">•••• 9912 • Expires 08/26</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex justify-end">
                                    <button className="text-[13px] font-bold text-gray-400 hover:text-gray-900 transition-colors opacity-0 group-hover:opacity-100">
                                        Edit
                                    </button>
                                </div>
                            </div>

                            {/* Stripe Account */}
                            <div className="bg-white border border-gray-100 rounded-[24px] p-6 shadow-sm flex flex-col justify-between min-h-[160px] group cursor-pointer hover:border-gray-200 transition-colors">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center font-bold text-indigo-600 text-lg">
                                            S
                                        </div>
                                        <div>
                                            <p className="text-[15px] font-bold text-gray-900">Stripe Account</p>
                                            <p className="text-[13px] font-semibold text-gray-500 mt-0.5">Connected • Auto-sweep on</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex justify-end">
                                    <button className="text-[13px] font-bold text-gray-400 hover:text-gray-900 transition-colors opacity-0 group-hover:opacity-100">
                                        Edit
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
