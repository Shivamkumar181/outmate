import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div
      className="min-h-screen w-full bg-[#09090b] text-zinc-100 flex"
      data-testid="app-layout"
    >
      <Sidebar />
      <main className="flex-1 min-w-0 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
