import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Sprout, Tractor, Package, TrendingUp, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-brand-teal-deep text-white px-4 py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle background glow/gradient effect */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] bg-brand-teal opacity-30 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-[72px] leading-[1.10] tracking-[-1.5px] font-medium mb-6">
              Satu platform. <br />
              <span className="text-brand-green-soft">Potensi agrikultur tanpa batas.</span>
            </h1>
            <p className="text-[18px] leading-[1.50] text-gray-300 mb-10 max-w-xl">
              AgriMarket menghubungkan petani, pembeli, dan pemasok saprodi secara langsung. 
              Akses hasil panen segar dan saprodi terbaik dengan harga yang adil.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep text-[14px] font-semibold h-12 px-8 rounded-full">
                Mulai Belanja Gratis
              </Button>
              <Button variant="outline" className="border-custom-hairline-dark text-white hover:bg-white/10 text-[14px] font-semibold h-12 px-8 rounded-full bg-transparent">
                Hubungi Penjualan B2B
              </Button>
            </div>
          </div>
          
          {/* Aesthetic Agriculture Card */}
          <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto">
            <div className="border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl relative transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 aspect-[4/3] bg-gray-900">
              <img 
                src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80" 
                alt="Pertanian Modern" 
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-deep/90 via-brand-teal-deep/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-block bg-brand-green text-brand-teal-deep font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                  Terverifikasi
                </div>
                <p className="text-white font-medium text-lg leading-snug">Hubungkan hasil panen lokal terbaik langsung ke bisnis Anda.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Navigation Tiles */}
      <section className="py-12 bg-custom-canvas border-b border-custom-hairline">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-lg border border-custom-hairline hover:shadow-sm hover:border-gray-300 transition-all cursor-pointer group bg-custom-surface-soft">
              <Sprout className="h-8 w-8 text-brand-green mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Hasil Panen</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 group-hover:text-brand-green-dark">Jelajahi <ChevronRight className="h-3 w-3" /></p>
            </div>
            <div className="p-6 rounded-lg border border-custom-hairline hover:shadow-sm hover:border-gray-300 transition-all cursor-pointer group bg-custom-surface-soft">
              <Tractor className="h-8 w-8 text-brand-green mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Saprodi</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 group-hover:text-brand-green-dark">Jelajahi <ChevronRight className="h-3 w-3" /></p>
            </div>
            <div className="p-6 rounded-lg border border-custom-hairline hover:shadow-sm hover:border-gray-300 transition-all cursor-pointer group bg-custom-surface-soft">
              <Package className="h-8 w-8 text-brand-green mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Grosir B2B</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 group-hover:text-brand-green-dark">Jelajahi <ChevronRight className="h-3 w-3" /></p>
            </div>
            <div className="p-6 rounded-lg border border-custom-hairline hover:shadow-sm hover:border-gray-300 transition-all cursor-pointer group bg-custom-surface-soft">
              <TrendingUp className="h-8 w-8 text-brand-green mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Harga Pasar</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1 group-hover:text-brand-green-dark">Jelajahi <ChevronRight className="h-3 w-3" /></p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[36px] font-medium leading-[1.25] tracking-[-0.5px] mb-6">Membangun ekosistem dari lahan hingga ke meja makan.</h2>
            <p className="text-lg text-muted-foreground">Kami menyelesaikan masalah rantai pasok panjang dengan teknologi. Petani sejahtera, pembeli mendapatkan produk segar dan murah.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Akses Pasar Nasional"
              description="Petani tidak lagi bergantung pada tengkulak lokal. Jual hasil panen langsung ke ribuan pembeli di seluruh Indonesia."
            />
            <FeatureCard 
              title="Saprodi Terjangkau"
              description="Beli pupuk, bibit, dan alat pertanian langsung dari distributor resmi dengan harga grosir untuk menghemat biaya tanam."
            />
            <FeatureCard 
              title="Transaksi Aman"
              description="Sistem escrow memastikan dana ditahan aman sampai barang diterima pembeli dengan kualitas yang sesuai."
            />
          </div>
        </div>
      </section>
      
      {/* CTA Banner Dark */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-brand-teal-deep rounded-2xl p-12 lg:p-16 text-center relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-brand-teal to-brand-teal-deep opacity-50"></div>
           <div className="relative z-10">
            <h2 className="text-[36px] font-medium text-white mb-6">Siap memajukan pertanian Anda?</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">Daftar sekarang dan bergabung dengan ribuan petani dan pembeli yang telah menggunakan AgriMarket.</p>
            <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep text-[14px] font-semibold h-12 px-8 rounded-full inline-flex items-center gap-2">
              Daftar Sekarang <ArrowRight className="w-4 h-4" />
            </Button>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-teal-deep text-white py-16 px-8 md:px-16 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Leaf className="h-6 w-6 text-brand-green" />
              <span className="font-bold text-xl tracking-tight">AgriMarket</span>
            </Link>
            <p className="text-sm text-gray-400 mb-6 max-w-xs">
              Menjadi ekosistem digital pertanian terbesar di Indonesia yang menghubungkan petani, pembeli, dan pemasok saprodi secara langsung.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wide">Platform</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-white transition-colors">Hasil Panen</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Saprodi</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Pricing B2B</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wide">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-white transition-colors">Documentation</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Agri University</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Community</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 text-sm tracking-wide">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-700 text-xs text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 AgriMarket Indonesia. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
