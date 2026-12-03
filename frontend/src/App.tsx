import { Button } from "@/components/ui/button";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold">
          Airline Management System
        </h1>

        <p className="text-muted-foreground">
          React + TypeScript + Tailwind + shadcn/ui
        </p>

        <Button>Explore Flights</Button>
      </div>
    </main>
  );
}

export default App;