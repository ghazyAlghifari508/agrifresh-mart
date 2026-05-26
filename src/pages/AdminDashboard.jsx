import { Users, AlertTriangle, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";

export default function AdminDashboard() {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-1 text-foreground">Ringkasan Platform</h2>
        <p className="text-muted-foreground text-sm">Pantau metrik utama dan kelola ekosistem AgriMarket.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Total GMV (Bulan Ini)" 
          value="Rp 4.2M" 
          trend="12%" 
          isPositive={true}
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <StatCard 
          title="Total Penjual Aktif" 
          value="1,245" 
          trend="43 toko baru" 
          isPositive={true}
          trendText=""
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard 
          title="Menunggu Verifikasi" 
          value="3" 
          trend="Perlu tindakan segera" 
          isPositive={false}
          trendText=""
          icon={<AlertTriangle className="w-5 h-5" />}
        />
      </div>
    </>
  );
}
