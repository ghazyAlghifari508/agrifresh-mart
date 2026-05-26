import { Link } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingBag, Search, Filter, Printer, ExternalLink, TrendingUp, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SellerOrders() {
  return (
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-custom-hairline flex items-center justify-between px-6">
          <h1 className="font-medium text-lg">Manajemen Pesanan</h1>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 md:p-8 flex-1 overflow-auto bg-custom-canvas">
          
          <div className="flex gap-4 border-b border-custom-hairline text-sm mb-6">
            <button className="pb-3 border-b-2 border-brand-green font-medium text-brand-teal-deep">Perlu Dikirim (12)</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Dalam Pengiriman</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Selesai</button>
            <button className="pb-3 text-muted-foreground hover:text-foreground">Dibatalkan</button>
          </div>

          <div className="flex justify-between items-center mb-6">
            <div className="relative w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Cari Resi atau Nama Pembeli..." className="pl-9 pr-4 py-2 w-full rounded-md border border-custom-hairline text-sm focus:outline-none" />
            </div>
            <Button variant="outline" className="flex items-center gap-2 h-9 text-sm">
              <Filter className="w-4 h-4" /> Filter
            </Button>
          </div>

          {/* Order Table */}
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-custom-surface-soft text-muted-foreground border-b border-custom-hairline">
                  <tr>
                    <th className="px-6 py-3 font-medium">Pembeli & Order ID</th>
                    <th className="px-6 py-3 font-medium">Produk</th>
                    <th className="px-6 py-3 font-medium">Kurir</th>
                    <th className="px-6 py-3 font-medium">Total</th>
                    <th className="px-6 py-3 font-medium text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-custom-hairline">
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium">Budi Santoso</p>
                      <p className="text-xs text-muted-foreground font-mono mt-1">AGR-2026-001</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">Tomat Cherry (10kg)</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded border border-gray-200">JNE REG</span>
                    </td>
                    <td className="px-6 py-4 font-bold text-brand-teal-deep">Rp 250.000</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <Button variant="outline" size="sm" className="h-8"><Printer className="w-4 h-4" /></Button>
                      <Button size="sm" className="bg-brand-teal-deep hover:bg-brand-teal text-white h-8">Kirim</Button>
                    </td>
                  </tr>
                  
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium">Resto Padang Makmur (B2B)</p>
                      <p className="text-xs text-muted-foreground font-mono mt-1">AGR-2026-002</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">Cabai Rawit Merah (50kg)</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100 font-medium">Cold Chain</span>
                    </td>
                    <td className="px-6 py-4 font-bold text-brand-teal-deep">Rp 2.500.000</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <Button variant="outline" size="sm" className="h-8"><Printer className="w-4 h-4" /></Button>
                      <Button size="sm" className="bg-brand-teal-deep hover:bg-brand-teal text-white h-8">Kirim</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
  );
}
