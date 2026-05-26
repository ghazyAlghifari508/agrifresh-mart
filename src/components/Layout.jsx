import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { Leaf, Search, ShoppingCart, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const userInfoStr = localStorage.getItem('userInfo');
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('token');
    navigate('/login');
  };
  return (
    <div className="min-h-screen bg-custom-canvas text-foreground flex flex-col font-sans">
      {/* Promo Banner */}
      {!isLandingPage && (
        <div className="bg-brand-teal-deep text-white py-2 px-4 text-center text-[13px] font-medium tracking-wide">
          AgriMarket MVP is live! Dapatkan gratis ongkir untuk 1000 pembeli pertama.
        </div>
      )}
      
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-custom-canvas border-b border-custom-hairline h-16 px-4 md:px-8 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex-1 flex items-center">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-brand-green" />
            <span className="font-bold text-lg tracking-tight text-brand-teal-deep">AgriMarket</span>
          </Link>
        </div>
          
        {/* Center: Navigation */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-8 text-[14px] font-medium text-muted-foreground">
          {userInfo && (
            <>
              <Link to="/products" className="hover:text-foreground transition-colors">Produk</Link>
              <Link to="/edukasi" className="hover:text-foreground transition-colors">Edukasi</Link>
            </>
          )}
        </nav>

        {/* Right: Actions */}
        <div className="flex-1 flex items-center justify-end gap-2 md:gap-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors p-2">
            <Search className="h-5 w-5" />
          </button>
          <Link to="/cart" className="text-muted-foreground hover:text-foreground transition-colors p-2 relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-1 right-0 w-4 h-4 bg-brand-green text-[10px] font-bold text-brand-teal-deep rounded-full flex items-center justify-center">2</span>
          </Link>
          {userInfo ? (
            <div className="hidden md:flex items-center gap-3 ml-2 border-l border-custom-hairline pl-4">
              <span className="text-sm font-medium text-brand-teal-deep mr-2">Halo, {userInfo.name.split(' ')[0]}</span>
              
              {userInfo.role === 'admin' && (
                <Link to="/admin/dashboard" className="text-sm text-brand-green-dark hover:underline">Dashboard</Link>
              )}
              {userInfo.role === 'seller' && (
                <Link to="/seller/dashboard" className="text-sm text-brand-green-dark hover:underline">Toko Saya</Link>
              )}
              {userInfo.role === 'buyer' && (
                <Link to="/profile" className="text-sm text-brand-green-dark hover:underline">Profil</Link>
              )}

              <button onClick={handleLogout} className="text-muted-foreground hover:text-red-500 transition-colors p-2 ml-2">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3 ml-2 border-l border-custom-hairline pl-4">
              <Link to="/login" className="text-[14px] font-medium hover:text-brand-green-dark transition-colors px-2">Masuk</Link>
              <Link to="/register">
                <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full px-5 py-2 h-auto text-[14px]">
                  Daftar Gratis
                </Button>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
