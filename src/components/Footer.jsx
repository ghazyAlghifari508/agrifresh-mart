import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="py-16 px-8 md:px-16 lg:px-24 bg-brand-teal-deep text-white border-t border-brand-teal-mid/30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Leaf className="h-6 w-6 text-brand-green" />
            <span className="font-bold text-xl tracking-tight text-white">AgriMarket</span>
          </Link>
        </div>
        
        <div className="lg:col-span-1">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-brand-green">Platform</h4>
          <ul className="space-y-3 text-sm font-medium text-gray-300">
            <li><Link to="/products" className="hover:text-white hover:underline transition-colors">Katalog Produk</Link></li>
            <li><Link to="/resources" className="hover:text-white hover:underline transition-colors">Edukasi Petani</Link></li>
            <li><Link to="/login" className="hover:text-white hover:underline transition-colors">Dashboard Pembeli</Link></li>
            <li><Link to="/login" className="hover:text-white hover:underline transition-colors">Dashboard Penjual</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-1">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-brand-green">Bisnis</h4>
          <ul className="space-y-3 text-sm font-medium text-gray-300">
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Mitra B2B</Link></li>
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Atur Stok</Link></li>
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Lacak Pesanan</Link></li>
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Tentang Kami</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-1">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-brand-green">Bantuan</h4>
          <ul className="space-y-3 text-sm font-medium text-gray-300">
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Hubungi Kami</Link></li>
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Blog & Artikel</Link></li>
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Pusat Bantuan</Link></li>
            <li><Link to="#" className="hover:text-white hover:underline transition-colors">Syarat Ketentuan</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-brand-green">Newsletter</h4>
          <p className="text-sm text-gray-300 mb-4">
            Dapatkan update terbaru tentang harga pasar dan panen musiman.
          </p>
          <form className="flex gap-3 mb-2">
            <input 
              type="email" 
              placeholder="Alamat Email" 
              className="flex-1 h-10 px-3 rounded-md border border-white/20 bg-white/10 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-brand-green transition-all"
            />
            <Button type="button" className="h-10 px-4 rounded-full bg-brand-green text-brand-teal-deep hover:bg-white font-semibold">
              Gabung
            </Button>
          </form>
          <p className="text-xs text-gray-400">Kami menjaga privasi Anda.</p>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400 font-medium">
          <p>© 2026 AgriMarket. Hak Cipta Dilindungi.</p>
          <div className="hidden md:block w-1 h-1 bg-gray-500 rounded-full"></div>
          <Link to="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
          <Link to="#" className="hover:text-white transition-colors">Syarat Layanan</Link>
        </div>
      </div>
    </footer>
  );
}
