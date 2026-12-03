
import { useState } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const revenueData = [
    { month: "Jan", revenue: 12000 },
    { month: "Feb", revenue: 18000 },
    { month: "Mar", revenue: 15000 },
    { month: "Apr", revenue: 25000 },
    { month: "May", revenue: 22000 },
    { month: "Jun", revenue: 32000 },
];

export default function RevenueChart() {
    const [months, setMonths] = useState(6);

    const filteredData = revenueData.slice(-months);

    return (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                    Revenue Overview
                </h2>

                <div className="flex gap-2">
                    <button
                        onClick={() => setMonths(3)}
                        className={`rounded-lg px-3 py-2 text-sm ${months === 3
                                ? "bg-amber-100 font-semibold text-amber-700"
                                : "bg-slate-100"
                            }`}
                    >
                        3 Months
                    </button>

                    <button
                        onClick={() => setMonths(6)}
                        className={`rounded-lg px-3 py-2 text-sm ${months === 6
                                ? "bg-amber-100 font-semibold text-amber-700"
                                : "bg-slate-100"
                            }`}
                    >
                        6 Months
                    </button>
                </div>
            </div>

            <p className="mt-1 text-sm text-slate-500">
                Monthly revenue performance
            </p>

            <div className="mt-6 h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={filteredData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#f59e0b"
                            fill="#fef3c7"
                            strokeWidth={3}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
