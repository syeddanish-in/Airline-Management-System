import flights from "../../data/flights";

export default function FlightTable() {
    return (
        <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">

            <h2 className="text-lg font-bold text-slate-900">
                Recent Flights
            </h2>

            <p className="mt-1 text-sm text-slate-500">
                Overview of scheduled flights
            </p>
            <table className="mt-6 w-full text-left">
                <thead>
                    <tr className="border-b text-sm text-slate-500">
                        <th className="p-3">Flight</th>
                        <th className="p-3">Route</th>
                        <th className="p-3">Departure</th>
                        <th className="p-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {flights.map((flight) => (
                        <tr key={flight.number} className="border-b text-sm">
                            <td className="p-3 font-semibold">{flight.number}</td>
                            <td className="p-3">{flight.route}</td>
                            <td className="p-3">{flight.departure}</td>
                            <td> <span className={`rounded-full px-3 py-1 text-xs font-semibold ${flight.status === "Delayed" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                                }`}>{flight.status}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}
