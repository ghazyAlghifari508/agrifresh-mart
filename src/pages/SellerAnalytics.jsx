import { Download, TrendingUp, Users, Eye, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/StatCard";

export default function SellerAnalytics() {
  return (
    <main className="flex-1 flex flex-col">
      <header className="h-16 bg-white border-b border-custom-hairline flex items-center justify-between px-6">
        <h1 className="font-medium text-lg">Analitik Toko</h1>
        <Button variant="outline" className="h-9 flex items-center gap-2">
          <Download className="w-4 h-4" /> Unduh Laporan
        </Button>
      </header>

      <div className="p-6 md:p-8 flex-1 overflow-auto bg-custom-canvas">
        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <select className="border border-custom-hairline rounded-md text-sm px-3 py-2 bg-white min-w-[150px]">
            <option>7 Hari Terakhir</option>
            <option>30 Hari Terakhir</option>
            <option>Bulan Ini</option>
            <option>Tahun Ini</option>
          </select>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Pendapatan" 
            value="Rp 18.5M" 
            trend="12.5%" 
            isPositive={true}
            trendText="vs periode lalu"
          />
          <StatCard 
            title="Pesanan Sukses" 
            value="142" 
            trend="5.2%" 
            isPositive={true}
            trendText="vs periode lalu"
          />
          <StatCard 
            title="Kunjungan Toko" 
            value="3,450" 
            trend="-2.1%" 
            isPositive={false}
            trendText="vs periode lalu"
          />
          <StatCard 
            title="Tingkat Konversi" 
            value="4.1%" 
            trend="0.8%" 
            isPositive={true}
            trendText="vs periode lalu"
          />
        </div>

        {/* Charts / Tables placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm h-80 flex flex-col justify-center items-center text-center">
            <TrendingUp className="w-12 h-12 text-gray-300 mb-4" />
            <p className="text-muted-foreground">Grafik Tren Penjualan akan muncul di sini</p>
            <p className="text-xs text-gray-400 mt-2">Memerlukan integrasi library grafik seperti Recharts</p>
          </div>
          <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm">
            <h3 className="font-medium mb-4 border-b pb-4 border-custom-hairline">Produk Terlaris</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded">
                    <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=100&q=80" alt="Tomat" className="w-full h-full object-cover rounded" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Tomat Cherry Segar</p>
                    <p className="text-xs text-muted-foreground">Terjual 450 kg</p>
                  </div>
                </div>
                <span className="font-medium text-sm">Rp 11.2M</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded">
                    <img src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=100&q=80" alt="Wortel" className="w-full h-full object-cover rounded" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Wortel Berastagi</p>
                    <p className="text-xs text-muted-foreground">Terjual 320 kg</p>
                  </div>
                </div>
                <span className="font-medium text-sm">Rp 3.8M</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
