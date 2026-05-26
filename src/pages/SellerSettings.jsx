import { useState } from "react";
import { Store, MapPin, Truck, ShieldCheck, CreditCard, Plus, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

export default function SellerSettings() {
  const [activeTab, setActiveTab] = useState("informasi");

  const renderContent = () => {
    switch (activeTab) {
      case "informasi":
        return (
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm p-6">
            <h2 className="font-medium text-lg mb-6 border-b border-custom-hairline pb-4">Informasi Dasar Toko</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Nama Koperasi/Toko</label>
                <input type="text" className="w-full px-4 py-2 border border-custom-hairline rounded-md text-sm focus:outline-none focus:border-brand-green" defaultValue="Koperasi Lembang Makmur" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Deskripsi Toko</label>
                <textarea rows="4" className="w-full px-4 py-2 border border-custom-hairline rounded-md text-sm focus:outline-none focus:border-brand-green" defaultValue="Kami adalah koperasi beranggotakan 50 petani di daerah Lembang, menyediakan sayuran segar langsung dari lahan." />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Logo Toko</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-brand-green-soft rounded-full flex items-center justify-center font-bold text-xl text-brand-teal-deep">
                    KL
                  </div>
                  <Button variant="outline" className="text-sm h-9">Ubah Foto</Button>
                </div>
              </div>
              
              <div className="pt-4 border-t border-custom-hairline flex justify-end">
                <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-medium">Simpan Perubahan</Button>
              </div>
            </div>
          </div>
        );
      
      case "lokasi":
        return (
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm p-6">
            <h2 className="font-medium text-lg mb-6 border-b border-custom-hairline pb-4">Lokasi & Alamat Pengiriman</h2>
            
            <div className="space-y-5">
              <div className="bg-custom-surface-soft p-4 rounded-lg border border-custom-hairline flex justify-between items-center">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm">Alamat Utama (Koperasi)</span>
                    <Badge className="bg-brand-green text-brand-teal-deep text-[10px] uppercase font-bold hover:bg-brand-green">Utama</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Jl. Raya Lembang No. 123, Desa Cibogo, Kec. Lembang, Kab. Bandung Barat, Jawa Barat 40391</p>
                  <p className="text-sm text-muted-foreground mt-1">Budi Santoso - 081234567890</p>
                </div>
                <Button variant="outline" className="h-8 text-sm shrink-0">Ubah</Button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Provinsi</label>
                  <select className="w-full px-4 py-2 border border-custom-hairline rounded-md text-sm bg-white focus:outline-none focus:border-brand-green">
                    <option>Jawa Barat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Kota/Kabupaten</label>
                  <select className="w-full px-4 py-2 border border-custom-hairline rounded-md text-sm bg-white focus:outline-none focus:border-brand-green">
                    <option>Kab. Bandung Barat</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Alamat Lengkap</label>
                <textarea rows="3" className="w-full px-4 py-2 border border-custom-hairline rounded-md text-sm focus:outline-none focus:border-brand-green" defaultValue="Jl. Raya Lembang No. 123, Desa Cibogo" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Pin Lokasi (Untuk Pengiriman Kurir)</label>
                <div className="h-32 bg-gray-100 border border-custom-hairline rounded-md flex items-center justify-center flex-col text-muted-foreground cursor-pointer hover:bg-gray-200 transition-colors">
                  <Map className="w-6 h-6 mb-2" />
                  <span className="text-sm">Tandai Lokasi di Peta</span>
                </div>
              </div>

              <div className="pt-4 border-t border-custom-hairline flex justify-between items-center">
                <Button variant="ghost" className="text-brand-green-dark">
                  <Plus className="w-4 h-4 mr-2" /> Tambah Alamat Baru
                </Button>
                <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-medium">Simpan Alamat</Button>
              </div>
            </div>
          </div>
        );

      case "pengiriman":
        return (
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm p-6">
            <h2 className="font-medium text-lg mb-6 border-b border-custom-hairline pb-4">Pengaturan Layanan Pengiriman</h2>
            <div className="space-y-6">
              
              <div>
                <h3 className="text-sm font-medium mb-3">Kurir Reguler</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-custom-hairline rounded-lg cursor-pointer hover:bg-custom-surface-soft">
                    <Checkbox defaultChecked className="rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                    <div>
                      <span className="font-medium text-sm block">JNE (Reguler, YES)</span>
                      <span className="text-xs text-muted-foreground">Mendukung resi otomatis</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-custom-hairline rounded-lg cursor-pointer hover:bg-custom-surface-soft">
                    <Checkbox defaultChecked className="rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                    <div>
                      <span className="font-medium text-sm block">J&T Express</span>
                      <span className="text-xs text-muted-foreground">Mendukung resi otomatis</span>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-3">Layanan Spesial (Produk Segar)</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-custom-hairline rounded-lg cursor-pointer hover:bg-custom-surface-soft">
                    <Checkbox defaultChecked className="rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                    <div>
                      <span className="font-medium text-sm block">GoSend / GrabExpress (Instant)</span>
                      <span className="text-xs text-muted-foreground">Wajib untuk produk sayuran segar dalam kota</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-brand-green bg-brand-green-soft/30 rounded-lg cursor-pointer">
                    <Checkbox defaultChecked className="rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                    <div>
                      <span className="font-medium text-sm block text-brand-teal-deep">AgriCold Chain (B2B)</span>
                      <span className="text-xs text-brand-teal">Layanan pendingin khusus distributor besar (Tonase)</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-custom-hairline flex justify-end">
                <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-medium">Simpan Pengiriman</Button>
              </div>
            </div>
          </div>
        );

      case "rekening":
        return (
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm p-6">
            <h2 className="font-medium text-lg mb-6 border-b border-custom-hairline pb-4">Rekening Bank (Pencairan Dana)</h2>
            <div className="space-y-5">
              
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded flex items-center justify-center font-bold text-blue-700 text-xs border border-blue-200">
                    BCA
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">BCA - 1234567890</h4>
                    <p className="text-xs text-muted-foreground">a.n Koperasi Lembang Makmur</p>
                    <Badge className="bg-blue-100 text-blue-700 mt-1 hover:bg-blue-100 text-[10px] h-4">Utama</Badge>
                  </div>
                </div>
                <Button variant="outline" className="h-8 text-sm">Ubah</Button>
              </div>

              <div className="pt-4 mt-4">
                <Button variant="outline" className="w-full border-dashed border-2">
                  <Plus className="w-4 h-4 mr-2" /> Tambah Rekening Baru
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
                * Rekening bank yang ditambahkan harus atas nama Koperasi atau pemilik usaha yang sesuai dengan identitas saat pendaftaran toko. Nama yang berbeda akan menyebabkan kegagalan penarikan dana.
              </p>
            </div>
          </div>
        );

      case "verifikasi":
        return (
          <div className="bg-white border border-custom-hairline rounded-xl shadow-sm p-6">
            <h2 className="font-medium text-lg mb-6 border-b border-custom-hairline pb-4">Status Verifikasi Toko</h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-brand-green-soft/50 p-4 rounded-lg border border-brand-green">
                <ShieldCheck className="w-8 h-8 text-brand-green-dark" />
                <div>
                  <h3 className="font-bold text-brand-teal-deep">Toko Terverifikasi (Koperasi / B2B)</h3>
                  <p className="text-sm text-brand-teal">Anda dapat menerima pesanan partai besar dan menggunakan pengiriman khusus.</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-sm">Dokumen Terlampir</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-custom-hairline p-3 rounded-lg flex items-center justify-between">
                    <span className="text-sm">KTP Pengurus</span>
                    <Badge className="bg-green-100 text-green-700">Disetujui</Badge>
                  </div>
                  <div className="border border-custom-hairline p-3 rounded-lg flex items-center justify-between">
                    <span className="text-sm">NIB / Izin Usaha</span>
                    <Badge className="bg-green-100 text-green-700">Disetujui</Badge>
                  </div>
                  <div className="border border-custom-hairline p-3 rounded-lg flex items-center justify-between">
                    <span className="text-sm">NPWP Koperasi</span>
                    <Badge className="bg-green-100 text-green-700">Disetujui</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="flex-1 flex flex-col">
      <header className="h-16 bg-white border-b border-custom-hairline flex items-center justify-between px-6">
        <h1 className="font-medium text-lg">Pengaturan Toko</h1>
      </header>

      <div className="p-6 md:p-8 flex-1 overflow-auto bg-custom-canvas">
        <div className="max-w-5xl grid md:grid-cols-4 gap-8">
          
          {/* Settings Nav */}
          <div className="md:col-span-1 space-y-1">
            <button 
              onClick={() => setActiveTab("informasi")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'informasi' ? 'bg-brand-green-soft text-brand-teal-deep' : 'text-muted-foreground hover:bg-custom-surface'}`}
            >
              <Store className="w-4 h-4" /> Informasi Toko
            </button>
            <button 
              onClick={() => setActiveTab("lokasi")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'lokasi' ? 'bg-brand-green-soft text-brand-teal-deep' : 'text-muted-foreground hover:bg-custom-surface'}`}
            >
              <MapPin className="w-4 h-4" /> Lokasi & Alamat
            </button>
            <button 
              onClick={() => setActiveTab("pengiriman")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'pengiriman' ? 'bg-brand-green-soft text-brand-teal-deep' : 'text-muted-foreground hover:bg-custom-surface'}`}
            >
              <Truck className="w-4 h-4" /> Pengiriman
            </button>
            <button 
              onClick={() => setActiveTab("rekening")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'rekening' ? 'bg-brand-green-soft text-brand-teal-deep' : 'text-muted-foreground hover:bg-custom-surface'}`}
            >
              <CreditCard className="w-4 h-4" /> Rekening Bank
            </button>
            <button 
              onClick={() => setActiveTab("verifikasi")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'verifikasi' ? 'bg-brand-green-soft text-brand-teal-deep' : 'text-muted-foreground hover:bg-custom-surface'}`}
            >
              <ShieldCheck className="w-4 h-4" /> Status Verifikasi
            </button>
          </div>

          {/* Settings Form */}
          <div className="md:col-span-3">
            {renderContent()}
          </div>
          
        </div>
      </div>
    </main>
  );
}
