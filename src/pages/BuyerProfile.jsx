import { Package, MapPin, User, Settings, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BuyerProfile() {
  return (
    <div className="bg-custom-canvas min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-brand-green-soft rounded-full flex items-center justify-center text-brand-teal-deep font-bold text-lg">
                BW
              </div>
              <div>
                <h3 className="font-medium">Budi Waluyo</h3>
                <p className="text-sm text-muted-foreground">budi.buyer@gmail.com</p>
              </div>
            </div>
            <nav className="space-y-1">
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-brand-teal-deep bg-brand-green-soft rounded-md">
                <Package className="w-4 h-4" /> Pesanan Saya
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md">
                <MapPin className="w-4 h-4" /> Alamat Pengiriman
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md">
                <User className="w-4 h-4" /> Pengaturan Akun
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50 mt-4 rounded-md">
                <LogOut className="w-4 h-4" /> Keluar
              </a>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3 space-y-6">
          <h2 className="text-2xl font-medium mb-4">Pesanan Saya</h2>

          {/* Status Tabs */}
          <div className="flex gap-6 border-b border-custom-hairline text-sm mb-6">
            <button className="pb-3 border-b-2 border-brand-green font-medium text-brand-teal-deep">Semua Pesanan</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Belum Bayar</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Diproses</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Dikirim</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Selesai</button>
          </div>

          {/* Order Item */}
          <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-custom-hairline">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded">DIKIRIM</span>
                <span className="text-sm text-muted-foreground">AGR-20260525-0001</span>
                <span className="text-sm text-muted-foreground">25 Mei 2026</span>
              </div>
              <span className="text-sm font-medium text-brand-teal-deep">Koperasi Lembang Makmur</span>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&q=80" alt="Tomat" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm">Tomat Cherry Segar Pilihan</h4>
                <p className="text-xs text-muted-foreground">5 kg x Rp 25.000</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">Total Belanja</p>
                <p className="font-semibold text-brand-teal-deep">Rp 125.000</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-custom-hairline">
              <Button variant="outline" className="text-sm">Lacak Resi</Button>
              <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep text-sm">Selesai Pesanan</Button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
