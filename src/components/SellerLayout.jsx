import { Link, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingBag, TrendingUp, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SellerLayout() {
  const location = useLocation();
  const path = location.pathname;

  const navItems = [
    { path: "/seller/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/seller/products", icon: Package, label: "Produk Saya" },
    { path: "/seller/orders", icon: ShoppingBag, label: "Pesanan", badge: "3" },
    { path: "/seller/analytics", icon: TrendingUp, label: "Analitik" },
    { path: "/seller/settings", icon: Settings, label: "Pengaturan Toko" },
  ];

  return (
    <div className="min-h-screen bg-custom-canvas flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-custom-hairline flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-custom-hairline">
          <span className="font-bold text-lg tracking-tight text-brand-teal-deep">AgriMarket Seller</span>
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
      <Outlet />
    </div>
  );
}
