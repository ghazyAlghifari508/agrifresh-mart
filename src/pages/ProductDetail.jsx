import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, MapPin, ShieldCheck, Truck, ChevronRight, Minus, Plus, ShoppingCart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import QuantitySelector from "@/components/QuantitySelector";

export default function ProductDetail() {
  const { id } = useParams();
  const [qty, setQty] = useState(1);

  return (
    <div className="bg-custom-canvas min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products" className="hover:text-foreground">Sayuran</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium">Tomat Cherry Segar Pilihan</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Images */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-custom-hairline rounded-xl overflow-hidden aspect-square mb-4">
              <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&q=80" alt="Tomat Cherry" className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`aspect-square rounded-md border ${i===1 ? 'border-brand-green border-2' : 'border-custom-hairline'} overflow-hidden cursor-pointer`}>
                  <img src={`https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&q=80`} alt="Tomat" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Middle: Details */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="mb-2 flex gap-2">
              <Badge className="bg-brand-green text-brand-teal-deep hover:bg-brand-green font-bold text-[10px] uppercase tracking-wider rounded-sm px-2">Organik</Badge>
              <Badge className="bg-custom-surface text-brand-teal hover:bg-custom-surface font-bold text-[10px] uppercase tracking-wider rounded-sm px-2">Lokal</Badge>
            </div>
            
            <h1 className="text-2xl font-medium mb-3">Tomat Cherry Segar Pilihan - Panen Langsung</h1>
            
            <div className="flex items-center gap-4 text-sm mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-medium">4.8</span>
                <span className="text-muted-foreground">(45 ulasan)</span>
              </div>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">Terjual 120 kg</span>
            </div>

            <div className="mb-6">
              <p className="text-[32px] font-medium text-brand-teal-deep">Rp 25.000<span className="text-lg text-muted-foreground font-normal"> / kg</span></p>
              
              {/* Wholesale Pricing Table */}
              <div className="mt-4 bg-custom-surface-soft border border-custom-hairline rounded-md p-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Harga Grosir B2B</h4>
                <div className="flex justify-between text-sm py-1 border-b border-custom-hairline">
                  <span>≥ 10 kg</span>
                  <span className="font-medium">Rp 23.500 / kg</span>
                </div>
                <div className="flex justify-between text-sm py-1">
                  <span>≥ 50 kg</span>
                  <span className="font-medium text-brand-green-dark">Rp 21.000 / kg</span>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <Tabs defaultValue="detail" className="w-full flex-col">
                <TabsList className="w-full justify-start border-b border-custom-hairline rounded-none bg-transparent p-0 mb-4 h-auto">
                  <TabsTrigger value="detail" className="rounded-none border-b-2 border-transparent data-[active]:border-brand-green-dark data-[active]:text-brand-green-dark bg-transparent pb-3 font-medium text-sm data-[active]:shadow-none">Detail</TabsTrigger>
                  <TabsTrigger value="info" className="rounded-none border-b-2 border-transparent data-[active]:border-brand-green-dark data-[active]:text-brand-green-dark bg-transparent pb-3 font-medium text-sm data-[active]:shadow-none">Penting</TabsTrigger>
                </TabsList>
                <TabsContent value="detail" className="text-sm text-muted-foreground leading-relaxed space-y-4 m-0">
                  <p>Tomat cherry kualitas super dipanen langsung dari kebun di dataran tinggi Lembang. Bebas pestisida sintetis dan ditanam menggunakan pupuk kompos organik.</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Kondisi: Segar (Panen di hari pengiriman)</li>
                    <li>Sertifikasi: Organik INA-001</li>
                    <li>Ketahanan: 7-10 hari di lemari pendingin</li>
                  </ul>
                </TabsContent>
                <TabsContent value="info" className="text-sm text-muted-foreground m-0">
                  Pengiriman untuk produk segar disarankan menggunakan Cold Chain Express atau Instant Courier untuk menjaga kualitas.
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Right: Action Card */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-custom-hairline rounded-xl p-5 sticky top-24 shadow-sm">
              <h3 className="font-medium mb-4">Atur Jumlah dan Catatan</h3>
              
              <QuantitySelector value={qty} onChange={setQty} className="h-11 w-full max-w-[150px] mb-4" />

              <div className="flex justify-between items-center mb-6">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-lg font-medium">Rp {(25000 * qty).toLocaleString('id-ID')}</span>
              </div>

              <div className="space-y-3 mb-6">
                <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11">
                  <ShoppingCart className="w-4 h-4 mr-2" /> Keranjang
                </Button>
                <Button variant="outline" className="w-full border-brand-green-dark text-brand-green-dark hover:bg-brand-green-soft font-semibold rounded-full h-11">
                  Minta Penawaran (B2B)
                </Button>
              </div>

              <div className="border-t border-custom-hairline pt-5 mt-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-teal-deep text-white flex items-center justify-center font-bold text-sm">
                    KL
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Koperasi Lembang Makmur</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" /> Lembang, Kab. Bandung</p>
                  </div>
                </div>
                <Button variant="ghost" className="w-full justify-start text-brand-teal-deep bg-custom-surface hover:bg-gray-200 h-9 px-3 text-xs rounded-md">
                  <MessageCircle className="w-3.5 h-3.5 mr-2" /> Chat Penjual
                </Button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
