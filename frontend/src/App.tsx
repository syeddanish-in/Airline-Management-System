
import StatCard from "./components/dashboard/StatCard";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import FlightTable from "./components/dashboard/FlightTable";
import RevenueChart from "./components/dashboard/RevenueChart";

function App() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-slate-100">
        <Header />

        <div className="p-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total Flights" value="120" />
            <StatCard title="Bookings" value="850" />
            <StatCard title="Passengers" value="640" />
            <StatCard title="Revenue" value="AED 250K" />
          </div>

          <RevenueChart />

          <FlightTable />
        </div>
      </main>
    </div>
  );
}

export default App;
