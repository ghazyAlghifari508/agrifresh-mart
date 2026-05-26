import { useState } from "react";
import { Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import ProductCard from "@/components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

export default function Products() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    saprodi: false,
    sayuran: false,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await api.get('/products');
      return res.data; // this returns the array of products
    },
  });

  let displayedProducts = data || [];

  if (!isLoading && !error) {
    displayedProducts = displayedProducts.filter(p => {
      if (!filters.saprodi && !filters.sayuran) return true;
      if (filters.saprodi && filters.sayuran) return true;
      if (filters.saprodi && p.productType === "saprodi") return true;
      if (filters.sayuran && p.productType !== "saprodi") return true;
      return false;
    });

    if (search) {
      displayedProducts = displayedProducts.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
  }

  return (
    <div className="bg-custom-canvas min-h-screen">
      {/* Search Header */}
      <div className="bg-white border-b border-custom-hairline py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input 
              type="text" 
              placeholder="Cari sayuran, buah, pupuk..." 
              className="pl-10 h-11 w-full rounded-md border-custom-hairline-strong text-base"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold h-11 rounded-md px-8">
            Cari
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="flex items-center gap-2 font-medium mb-6 text-lg border-b border-custom-hairline pb-4">
            <Filter className="h-5 w-5" /> Filter Produk
          </div>
          
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3 text-sm tracking-wide">Kategori</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox 
                    checked={filters.sayuran} 
                    onCheckedChange={(c) => setFilters(prev => ({...prev, sayuran: c}))}
                    className="rounded-sm border-gray-400 data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" 
                  /> Hasil Panen
                </label>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox 
                    checked={filters.saprodi} 
                    onCheckedChange={(c) => setFilters(prev => ({...prev, saprodi: c}))}
                    className="rounded-sm border-gray-400 data-[state=checked]:bg-brand-green data-[state=checked]:border-brand-green" 
                  /> Saprodi (Pupuk/Bibit)
                </label>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3 text-sm tracking-wide">Lokasi</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox className="rounded-sm border-gray-400" /> Jawa Barat
                </label>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox className="rounded-sm border-gray-400" /> Jawa Timur
                </label>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox className="rounded-sm border-gray-400" /> Sumatera Utara
                </label>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3 text-sm tracking-wide">Lainnya</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox className="rounded-sm border-gray-400" /> Organik Tersertifikasi
                </label>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <Checkbox className="rounded-sm border-gray-400" /> Menerima Pembelian B2B
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-medium">Hasil Pencarian {displayedProducts && `(${displayedProducts.length})`}</h2>
            <select className="border border-custom-hairline rounded-md text-sm px-3 py-2 bg-transparent">
              <option>Urutkan: Relevansi</option>
              <option>Harga: Rendah ke Tinggi</option>
              <option>Harga: Tinggi ke Rendah</option>
              <option>Terbaru</option>
            </select>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-green"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-500 p-4 rounded-md">
              Gagal memuat produk. Silakan coba lagi.
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              Tidak ada produk yang cocok dengan pencarian.
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {displayedProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          
          {displayedProducts.length > 0 && (
            <div className="mt-10 flex justify-center">
              <Button variant="outline" className="rounded-full border-custom-hairline-strong font-medium px-8">
                Muat Lebih Banyak
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
