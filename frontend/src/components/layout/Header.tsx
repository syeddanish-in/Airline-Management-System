
import { Bell, Search } from "lucide-react";

export default function Header() {
    return (
        <header className="flex items-center justify-between bg-white p-5 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
                Dashboard
            </h2>

            <div className="flex items-center gap-5">
                <Search className="text-slate-500" />
                <Bell className="text-slate-500" />

                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 font-bold text-slate-950">
                        AD
                    </div>

                    <div>
                        <p className="text-sm font-semibold">Admin</p>
                        <p className="text-xs text-slate-500">Administrator</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
