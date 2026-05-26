import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="grid lg:grid-cols-2 min-h-[85vh] border-b">
      <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 lg:py-0">
        <h1 className="text-5xl lg:text-[72px] font-bold leading-[1.05] tracking-tight mb-6 text-brand-teal-deep">
          Hasil panen segar <br/> langsung ke <span className="text-brand-green-dark">meja Anda.</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
          AgriMarket menghubungkan Anda secara langsung dengan petani lokal dan distributor terpercaya di seluruh Indonesia. Beli hasil bumi berkualitas, dukung pertanian, dan dapatkan harga yang paling adil.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/products">
            <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold h-12 px-8 w-full sm:w-auto rounded-full">
              Mulai Belanja
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="outline" className="h-12 px-8 w-full sm:w-auto font-semibold rounded-full">
              Mulai Jualan
            </Button>
          </Link>
        </div>
      </div>
      <div className="w-full h-full min-h-[400px] lg:min-h-full bg-muted border-l">
        <img 
          src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1200&q=80" 
          alt="Pertanian Modern" 
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
