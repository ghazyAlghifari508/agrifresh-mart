import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function BenefitsSection() {
  return (
    <>
      {/* 2. Benefit 1: Fair Pricing */}
      <section className="grid lg:grid-cols-2 border-b bg-background">
        <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-bold text-xl underline underline-offset-4 decoration-2 decoration-brand-green-dark">01</span>
            <span className="font-semibold text-muted-foreground uppercase tracking-wider text-sm">Harga Adil</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Bayar sesuai nilai panen yang sebenarnya</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Tanpa mark-up tersembunyi. Tanpa biaya kejutan. Anda melihat harga asli yang ditetapkan langsung oleh petani. Ini adalah sistem perdagangan yang jujur.
          </p>
          <div>
            <Link to="/register">
              <Button className="h-11 px-8 rounded-full">Mulai Sekarang</Button>
            </Link>
          </div>
        </div>
        <div className="w-full h-[400px] lg:h-auto border-t lg:border-t-0 lg:border-l">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80" 
            alt="Produk Segar" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 3. Benefit 2: Fresh Produce */}
      <section className="grid lg:grid-cols-2 border-b bg-muted/20">
        <div className="w-full h-[400px] lg:h-auto border-b lg:border-b-0 lg:border-r lg:order-first order-last">
          <img 
            src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&q=80" 
            alt="Panen Segar" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-bold text-xl underline underline-offset-4 decoration-2 decoration-brand-green-dark">02</span>
            <span className="font-semibold text-muted-foreground uppercase tracking-wider text-sm">Kualitas Super</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Dari lahan ke meja makan dalam hitungan hari</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Perputaran produk di AgriMarket sangat cepat. Petani panen, listing, dan terjual. Anda mendapatkan sayuran di puncak kesegarannya.
          </p>
          <div>
            <Link to="/products">
              <Button className="h-11 px-8 rounded-full">Jelajahi Produk</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Benefit 3: Reliable Logistics */}
      <section className="grid lg:grid-cols-2 border-b bg-background">
        <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-bold text-xl underline underline-offset-4 decoration-2 decoration-brand-green-dark">03</span>
            <span className="font-semibold text-muted-foreground uppercase tracking-wider text-sm">Logistik Terpercaya</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Pengiriman aman, tepat, dan cepat</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Kami mengurus bagian yang tersulit. Pengiriman terkoordinasi di seluruh Indonesia memastikan pesanan tiba tepat waktu dan dalam kondisi sempurna.
          </p>
          <div>
            <Link to="/about">
              <Button className="h-11 px-8 rounded-full">Pelajari Logistik</Button>
            </Link>
          </div>
        </div>
        <div className="w-full h-[400px] lg:h-auto border-t lg:border-t-0 lg:border-l">
          <img 
            src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=800&auto=format&fit=crop" 
            alt="Logistik" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
