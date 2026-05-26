import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section className="pt-24 bg-background text-center flex flex-col items-center">
      <div className="px-8 md:px-16 lg:px-24 w-full">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Siap untuk memulai?</h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
          Bergabunglah dengan ribuan petani dan pembeli yang telah menggunakan ekosistem AgriMarket. Daftar hari ini.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link to="/register" className="w-full sm:w-auto">
            <Button className="h-12 px-8 w-full sm:w-auto text-base rounded-full">
              Daftar Sekarang
            </Button>
          </Link>
          <Link to="/products" className="w-full sm:w-auto">
            <Button variant="outline" className="h-12 px-8 w-full sm:w-auto text-base rounded-full">
              Jelajahi Produk
            </Button>
          </Link>
        </div>
      </div>
      <div className="w-full h-[300px] md:h-[500px] border-t">
        <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1600&q=80" alt="Ladang Pertanian" className="w-full h-full object-cover" />
      </div>
    </section>
  );
}
