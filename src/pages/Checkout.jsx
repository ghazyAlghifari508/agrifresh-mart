import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ShieldCheck, ChevronRight, CreditCard, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Checkout() {
  return (
    <div className="bg-custom-canvas min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h1 className="text-[28px] font-medium mb-6">Checkout</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Alamat Pengiriman */}
            <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-lg flex items-center gap-2"><MapPin className="w-5 h-5 text-brand-green" /> Alamat Pengiriman</h3>
                <Button variant="ghost" className="text-brand-green-dark h-8 text-sm px-2">Ubah Alamat</Button>
              </div>
              <div className="text-sm">
                <p className="font-medium mb-1">Budi Santoso <span className="font-normal text-muted-foreground">(Rumah)</span></p>
                <p className="text-muted-foreground">081234567890</p>
                <p className="text-muted-foreground mt-1">Jl. Sudirman No. 123, Kecamatan Setiabudi, Jakarta Selatan, DKI Jakarta 12920</p>
              </div>
            </div>

            {/* Pesanan */}
            <div className="bg-white border border-custom-hairline rounded-xl overflow-hidden shadow-sm">
              <div className="bg-custom-surface-soft p-4 border-b border-custom-hairline">
                <h3 className="font-medium">Pesanan 1 - Koperasi Lembang Makmur</h3>
              </div>
              <div className="p-6">
                <div className="flex gap-4 mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0 border border-custom-hairline">
                    <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&q=80" alt="Tomat" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-1">Tomat Cherry Segar Pilihan</h4>
                    <p className="text-sm text-muted-foreground mb-1">5 kg x Rp 25.000</p>
                    <p className="font-semibold text-brand-teal-deep text-sm">Rp 125.000</p>
                  </div>
                </div>

                {/* Pengiriman */}
                <div className="border-t border-custom-hairline pt-4">
                  <label className="block text-sm font-medium mb-2">Pilih Pengiriman</label>
                  <select className="w-full h-11 border border-custom-hairline-strong rounded-md px-3 text-sm bg-white">
                    <option>Reguler (JNE) - Rp 45.000 (2-3 hari)</option>
                    <option>Cold Chain Express - Rp 85.000 (1 hari)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm">
              <h3 className="font-medium text-lg mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5 text-brand-green" /> Metode Pembayaran</h3>
              
              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 border border-brand-green rounded-lg bg-brand-green-soft cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-brand-green" />
                    <span className="font-medium text-sm">Transfer Bank (BCA Virtual Account)</span>
                  </div>
                  <Wallet className="w-5 h-5 text-brand-green-dark" />
                </label>
                <label className="flex items-center justify-between p-4 border border-custom-hairline hover:border-custom-hairline-strong rounded-lg cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" className="w-4 h-4 text-brand-green" />
                    <span className="font-medium text-sm">GoPay</span>
                  </div>
                </label>
                <label className="flex items-center justify-between p-4 border border-custom-hairline hover:border-custom-hairline-strong rounded-lg cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" className="w-4 h-4 text-brand-green" />
                    <span className="font-medium text-sm">Midtrans / Kartu Kredit</span>
                  </div>
                </label>
              </div>
            </div>

          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-custom-hairline rounded-xl p-6 sticky top-24 shadow-sm">
              <h3 className="font-medium mb-4">Ringkasan Belanja</h3>
              
              <div className="space-y-3 text-sm mb-6 pb-6 border-b border-custom-hairline">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Harga (1 barang)</span>
                  <span>Rp 125.000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Ongkos Kirim</span>
                  <span>Rp 45.000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Biaya Layanan</span>
                  <span>Rp 2.000</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-medium">Total Tagihan</span>
                <span className="text-xl font-bold text-brand-teal-deep">Rp 172.000</span>
              </div>

              <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11 mb-3">
                Bayar Sekarang
              </Button>
              
              <div className="flex items-start gap-2 text-xs text-muted-foreground mt-4 bg-custom-surface-soft p-3 rounded-md">
                <ShieldCheck className="w-4 h-4 text-brand-green flex-shrink-0" />
                <p>Transaksi aman dengan Escrow. Dana hanya akan diteruskan ke penjual setelah pesanan Anda terima.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
