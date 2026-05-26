import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function FaqSection() {
  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 border-b bg-background grid lg:grid-cols-5 gap-12">
      <div className="lg:col-span-2">
        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Bantuan</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Pertanyaan Umum</h2>
        <p className="text-muted-foreground mb-8 max-w-sm text-lg">
          Masih ada kendala atau pertanyaan seputar AgriMarket? Kami siap membantu.
        </p>
        <Button className="rounded-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold">
          Hubungi Support
        </Button>
      </div>
      <div className="lg:col-span-3">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value="item-1" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Bagaimana cara membeli sayur dalam jumlah besar (B2B)?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Buat akun, verifikasi sebagai pembeli B2B, dan Anda langsung bisa mengakses harga grosir dari ribuan petani. Tambahkan barang ke keranjang atau mulai negosiasi.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Apakah petani dikenakan potongan penjualan?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Pembuatan toko sepenuhnya gratis. Kami membebankan biaya layanan kecil per transaksi berhasil untuk asuransi pengiriman dan pemeliharaan platform.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Metode pembayaran apa saja yang diterima?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Kami menerima transfer Bank, E-Wallet, dan Kartu Kredit. Uang ditahan oleh sistem Escrow AgriMarket sampai pesanan tiba dengan selamat di lokasi Anda.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Apakah AgriMarket menyediakan asuransi pengiriman?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Ya, setiap transaksi yang menggunakan logistik rekomendasi kami sudah terlindungi asuransi pengiriman secara otomatis.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Bagaimana jika barang yang saya terima rusak?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Anda dapat mengajukan klaim pengembalian dana atau retur melalui sistem resolusi kami dalam waktu maksimal 1x24 jam setelah barang dinyatakan tiba.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Berapa minimum jumlah pembelian (MOQ)?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Minimum pembelian bervariasi tergantung kebijakan masing-masing petani. Namun umumnya untuk kelas grosir (B2B) dimulai dari 10kg.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7" className="border-b border-border">
            <AccordionTrigger className="text-left font-bold text-xl hover:no-underline hover:text-brand-green-dark transition-colors duration-300 py-6">
              Apakah AgriMarket beroperasi di seluruh Indonesia?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
              Saat ini kami fokus melayani wilayah Jawa, Bali, dan Sumatera. Kami sedang memperluas jaringan logistik untuk menjangkau seluruh nusantara.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
