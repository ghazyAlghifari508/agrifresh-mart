import { Card, CardContent } from "@/components/ui/card";

export default function TestimonialSection() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 border-b bg-muted/20">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Kisah Sukses Nyata</h2>
        <p className="text-muted-foreground text-lg max-w-2xl">Dengar langsung dari petani, distributor, dan pebisnis yang setiap hari menggunakan AgriMarket.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <Card className="bg-background border-border">
          <CardContent className="p-8 flex flex-col h-full">
            <div className="text-brand-green-dark mb-4 text-4xl font-serif">"</div>
            <p className="text-foreground leading-relaxed mb-8 flex-grow font-medium">
              AgriMarket memangkas biaya saya hingga setengahnya. Saya jual tomat langsung, tanpa ada perantara. Keluarga saya bisa hidup lebih sejahtera.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 bg-muted overflow-hidden rounded-full">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-sm">Pak Budi</p>
                <p className="text-xs text-muted-foreground">Petani Lembang</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background border-border">
          <CardContent className="p-8 flex flex-col h-full">
            <div className="text-brand-green-dark mb-4 text-4xl font-serif">"</div>
            <p className="text-foreground leading-relaxed mb-8 flex-grow font-medium">
              Kami selalu ambil pasokan sayur katering dari sini. Kualitasnya sangat konsisten, harga terjangkau, dan pengirimannya tidak pernah telat.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 bg-muted overflow-hidden rounded-full">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-sm">Ibu Siti</p>
                <p className="text-xs text-muted-foreground">Pemilik Katering</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background border-border">
          <CardContent className="p-8 flex flex-col h-full">
            <div className="text-brand-green-dark mb-4 text-4xl font-serif">"</div>
            <p className="text-foreground leading-relaxed mb-8 flex-grow font-medium">
              Beli pupuk dan benih (Saprodi) sekarang gampang banget. Tinggal pesan dari aplikasi, harga distributor, dan diantar langsung ke gudang desa.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 bg-muted overflow-hidden rounded-full">
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-semibold text-sm">Kang Rahmat</p>
                <p className="text-xs text-muted-foreground">Ketua Kelompok Tani</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
