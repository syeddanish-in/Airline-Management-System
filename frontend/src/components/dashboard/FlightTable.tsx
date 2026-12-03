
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
                    <tr className="border-b text-sm">
                        <td className="p-3 font-semibold">EK503</td>
                        <td className="p-3">Dubai → London</td>
                        <td className="p-3">10:30 AM</td>
                        <td className="p-3">
                            <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
                                On Time
                            </span>
                        </td>
                    </tr>
                    <tr className="border-b text-sm">
                        <td className="p-3 font-semibold">EK215</td>
                        <td className="p-3">Dubai → New York</td>
                        <td className="p-3">11:45 AM</td>
                        <td className="p-3">
                            <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
                                On Time
                            </span>
                        </td>
                    </tr>

                    <tr className="border-b text-sm">
                        <td className="p-3 font-semibold">EK512</td>
                        <td className="p-3">Dubai → Mumbai</td>
                        <td className="p-3">01:20 PM</td>
                        <td className="p-3">
                            <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                                Delayed
                            </span>
                        </td>
                    </tr>
                </tbody>
            </table>

        </div>
    );
}
