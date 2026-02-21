import { useQuery } from "@tanstack/react-query";
import { getDashboardMetrics, getDashboardChart } from "../api/dashboard";
import { fetchInvoices } from "../api/invoices";

export default function Dashboard() {
    // Fetch metrics
    const { data: metricsData, isLoading: metricsLoading } = useQuery({
        queryKey: ['dashboardMetrics'],
        queryFn: getDashboardMetrics
    });

    // Fetch chart data
    const { data: chartData, isLoading: chartLoading } = useQuery({
        queryKey: ['dashboardChart'],
        queryFn: getDashboardChart
    });

    // Fetch recent invoices
    const { data: invoicesData, isLoading: invoicesLoading } = useQuery({
        queryKey: ['invoices'],
        queryFn: async () => {
            const res = await fetchInvoices();
            return res.slice(0, 5); // Just get top 5 latest
        }
    });

    // Format metrics for the render grid
    const renderMetrics = [
        {
            title: "Total Revenue",
            value: metricsData ? `$${metricsData.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "$0.00",
            trend: "+12.5%", positive: true, icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: "Outstanding",
            value: metricsData ? `$${metricsData.outstanding.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "$0.00",
            trend: "-2.4%", positive: false, icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            )
        },
        {
            title: "Paid this Month",
            value: metricsData ? `$${metricsData.paidThisMonth.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "$0.00",
            trend: "+8.1%", positive: true, icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: "Active Clients",
            value: metricsData ? metricsData.activeClients.toString() : "0",
            trend: "+4.2%", positive: true, icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            )
        }
    ];

    const formatChartHeight = (amount: number, maxAmount: number) => {
        if (!maxAmount) return 0;
        return (amount / maxAmount) * 100;
    };

    // Calculate max to correctly size bars
    const maxChartValue = chartData && chartData.length ? Math.max(...chartData) : 1;

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Paid': return 'bg-green-50 text-green-700 border-green-200';
            case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'Overdue': return 'bg-red-50 text-red-700 border-red-200';
            default: return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#f8faf9] text-gray-900 font-sans">
            {/* Page Header */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-gray-100 bg-white shrink-0">
                <div>
                    <h1 className="text-[26px] font-bold tracking-tight">Dashboard Overview</h1>
                    <p className="text-[14px] text-gray-500 font-medium tracking-wide mt-1">Welcome back, here's your business summary.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-5 py-2 text-[13px] font-bold text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        Download Report
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 text-[13px] font-bold text-[#1e3a5f] bg-[#bfdbfe] rounded-full hover:bg-[#93c5fd] transition-colors shadow-sm">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Create Invoice
                    </button>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                <div className="max-w-[1600px] w-full mx-auto space-y-12">

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                        {metricsLoading ? (
                            <div className="col-span-1 sm:col-span-2 xl:col-span-4 h-32 flex items-center justify-center text-gray-500">Loading metrics...</div>
                        ) : (
                            renderMetrics.map((metric, idx) => (
                                <div key={idx} className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600">
                                            {metric.icon}
                                        </div>
                                        <div className={`flex items-center gap-1 text-[13px] font-bold px-2.5 py-1 rounded-lg ${metric.positive ? 'text-blue-700 bg-blue-50' : 'text-red-700 bg-red-50'}`}>
                                            {metric.positive ? (
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                                </svg>
                                            ) : (
                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 4.5l-15 15m0 0h11.25m-11.25 0V8.25" />
                                                </svg>
                                            )}
                                            {metric.trend}
                                        </div>
                                    </div>
                                    <h3 className="text-[14px] font-semibold text-gray-500 mb-2">{metric.title}</h3>
                                    <p className="text-[28px] font-extrabold text-gray-900 tracking-tight">{metric.value}</p>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                        {/* Fake Chart / Revenue Analytics */}
                        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-[20px] font-bold text-gray-900">Revenue Analytics</h2>
                                <select className="text-[13px] font-semibold text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none">
                                    <option>This Year</option>
                                    <option>Last Year</option>
                                    <option>All Time</option>
                                </select>
                            </div>

                            {/* CSS Bar Chart Mockup */}
                            <div className="h-[280px] flex items-end justify-between gap-2 lg:gap-6 px-2">
                                {chartLoading ? (
                                    <div className="w-full h-full flex items-center justify-center text-gray-500">Loading chart data...</div>
                                ) : (
                                    (chartData || new Array(12).fill(0)).map((amount: number, i: number) => (
                                        <div key={i} className="w-full flex flex-col items-center gap-3">
                                            <div className="w-full bg-[#f0f4f8] rounded-t-lg relative group transition-colors hover:bg-blue-50" style={{ height: '100%' }}>
                                                <div
                                                    className="absolute bottom-0 w-full bg-[#1e3a5f] rounded-t-lg"
                                                    style={{ height: `${formatChartHeight(amount, maxChartValue)}%` }}
                                                ></div>
                                                {/* Hover Tooltip */}
                                                <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg shadow-xl pointer-events-none transition-opacity z-10 whitespace-nowrap">
                                                    ${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                                </div>
                                            </div>
                                            <span className="text-[12px] font-semibold text-gray-400">
                                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Recent Activity List Sidebar */}
                        <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                            <h2 className="text-[20px] font-bold text-gray-900 mb-8">Quick Actions</h2>

                            <div className="space-y-4">
                                <button className="w-full flex items-center justify-between p-4 bg-[#f8faf9] border border-gray-100 rounded-2xl hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 group-hover:border-blue-400 group-hover:text-blue-700 transition-colors">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                            </svg>
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[14px] font-bold text-gray-900">Add New Client</p>
                                            <p className="text-[12px] font-medium text-gray-500">Create a customer profile</p>
                                        </div>
                                    </div>
                                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>

                                <button className="w-full flex items-center justify-between p-4 bg-[#f8faf9] border border-gray-100 rounded-2xl hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 group-hover:border-blue-400 group-hover:text-blue-700 transition-colors">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                                            </svg>
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[14px] font-bold text-gray-900">Record Payment</p>
                                            <p className="text-[12px] font-medium text-gray-500">Log incoming standard payments</p>
                                        </div>
                                    </div>
                                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>

                                <button className="w-full flex items-center justify-between p-4 bg-[#f8faf9] border border-gray-100 rounded-2xl hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 group-hover:border-blue-400 group-hover:text-blue-700 transition-colors">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.054-2.073.016-1.077.108-2.056.4-2.923.83-1.033.513-1.782 1.353-2.153 2.502-.137.424-.528.694-.972.694H1.5M10.34 15.84a5.004 5.004 0 005.122-3.834M10.34 15.84c.642.56 1.488.94 2.458.94h1.59c.734 0 1.346-.226 1.836-.593a3.504 3.504 0 001.325-2.825m-6.33-11.458c-.688.06-1.386.054-2.073-.016-1.077-.108-2.056-.4-2.923-.83-1.033-.513-1.782-1.353-2.153-2.502-.137-.424-.528-.694-.972-.694H1.5M15.462 4.382a5.004 5.004 0 00-5.122 3.834m5.122-3.834c.642-.56 1.488-.94 2.458-.94h1.59c.734 0 1.346.226 1.836.593.68.51 1.144 1.258 1.324 2.12" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0 0v3.75m0-3.75h3.75m-3.75 0H8.25" />
                                            </svg>
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[14px] font-bold text-gray-900">Settings</p>
                                            <p className="text-[12px] font-medium text-gray-500">Update business information</p>
                                        </div>
                                    </div>
                                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Recent Invoices Table */}
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 lg:p-10 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-[20px] font-bold text-gray-900">Recent Invoices</h2>
                            <button className="text-[14px] font-bold text-gray-600 hover:text-blue-700 transition-colors">
                                View All
                            </button>
                        </div>

                        <div className="border border-gray-200 rounded-xl overflow-x-auto">
                            <table className="w-full text-left border-collapse whitespace-nowrap min-w-[700px]">
                                <thead>
                                    <tr className="border-b border-gray-200 bg-gray-50/50">
                                        <th className="px-6 py-4 text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Invoice ID</th>
                                        <th className="px-6 py-4 text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Client</th>
                                        <th className="px-6 py-4 text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-4 text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-4 text-[12px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-[12px] font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoicesLoading ? (
                                        <tr><td colSpan={6} className="px-6 py-4 text-center text-gray-500">Loading invoices...</td></tr>
                                    ) : (
                                        (invoicesData || []).map((inv: any, index: number) => (
                                            <tr key={index} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 text-[14px] font-bold text-gray-900">{inv.invoiceNumber}</td>
                                                <td className="px-6 py-4 text-[14px] font-semibold text-gray-700 flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-[#dbeafe] flex items-center justify-center text-blue-700 font-bold text-[12px]">
                                                        {inv.customerName.charAt(0)}
                                                    </div>
                                                    {inv.customerName}
                                                </td>
                                                <td className="px-6 py-4 text-[13px] font-semibold text-gray-600">{new Date(inv.issueDate).toLocaleDateString()}</td>
                                                <td className="px-6 py-4 text-[14px] font-bold text-gray-900">${inv.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-bold border ${getStatusStyle(inv.status)}`}>
                                                        {inv.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button className="text-gray-400 hover:text-blue-700 transition-colors">
                                                        <svg className="w-5 h-5 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
