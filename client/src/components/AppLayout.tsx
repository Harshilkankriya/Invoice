import { NavLink } from "react-router-dom";

const mainMenu = [
    {
        label: "Dashboard",
        to: "/dashboard",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
        ),
    },
    {
        label: "Transactions",
        to: "/transactions",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
        ),
    },
    {
        label: "My Wallet",
        to: "/wallet",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
            </svg>
        ),
    },
    {
        label: "Invoices",
        to: "/invoices/new",
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
        ),
    },
];

interface AppLayoutProps {
    children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="flex h-screen bg-[#f8faf9] font-sans text-gray-900">
            {/* ─── Sidebar ──────────────────────────────── */}
            <aside className="hidden lg:flex flex-col w-[300px] bg-white border-r border-gray-100 shrink-0">
                {/* Logo */}
                <div className="flex items-center gap-3 px-8 pt-8 pb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#ffffff] shadow-md"></div>
                    <span className="text-xl font-bold tracking-tight text-gray-900">Invoice</span>
                </div>

                {/* Profile Selector */}
                <div className="px-6 py-6">
                    <button className="w-full flex items-center justify-between p-3.5 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3.5">
                            <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white text-sm font-bold">
                                D
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-bold text-gray-900 leading-tight">Demo Account</p>
                                <p className="text-[11px] text-gray-500 font-medium tracking-wide">Business Account</p>
                            </div>
                        </div>
                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-6 overflow-y-auto space-y-8 mt-2">
                    <div>
                        <p className="px-3 mb-3 text-[12px] font-bold text-gray-400 uppercase tracking-widest">
                            MAIN MENU
                        </p>
                        <div className="space-y-0.5">
                            {mainMenu.map((item) => (
                                <NavLink
                                    key={item.label}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold transition-colors duration-150 ${isActive || (item.to.includes('/invoices') && window.location.pathname.startsWith('/invoices'))
                                            ? "bg-gray-50 text-gray-900 shadow-sm border border-gray-100"
                                            : "text-gray-500 hover:text-gray-800 hover:bg-gray-50/50 hover:shadow-sm"
                                        }`
                                    }
                                >
                                    {item.icon}
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                </nav>

                {/* Bottom Toggle */}
                <div className="p-5 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-600">Dark Mode</span>
                        <button className="w-10 h-5.5 bg-gray-200 rounded-full flex items-center p-0.5 transition-colors duration-300">
                            <div className="bg-white w-4.5 h-4.5 rounded-full shadow-sm"></div>
                        </button>
                    </div>
                </div>
            </aside>

            {/* ─── Main content ─────────────────────────── */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top bar */}
                <header className="flex items-center justify-between h-[88px] px-10 bg-white border-b border-gray-100 shrink-0">
                    {/* Search */}
                    <div className="hidden sm:flex items-center flex-1 max-w-[360px]">
                        <div className="relative w-full">
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search"
                                className="w-full pl-12 pr-5 py-3 text-[15px] font-medium bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400 transition-shadow"
                            />
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-6 ml-auto">
                        <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer relative">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                            </svg>
                            <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white"></span>
                        </button>


                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div >
    );
}
