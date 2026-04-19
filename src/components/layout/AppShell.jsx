import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";
import MainHeader from "./MainHeader";

function AppShell() {
  return (
    <div className="min-h-screen bg-hero-glow pb-28">
      <MainHeader />
      <main className="shell-container py-6 sm:py-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

export default AppShell;
