import { Outlet } from "react-router-dom";
import { AdminNavigation } from "./AdminNavigation";

export function AdminLayout() {
  return (
    <div className="h-screen bg-gray-50 flex">
      <AdminNavigation />
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
