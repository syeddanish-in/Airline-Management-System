import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

function App() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-slate-100">
        <Header />
      </main> 
    </div>
  );
}

export default App;