import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf, Store, ShoppingBag } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Register() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-custom-canvas px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Leaf className="h-10 w-10 text-brand-green mx-auto mb-4" />
          <h1 className="text-3xl font-medium tracking-tight mb-2">Daftar AgriMarket</h1>
          <p className="text-muted-foreground text-sm">Pilih peran Anda untuk bergabung dengan ekosistem pertanian digital terbesar.</p>
        </div>

        <Tabs defaultValue="buyer" className="w-full flex-col">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-custom-surface rounded-full p-1 border border-custom-hairline">
            <TabsTrigger value="buyer" className="rounded-full data-[active]:bg-brand-teal-deep data-[active]:text-white">
              <ShoppingBag className="w-4 h-4 mr-2" /> Pembeli
            </TabsTrigger>
            <TabsTrigger value="seller" className="rounded-full data-[active]:bg-brand-teal-deep data-[active]:text-white">
              <Store className="w-4 h-4 mr-2" /> Penjual
            </TabsTrigger>
          </TabsList>
          
          <div className="bg-white border border-custom-hairline rounded-xl p-8 shadow-sm">
            <TabsContent value="buyer" className="m-0 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">Nama Lengkap</label>
                <Input type="text" placeholder="Budi Santoso" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">No. WhatsApp</label>
                <Input type="tel" placeholder="081234567890" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Password</label>
                <Input type="password" placeholder="••••••••" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
              </div>
              
              <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11 mt-4">
                Daftar sebagai Pembeli
              </Button>
            </TabsContent>
            
            <TabsContent value="seller" className="m-0 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">Nama Toko / Koperasi</label>
                <Input type="text" placeholder="Koperasi Lembang Makmur" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">No. WhatsApp Aktif</label>
                <Input type="tel" placeholder="081234567890" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Tipe Penjual</label>
                <select className="flex h-11 w-full items-center justify-between rounded-md border border-custom-hairline-strong bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-dark">
                  <option value="petani">Petani / Kelompok Tani</option>
                  <option value="koperasi">Koperasi Pertanian</option>
                  <option value="distributor">Distributor Saprodi</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Password</label>
                <Input type="password" placeholder="••••••••" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                *Proses verifikasi KTP dan Lahan akan dilakukan setelah pendaftaran awal.
              </p>
              
              <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11 mt-4">
                Daftar sebagai Penjual
              </Button>
            </TabsContent>
          </div>
        </Tabs>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Sudah punya akun? <Link to="/login" className="font-medium text-brand-green-dark hover:underline">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}
