import {
    LayoutDashboard,
    Plane,
    Ticket,
    Users,
    Settings,
} from "lucide-react";


export default function Sidebar() {
    return (
        <aside className="flex min-h-screen w-64 flex-col bg-slate-950 p-5 text-white">
            <h1 className="text-2xl font-bold">
                AIR<span className="text-amber-400">FLOW</span>
            </h1>
            <nav className="mt-10 space-y-2">
                <button className="flex items-center gap-3 rounded-lg bg-amber-400 px-4 py-3 font-semibold text-slate-950">
                    <LayoutDashboard size={18} />
                    Dashboard
                </button>
                <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white">
                    <Plane size={18} />
                    Flights
                </button>

                <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white">
                    <Ticket size={18} />
                    Bookings
                </button>

                <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white">
                    <Users size={18} />
                    Passengers
                </button>

                <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white">
                    <Settings size={18} />
                    Settings
                </button>
            </nav>
            <p className="mt-auto pt-8 text-xs text-slate-500">
                Airline Management System
            </p>
        </aside>
    )
}