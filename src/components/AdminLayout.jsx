import { Link, Outlet, useLocation } from "react-router-dom";
import { Users, AlertTriangle, ShieldCheck, TrendingUp, Search, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLayout() {
  const location = useLocation();
  const path = location.pathname;

  const navItems = [
    { path: "/admin/dashboard", icon: TrendingUp, label: "Overview" },
    { path: "/admin/verifikasi", icon: Users, label: "Verifikasi Penjual", badge: "3" },
    { path: "/admin/komplain", icon: AlertTriangle, label: "Dispute / Komplain" },
  ];

  return (
    <div className="min-h-screen bg-custom-canvas flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-custom-hairline flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-custom-hairline">
          <ShieldCheck className="w-5 h-5 text-brand-green mr-2" />
          <span className="font-bold text-lg tracking-tight text-brand-teal-deep">AgriAdmin</span>
        </div>
        <div className="p-4 flex-1">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = path === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-2.5 text-sm rounded-md transition-colors ${
                    isActive 
                      ? "bg-custom-surface text-brand-green-dark font-medium" 
                      : "text-muted-foreground hover:bg-custom-surface hover:text-foreground"
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                  {item.badge && (
                    <span className="ml-auto bg-brand-green text-brand-teal-deep text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="p-4 border-t border-custom-hairline">
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-3" /> Keluar
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-custom-hairline flex items-center justify-between px-6">
          <h1 className="font-medium text-lg">
            {path === "/admin/dashboard" && "Dashboard Super Admin"}
            {path === "/admin/verifikasi" && "Verifikasi Akun"}
            {path === "/admin/komplain" && "Pusat Resolusi"}
          </h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Cari data..." className="pl-9 pr-4 py-2 w-64 rounded-md border border-custom-hairline text-sm focus:outline-none" />
            </div>
            <div className="w-8 h-8 bg-brand-teal-deep rounded-full flex items-center justify-center font-bold text-white text-sm">
              SA
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 md:p-8 flex-1 overflow-auto bg-custom-canvas">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
