import { Link } from "react-router-dom";
import { ChevronRight, Package, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeaturesSection() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 border-b bg-muted/30">
      <div className="text-center mb-16">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Keunggulan Kami</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Apa yang membuat kami berbeda?</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Koneksi langsung dari petani ke pembeli menghilangkan peran perantara, menguntungkan kedua belah pihak.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Kartu Kiri (Lebar 2 Kolom) */}
        <div className="md:col-span-2 relative flex flex-col h-full min-h-[400px] overflow-hidden rounded-none">
          <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800&auto=format&fit=crop" alt="Petani" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 p-10 flex flex-col h-full text-white">
            <p className="text-sm font-bold mb-4 uppercase tracking-wider text-gray-300">Langsung</p>
            <h3 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Koneksi dari petani ke pembeli</h3>
            <p className="text-gray-300 text-lg mb-8 max-w-md">Lewati perantara dan bertransaksi langsung dengan sumber utama. Petani sejahtera, Anda hemat biaya.</p>
            <div className="flex items-center gap-6 mt-auto">
              <Button variant="outline" className="rounded-full px-8 bg-transparent text-white border-white hover:bg-white hover:text-black">Pelajari</Button>
              <Link to="/about" className="font-semibold text-white hover:underline inline-flex items-center gap-1">
                Jelajahi <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
        
        {/* Kartu Tengah (Lebar 1 Kolom) */}
        <div className="md:col-span-1 relative flex flex-col h-full min-h-[400px] overflow-hidden rounded-none">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=500&auto=format&fit=crop" alt="Produk" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 p-10 flex flex-col h-full text-white">
            <Package className="w-8 h-8 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4 tracking-tight">Ribuan produk di satu tempat</h3>
            <p className="text-gray-300 mb-8">Temukan segalanya mulai dari sayuran harian hingga hasil panen spesifik kualitas ekspor.</p>
            <Link to="/products" className="font-semibold mt-auto text-white hover:underline inline-flex items-center gap-1">
              Jelajahi <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Kartu Kanan (Lebar 1 Kolom) */}
        <div className="md:col-span-1 relative flex flex-col h-full min-h-[400px] overflow-hidden rounded-none">
          <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=500&auto=format&fit=crop" alt="Keamanan" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 p-10 flex flex-col h-full text-white">
            <ShieldCheck className="w-8 h-8 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4 tracking-tight">Transaksi aman dan terpercaya</h3>
            <p className="text-gray-300 mb-8">Sistem pembayaran Escrow yang menjamin dana aman hingga barang tiba di tujuan.</p>
            <Link to="/security" className="font-semibold mt-auto text-white hover:underline inline-flex items-center gap-1">
              Jelajahi <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
