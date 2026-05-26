import { SearchX } from "lucide-react";

export default function AdminKomplain() {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-1 text-foreground">Dispute & Komplain</h2>
        <p className="text-muted-foreground text-sm">Tangani masalah transaksi antara pembeli dan penjual.</p>
      </div>

      <div className="bg-white border border-custom-hairline rounded-xl shadow-sm p-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <SearchX className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="font-medium text-lg mb-2">Tidak ada komplain aktif</h3>
        <p className="text-muted-foreground text-sm max-w-sm">Saat ini tidak ada laporan sengketa transaksi dari pembeli maupun penjual yang perlu ditangani.</p>
      </div>
    </>
  );
}
