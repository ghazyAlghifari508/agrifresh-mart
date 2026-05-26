import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function StatsSection() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 bg-brand-teal-deep text-white">
      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        <div>
          <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-2">Pertumbuhan</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight max-w-md">Angka yang berbicara untuk diri mereka sendiri.</h2>
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-gray-300 mb-6 text-lg">
            AgriMarket tumbuh pesat karena petani dan pembeli mempercayai platform ini. Transaksi nyata. Hasil nyata. Dampak nyata.
          </p>
          <div>
            <Link to="/register">
              <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold h-11 px-8 rounded-full">
                Bergabung
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Kolom 1 (Tinggi Penuh) */}
        <div className="border border-white/20 bg-white/5 p-10 flex flex-col justify-between min-h-[400px] md:min-h-[600px]">
          <h3 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-4">2,400+</h3>
          <div>
            <p className="font-bold text-2xl mb-2 text-white">Petani Aktif</p>
            <p className="text-base text-gray-400 leading-relaxed">Produsen dari berbagai daerah secara aktif memasarkan panen mereka setiap hari.</p>
          </div>
        </div>
        
        {/* Kolom 2 */}
        <div className="flex flex-col gap-6 h-full">
          <div className="flex-1 min-h-[250px] border border-white/20 bg-muted overflow-hidden">
            <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80" alt="Ladang Pertanian" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 border border-white/20 bg-white/5 p-8 flex flex-col justify-between min-h-[250px]">
            <h3 className="text-5xl md:text-6xl font-bold text-white tracking-tighter mb-2">45K+</h3>
            <div>
              <p className="font-bold text-xl mb-1 text-white">Transaksi Bulanan</p>
              <p className="text-sm text-gray-400">Pembeli dan penjual bertransaksi setiap hari.</p>
            </div>
          </div>
        </div>
        
        {/* Kolom 3 */}
        <div className="flex flex-col gap-6 h-full">
          <div className="flex-1 border border-white/20 bg-white/5 p-8 flex flex-col justify-between min-h-[250px]">
            <h3 className="text-5xl md:text-6xl font-bold text-white tracking-tighter mb-2">18K+</h3>
            <div>
              <p className="font-bold text-xl mb-1 text-white">Produk Tersedia</p>
              <p className="text-sm text-gray-400">Segala jenis sayur, buah, hingga kebutuhan tanam.</p>
            </div>
          </div>
          <div className="flex-1 min-h-[250px] border border-white/20 bg-muted overflow-hidden">
            <img src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800&q=80" alt="Sayuran Segar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
