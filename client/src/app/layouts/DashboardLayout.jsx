// Frame around every signed-in page: sidebar, header, and the page itself.
import { Outlet } from "react-router-dom";

import Header from "../../components/layouts/Header.jsx";
import Sidebar from "../../components/layouts/Sidebar.jsx";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
