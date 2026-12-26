import { useEffect, useState } from "react";
import Sidebar, { NAV_ITEMS } from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AnalyzeTransaction from "./pages/AnalyzeTransaction.jsx";
import AboutModel from "./pages/AboutModel.jsx";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const navigate = (id) => {
    setPage(id);
    setMenuOpen(false);
  };

  const title = NAV_ITEMS.find((n) => n.id === page)?.label;

  return (
    <div className="min-h-screen">
      <Sidebar current={page} onNavigate={navigate} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="lg:pl-64">
        <Header title={title} onMenu={() => setMenuOpen(true)} />
        <main className="px-4 py-8 sm:px-8">
          {page === "dashboard" && <Dashboard onNavigate={navigate} />}
          {page === "analyze" && <AnalyzeTransaction />}
          {page === "about" && <AboutModel />}
        </main>
      </div>
    </div>
  );
}
