import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Store, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import QuantitySelector from "@/components/QuantitySelector";

export default function Cart() {
  const [qty1, setQty1] = useState(5);
  const [qty2, setQty2] = useState(10);

  return (
    <div className="bg-custom-canvas min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h1 className="text-[28px] font-medium mb-6">Keranjang Belanja</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Multi-seller Cart Segment 1 */}
            <div className="bg-white border border-custom-hairline rounded-xl overflow-hidden shadow-sm">
              <div className="bg-custom-surface-soft p-4 border-b border-custom-hairline flex items-center gap-3">
                <Checkbox id="seller1" className="rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                <Store className="w-5 h-5 text-muted-foreground" />
                <label htmlFor="seller1" className="font-medium text-sm cursor-pointer">Koperasi Lembang Makmur</label>
              </div>
              <div className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox className="mt-4 rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                  <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&q=80" alt="Tomat" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col sm:flex-row justify-between">
                    <div>
                      <h4 className="font-medium text-sm sm:text-base mb-1">Tomat Cherry Segar Pilihan</h4>
                      <p className="text-brand-teal-deep font-semibold text-sm mb-3">Rp 25.000 <span className="text-xs text-muted-foreground font-normal">/ kg</span></p>
                    </div>
                    <div className="flex flex-col sm:items-end justify-between h-full gap-4">
                      <button className="text-muted-foreground hover:text-red-500 self-start sm:self-end">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <QuantitySelector value={qty1} onChange={setQty1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Multi-seller Cart Segment 2 */}
            <div className="bg-white border border-custom-hairline rounded-xl overflow-hidden shadow-sm">
              <div className="bg-custom-surface-soft p-4 border-b border-custom-hairline flex items-center gap-3">
                <Checkbox id="seller2" className="rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                <Store className="w-5 h-5 text-muted-foreground" />
                <label htmlFor="seller2" className="font-medium text-sm cursor-pointer">Tani Jaya Abadi</label>
              </div>
              <div className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox className="mt-4 rounded-sm data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" />
                  <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=200&q=80" alt="Pupuk" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col sm:flex-row justify-between">
                    <div>
                      <h4 className="font-medium text-sm sm:text-base mb-1">Pupuk NPK Mutiara 16-16-16</h4>
                      <p className="text-brand-teal-deep font-semibold text-sm mb-3">Rp 15.000 <span className="text-xs text-muted-foreground font-normal">/ kg</span></p>
                    </div>
                    <div className="flex flex-col sm:items-end justify-between h-full gap-4">
                      <button className="text-muted-foreground hover:text-red-500 self-start sm:self-end">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <QuantitySelector value={qty2} onChange={setQty2} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-custom-hairline rounded-xl p-6 sticky top-24 shadow-sm">
              <h3 className="font-medium mb-4">Ringkasan Belanja</h3>
              
              <div className="space-y-3 text-sm mb-6 pb-6 border-b border-custom-hairline">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Harga (2 barang)</span>
                  <span>Rp 275.000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Diskon</span>
                  <span className="text-brand-green-dark">- Rp 0</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-medium">Total Tagihan</span>
                <span className="text-xl font-bold text-brand-teal-deep">Rp 275.000</span>
              </div>

              <Link to="/checkout" className="block">
                <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11">
                  Beli (2)
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
