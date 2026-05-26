import { useState } from "react";
import { Link } from "react-router-dom";
import { Filter, Search, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import ProductCard from "@/components/ProductCard";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Tomat Cherry Segar Pilihan",
    seller: "Koperasi Lembang Makmur",
    price: 25000,
    unit: "kg",
    rating: 4.8,
    sold: 120,
    location: "Bandung",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&q=80",
    tags: ["Organik", "Lokal"],
    category: "Sayuran"
  },
  {
    id: 2,
    name: "Pupuk NPK Mutiara 16-16-16",
    seller: "Tani Jaya Abadi",
    price: 15000,
    unit: "kg",
    rating: 4.9,
    sold: 500,
    location: "Malang",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=500&q=80",
    tags: ["Saprodi"],
    category: "Saprodi"
  },
  {
    id: 3,
    name: "Wortel Berastagi Super",
    seller: "Kelompok Tani Karo",
    price: 12000,
    unit: "kg",
    rating: 4.7,
    sold: 340,
    location: "Medan",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&q=80",
    tags: ["Lokal"],
    category: "Sayuran"
  },
  {
    id: 4,
    name: "Beras Merah Premium Organik",
    seller: "Koperasi Subak Bali",
    price: 28000,
    unit: "kg",
    rating: 5.0,
    sold: 89,
    location: "Denpasar",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=500&q=80",
    tags: ["Organik"],
    category: "Biji-bijian"
  },
  {
    id: 5,
    name: "Benih Cabai Rawit Unggul",
    seller: "Distributor Benih Nusantara",
    price: 45000,
    unit: "pcs",
    rating: 4.9,
    sold: 820,
    location: "Semarang",
    image: "https://images.unsplash.com/photo-1592502693821-2e6c55cc9c23?w=500&q=80",
    tags: ["Saprodi"],
    category: "Saprodi"
  }
];

export default function Products() {
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    saprodi: false,
    sayuran: false
  });

  const displayedProducts = MOCK_PRODUCTS.filter(p => {
    if (!filters.saprodi && !filters.sayuran) return true; // If none checked, show all
    if (filters.saprodi && filters.sayuran) return true; // If both checked, show all
    if (filters.saprodi && p.category === "Saprodi") return true;
    if (filters.sayuran && p.category !== "Saprodi") return true;
    return false;
  });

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
                  /> Sayuran & Buah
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
            <h2 className="text-xl font-medium">Hasil Pencarian ({displayedProducts.length})</h2>
            <select className="border border-custom-hairline rounded-md text-sm px-3 py-2 bg-transparent">
              <option>Urutkan: Relevansi</option>
              <option>Harga: Rendah ke Tinggi</option>
              <option>Harga: Tinggi ke Rendah</option>
              <option>Terbaru</option>
            </select>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-10 flex justify-center">
            <Button variant="outline" className="rounded-full border-custom-hairline-strong font-medium px-8">
              Muat Lebih Banyak
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
