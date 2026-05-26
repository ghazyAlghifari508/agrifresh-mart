import { Link } from "react-router-dom";
import { Plus, Search, Edit, Trash2, LayoutDashboard, Package, ShoppingBag, Settings, LogOut, MoreVertical, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SellerProducts() {
  return (
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-custom-hairline flex items-center justify-between px-6">
          <h1 className="font-medium text-lg">Manajemen Produk</h1>
          <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold h-9 px-4 rounded-md flex items-center gap-2">
            <Plus className="w-4 h-4" /> Tambah Produk
          </Button>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 md:p-8 flex-1 overflow-auto bg-custom-canvas">
          
          <div className="flex justify-between items-center mb-6">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Cari produk..." className="pl-9 pr-4 py-2 w-full rounded-md border border-custom-hairline text-sm focus:outline-none" />
            </div>
            <div className="flex gap-2">
              <select className="border border-custom-hairline rounded-md text-sm px-3 py-2 bg-white">
                <option>Semua Kategori</option>
                <option>Sayuran</option>
                <option>Buah-buahan</option>
                <option>Saprodi</option>
              </select>
            </div>
          </div>

          {/* Product Table */}
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-custom-surface-soft text-muted-foreground border-b border-custom-hairline">
                  <tr>
                    <th className="px-6 py-3 font-medium">Info Produk</th>
                    <th className="px-6 py-3 font-medium">Kategori</th>
                    <th className="px-6 py-3 font-medium">Harga</th>
                    <th className="px-6 py-3 font-medium">Stok</th>
                    <th className="px-6 py-3 font-medium text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-custom-hairline">
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded border border-custom-hairline overflow-hidden">
                         <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=100&q=80" alt="Tomat" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium">Tomat Cherry Segar Pilihan</p>
                        <p className="text-xs text-brand-green-dark">Tersedia Harga B2B (Grosir)</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">Sayuran</td>
                    <td className="px-6 py-4 font-medium">Rp 25.000 <span className="text-xs font-normal text-muted-foreground">/ kg</span></td>
                    <td className="px-6 py-4">120 kg</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-muted-foreground hover:text-brand-teal-deep p-1"><Edit className="w-4 h-4" /></button>
                      <button className="text-muted-foreground hover:text-red-500 p-1 ml-2"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded border border-custom-hairline overflow-hidden">
                         <img src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=100&q=80" alt="Wortel" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium">Wortel Berastagi Super</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">Sayuran</td>
                    <td className="px-6 py-4 font-medium">Rp 12.000 <span className="text-xs font-normal text-muted-foreground">/ kg</span></td>
                    <td className="px-6 py-4 text-red-500 font-medium">3 kg (Habis)</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-muted-foreground hover:text-brand-teal-deep p-1"><Edit className="w-4 h-4" /></button>
                      <button className="text-muted-foreground hover:text-red-500 p-1 ml-2"><Trash2 className="w-4 h-4" /></button>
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
