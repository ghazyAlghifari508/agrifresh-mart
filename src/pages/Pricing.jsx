import { Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  return (
    <div className="bg-custom-canvas min-h-screen pb-24">
      {/* Header */}
      <div className="pt-20 pb-16 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl font-medium tracking-tight mb-6">Paket untuk setiap skala usaha</h1>
        <p className="text-lg text-muted-foreground">Pilih paket yang sesuai untuk mengembangkan bisnis pertanian Anda di AgriMarket.</p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-6 items-start">
        {/* Tier 1: Free */}
        <div className="bg-custom-canvas border border-custom-hairline rounded-xl p-8 flex flex-col h-full hover:shadow-md transition-shadow">
          <div className="mb-8">
            <h3 className="text-[22px] font-medium mb-2">Petani Pemula</h3>
            <p className="text-sm text-muted-foreground mb-6 h-10">Mulai berjualan online tanpa biaya awal.</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[36px] font-medium">Rp 0</span>
              <span className="text-muted-foreground">/ bulan</span>
            </div>
          </div>
          <Button variant="outline" className="w-full rounded-full border-custom-hairline-strong mb-8">
            Daftar Gratis
          </Button>
          <div className="space-y-4 flex-1">
            <p className="font-medium text-sm">Termasuk:</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Akses ke pasar retail</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Maksimal 20 produk</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> 5% potongan per transaksi</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Dukungan email</li>
            </ul>
          </div>
        </div>

        {/* Tier 2: Flex / Featured */}
        <div className="bg-custom-surface-feature border-2 border-brand-green rounded-xl p-8 flex flex-col h-full relative shadow-lg transform md:-translate-y-4">
          <div className="absolute top-0 right-8 -translate-y-1/2">
            <span className="bg-brand-green text-brand-teal-deep text-[11px] uppercase font-bold tracking-wider px-3 py-1 rounded-full">Paling Populer</span>
          </div>
          <div className="mb-8">
            <h3 className="text-[22px] font-medium mb-2 text-brand-teal-deep">Koperasi & Pengepul</h3>
            <p className="text-sm text-brand-teal mb-6 h-10">Fitur lengkap untuk bisnis berkembang.</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[36px] font-medium text-brand-teal-deep">Rp 149rb</span>
              <span className="text-brand-teal">/ bulan</span>
            </div>
          </div>
          <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full mb-8">
            Mulai Trial 14 Hari
          </Button>
          <div className="space-y-4 flex-1">
            <p className="font-medium text-sm text-brand-teal-deep">Semua di Pemula, plus:</p>
            <ul className="space-y-3 text-sm text-brand-teal">
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green-dark flex-shrink-0 mt-0.5" /> Akses pembeli B2B / Grosir</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green-dark flex-shrink-0 mt-0.5" /> Produk tidak terbatas</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green-dark flex-shrink-0 mt-0.5" /> Potongan transaksi hanya 2%</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green-dark flex-shrink-0 mt-0.5" /> Laporan analitik penjualan</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green-dark flex-shrink-0 mt-0.5" /> In-app Chat Prioritas</li>
            </ul>
          </div>
        </div>

        {/* Tier 3: Dedicated */}
        <div className="bg-custom-canvas border border-custom-hairline rounded-xl p-8 flex flex-col h-full hover:shadow-md transition-shadow">
          <div className="mb-8">
            <h3 className="text-[22px] font-medium mb-2">Distributor Besar</h3>
            <p className="text-sm text-muted-foreground mb-6 h-10">Akses tanpa batas dan SLA terjamin untuk enterprise.</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[36px] font-medium">Kustom</span>
            </div>
          </div>
          <Button variant="outline" className="w-full rounded-full border-custom-hairline-strong mb-8">
            Hubungi Sales
          </Button>
          <div className="space-y-4 flex-1">
            <p className="font-medium text-sm">Semua di Koperasi, plus:</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Fitur RFQ & Negosiasi</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Potongan transaksi 0%</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Account Manager khusus</li>
              <li className="flex gap-3"><Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" /> Prioritas Logistik Eksklusif</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
