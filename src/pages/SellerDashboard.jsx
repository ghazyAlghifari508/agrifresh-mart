import { AlertCircle, DollarSign, ShoppingBag, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/StatCard";

export default function SellerDashboard() {
  return (
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-custom-hairline flex items-center justify-between px-6">
          <h1 className="font-medium text-lg">Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center font-bold text-brand-teal-deep text-sm">
              KL
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 md:p-8 flex-1 overflow-auto bg-custom-canvas">
          
          <div className="mb-8 bg-custom-surface-feature border border-brand-green rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-brand-green-dark mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-brand-teal-deep text-sm">Verifikasi Berhasil</h4>
              <p className="text-brand-teal text-sm mt-1">Toko Koperasi Lembang Makmur telah diverifikasi. Anda sekarang dapat menerima pesanan B2B dan RFQ.</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard title="Pendapatan (Bulan Ini)" value="Rp 12.500.000" trend="+15%" icon={<DollarSign className="w-5 h-5" />} />
            <StatCard title="Pesanan Baru" value="12" trend="+4" icon={<ShoppingBag className="w-5 h-5" />} />
            <StatCard title="Total Produk Aktif" value="45" icon={<Package className="w-5 h-5" />} trend="" />
          </div>

          {/* Recent Orders */}
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-custom-hairline flex justify-between items-center">
              <h3 className="font-medium">Pesanan Terbaru</h3>
              <Button variant="ghost" className="text-sm text-brand-green-dark hover:text-brand-green-dark h-8">Lihat Semua</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-custom-surface-soft text-muted-foreground border-b border-custom-hairline">
                  <tr>
                    <th className="px-6 py-3 font-medium">Order ID</th>
                    <th className="px-6 py-3 font-medium">Pembeli</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Total</th>
                    <th className="px-6 py-3 font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-custom-hairline">
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs">AGR-2026-001</td>
                    <td className="px-6 py-4">Budi Santoso</td>
                    <td className="px-6 py-4">
                      <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Perlu Dikirim</span>
                    </td>
                    <td className="px-6 py-4 font-medium">Rp 250.000</td>
                    <td className="px-6 py-4">
                      <Button size="sm" className="h-8 rounded-full bg-brand-teal-deep hover:bg-brand-teal text-white">Proses</Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs">AGR-2026-002</td>
                    <td className="px-6 py-4">Resto Padang Makmur (B2B)</td>
                    <td className="px-6 py-4">
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Dikirim</span>
                    </td>
                    <td className="px-6 py-4 font-medium">Rp 1.250.000</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="outline" className="h-8 rounded-full text-xs">Lacak</Button>
                    </td>
                  </tr>
                  <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs">AGR-2026-003</td>
                    <td className="px-6 py-4">Siti Aminah</td>
                    <td className="px-6 py-4">
                      <span className="bg-brand-green-soft text-brand-green-dark text-xs font-medium px-2.5 py-0.5 rounded-full">Selesai</span>
                    </td>
                    <td className="px-6 py-4 font-medium">Rp 85.000</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="outline" className="h-8 rounded-full text-xs">Detail</Button>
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
