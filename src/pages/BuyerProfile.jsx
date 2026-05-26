import { useState } from "react";
import { Package, MapPin, User, LogOut, Plus, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BuyerProfile() {
  const [activeTab, setActiveTab] = useState("orders"); // orders, address, account
  const [orderFilter, setOrderFilter] = useState("all");

  const userInfoStr = localStorage.getItem("userInfo");
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : { name: "Pengguna", email: "user@agrimarket.id", phone: "-" };

  const dummyOrders = [
    { id: 'AGR-20260526-001', date: '26 Mei 2026', store: 'Kebun Pak Budi', item: 'Bayam Hijau Segar Asli', qty: '10 ikat', price: 'Rp 2.500', total: 'Rp 25.000', status: 'unpaid', statusLabel: 'BELUM BAYAR', statusColor: 'bg-yellow-100 text-yellow-700', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80' },
    { id: 'AGR-20260525-002', date: '25 Mei 2026', store: 'Sumber Tani Makmur', item: 'Pupuk Urea Non-Subsidi 50Kg', qty: '2 karung', price: 'Rp 350.000', total: 'Rp 700.000', status: 'processing', statusLabel: 'DIPROSES', statusColor: 'bg-orange-100 text-orange-700', img: 'https://images.unsplash.com/photo-1627920769851-f2bc329a27c0?w=200&q=80' },
    { id: 'AGR-20260524-003', date: '24 Mei 2026', store: 'Koperasi Lembang Makmur', item: 'Tomat Cherry Segar Pilihan', qty: '5 kg', price: 'Rp 25.000', total: 'Rp 125.000', status: 'shipped', statusLabel: 'DIKIRIM', statusColor: 'bg-blue-100 text-blue-700', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&q=80' },
    { id: 'AGR-20260520-004', date: '20 Mei 2026', store: 'Petani Sejahtera', item: 'Bibit Jagung Manis Super', qty: '5 pack', price: 'Rp 15.000', total: 'Rp 75.000', status: 'completed', statusLabel: 'SELESAI', statusColor: 'bg-green-100 text-green-700', img: 'https://images.unsplash.com/photo-1595856726154-1eb311b590e2?w=200&q=80' },
  ];

  const filteredOrders = orderFilter === "all" ? dummyOrders : dummyOrders.filter(o => o.status === orderFilter);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="bg-custom-canvas min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm mb-6 sticky top-24">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-brand-green-soft rounded-full flex items-center justify-center text-brand-teal-deep font-bold text-lg uppercase">
                {userInfo.name.substring(0, 2)}
              </div>
              <div>
                <h3 className="font-medium text-sm truncate w-32">{userInfo.name}</h3>
                <p className="text-xs text-muted-foreground truncate w-32">{userInfo.email}</p>
              </div>
            </div>
            <nav className="space-y-1">
              <button 
                onClick={() => setActiveTab("orders")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === "orders" ? "text-brand-teal-deep bg-brand-green-soft" : "text-muted-foreground hover:bg-gray-50"}`}>
                <Package className="w-4 h-4" /> Pesanan Saya
              </button>
              <button 
                onClick={() => setActiveTab("address")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === "address" ? "text-brand-teal-deep bg-brand-green-soft" : "text-muted-foreground hover:bg-gray-50"}`}>
                <MapPin className="w-4 h-4" /> Alamat Pengiriman
              </button>
              <button 
                onClick={() => setActiveTab("account")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${activeTab === "account" ? "text-brand-teal-deep bg-brand-green-soft" : "text-muted-foreground hover:bg-gray-50"}`}>
                <User className="w-4 h-4" /> Pengaturan Akun
              </button>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 mt-4 rounded-md transition-colors">
                <LogOut className="w-4 h-4" /> Keluar
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3 space-y-6">
          
          {/* TAB: PESANAN SAYA */}
          {activeTab === "orders" && (
            <>
              <h2 className="text-2xl font-medium mb-4">Pesanan Saya</h2>
              {/* Status Tabs */}
              <div className="flex gap-4 md:gap-6 border-b border-custom-hairline text-sm mb-6 overflow-x-auto pb-1">
                {[
                  { id: "all", label: "Semua" },
                  { id: "unpaid", label: "Belum Bayar" },
                  { id: "processing", label: "Diproses" },
                  { id: "shipped", label: "Dikirim" },
                  { id: "completed", label: "Selesai" },
                ].map(tab => (
                  <button 
                    key={tab.id}
                    onClick={() => setOrderFilter(tab.id)}
                    className={`pb-3 whitespace-nowrap ${orderFilter === tab.id ? "border-b-2 border-brand-green font-semibold text-brand-teal-deep" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-xl border border-custom-hairline p-12 text-center text-muted-foreground">
                  Tidak ada pesanan dengan status ini.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map(order => (
                    <div key={order.id} className="bg-white border border-custom-hairline rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 pb-4 border-b border-custom-hairline gap-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${order.statusColor}`}>{order.statusLabel}</span>
                          <span className="text-xs text-muted-foreground font-medium">{order.id}</span>
                          <span className="text-xs text-muted-foreground hidden md:inline">•</span>
                          <span className="text-xs text-muted-foreground">{order.date}</span>
                        </div>
                        <span className="text-sm font-semibold text-brand-teal-deep">{order.store}</span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0 border border-custom-hairline">
                          <img src={order.img} alt={order.item} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">{order.item}</h4>
                          <p className="text-xs text-muted-foreground">{order.qty} x {order.price}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] text-muted-foreground mb-1 uppercase tracking-wider">Total Belanja</p>
                          <p className="font-bold text-brand-green-dark">{order.total}</p>
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-custom-hairline">
                        {order.status === "unpaid" && (
                          <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep text-sm h-9 px-6 rounded-full font-semibold">Bayar Sekarang</Button>
                        )}
                        {order.status === "processing" && (
                          <Button variant="outline" className="text-sm h-9 px-6 rounded-full border-custom-hairline-strong" disabled>Menunggu Penjual</Button>
                        )}
                        {order.status === "shipped" && (
                          <>
                            <Button variant="outline" className="text-sm h-9 px-4 rounded-full border-custom-hairline-strong">Lacak Resi</Button>
                            <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep text-sm h-9 px-4 rounded-full font-semibold">Selesai Pesanan</Button>
                          </>
                        )}
                        {order.status === "completed" && (
                          <>
                            <Button variant="outline" className="text-sm h-9 px-4 rounded-full border-custom-hairline-strong">Beli Lagi</Button>
                            <Button className="bg-brand-teal-deep hover:bg-brand-teal text-white text-sm h-9 px-4 rounded-full font-semibold">Beri Ulasan</Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB: ALAMAT PENGIRIMAN */}
          {activeTab === "address" && (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-medium">Alamat Pengiriman</h2>
                <Button className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep h-9 px-4 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Tambah Alamat
                </Button>
              </div>

              <div className="space-y-4">
                <div className="bg-white border-2 border-brand-green rounded-xl p-5 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-brand-green text-brand-teal-deep text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Utama</div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-brand-teal-deep flex items-center gap-2">Rumah <span className="font-normal text-muted-foreground text-sm">({userInfo.name})</span></h4>
                  </div>
                  <p className="text-sm text-foreground mb-1">{userInfo.phone}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed w-5/6">Jl. Merdeka No. 45, RT 01/RW 02, Kel. Suka Maju, Kec. Lembang, Kabupaten Bandung Barat, Jawa Barat 40391</p>
                  
                  <div className="flex gap-4 mt-4 pt-4 border-t border-custom-hairline">
                    <button className="text-sm font-medium text-brand-green-dark hover:underline flex items-center gap-1"><Edit2 className="w-3.5 h-3.5" /> Ubah</button>
                  </div>
                </div>

                <div className="bg-white border border-custom-hairline rounded-xl p-5 shadow-sm hover:border-gray-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-brand-teal-deep flex items-center gap-2">Kantor <span className="font-normal text-muted-foreground text-sm">({userInfo.name})</span></h4>
                  </div>
                  <p className="text-sm text-foreground mb-1">{userInfo.phone}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed w-5/6">Gedung AgriTech Tower Lt. 12, Jl. Sudirman No. 88, Jakarta Pusat, DKI Jakarta 10220</p>
                  
                  <div className="flex gap-4 mt-4 pt-4 border-t border-custom-hairline">
                    <button className="text-sm font-medium text-brand-green-dark hover:underline flex items-center gap-1"><Edit2 className="w-3.5 h-3.5" /> Ubah</button>
                    <button className="text-sm font-medium text-muted-foreground hover:text-brand-green-dark">Jadikan Utama</button>
                    <button className="text-sm font-medium text-red-500 hover:text-red-700 flex items-center gap-1 ml-auto"><Trash2 className="w-3.5 h-3.5" /> Hapus</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB: PENGATURAN AKUN */}
          {activeTab === "account" && (
            <>
              <h2 className="text-2xl font-medium mb-6">Pengaturan Akun</h2>
              <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-custom-hairline">
                  <div className="w-20 h-20 bg-brand-green-soft rounded-full flex items-center justify-center text-brand-teal-deep font-bold text-3xl uppercase">
                    {userInfo.name.substring(0, 2)}
                  </div>
                  <div>
                    <Button variant="outline" className="text-sm h-9 px-4 rounded-full border-custom-hairline-strong mb-2">Ubah Foto Profil</Button>
                    <p className="text-xs text-muted-foreground">Ekstensi file: .JPG .JPEG .PNG, maksimal 2MB.</p>
                  </div>
                </div>

                <form className="space-y-5 max-w-xl">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                    <label className="text-sm font-medium text-muted-foreground">Nama Lengkap</label>
                    <Input className="md:col-span-2 h-10 border-custom-hairline-strong" defaultValue={userInfo.name} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input type="email" className="md:col-span-2 h-10 border-custom-hairline-strong bg-gray-50 text-muted-foreground" defaultValue={userInfo.email} readOnly />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                    <label className="text-sm font-medium text-muted-foreground">No. Handphone</label>
                    <Input className="md:col-span-2 h-10 border-custom-hairline-strong" defaultValue={userInfo.phone} />
                  </div>
                  
                  <div className="pt-6 border-t border-custom-hairline mt-8">
                    <h3 className="font-semibold text-lg mb-4">Ubah Password</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                        <label className="text-sm font-medium text-muted-foreground">Password Lama</label>
                        <Input type="password" placeholder="••••••••" className="md:col-span-2 h-10 border-custom-hairline-strong" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                        <label className="text-sm font-medium text-muted-foreground">Password Baru</label>
                        <Input type="password" placeholder="••••••••" className="md:col-span-2 h-10 border-custom-hairline-strong" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <Button type="button" className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full px-8 h-10">
                      Simpan Perubahan
                    </Button>
                  </div>
                </form>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
