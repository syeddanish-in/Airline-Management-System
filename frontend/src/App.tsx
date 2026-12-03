import StatCard from "./components/dashboard/StatCard";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

function App() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-slate-100">
        <Header />
        <div className="p-6">
          <StatCard />
        </div>
      </main>
    </div>
  );
}

export default App;