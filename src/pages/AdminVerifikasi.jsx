import { FileText, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminVerifikasi() {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-1 text-foreground">Verifikasi Penjual</h2>
        <p className="text-muted-foreground text-sm">Tinjau kelengkapan dokumen Koperasi dan Distributor (B2B).</p>
      </div>

      <div className="bg-white border border-custom-hairline rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-custom-hairline flex justify-between items-center bg-white">
          <h3 className="font-medium text-lg">Antrean Verifikasi (3)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-custom-surface-soft text-muted-foreground border-b border-custom-hairline">
              <tr>
                <th className="px-6 py-3 font-medium">Nama Toko / Koperasi</th>
                <th className="px-6 py-3 font-medium">Tipe Penjual</th>
                <th className="px-6 py-3 font-medium">Dokumen</th>
                <th className="px-6 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-custom-hairline">
              <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-foreground">KUD Tani Makmur Sejahtera</p>
                  <p className="text-muted-foreground text-xs mt-1">Jawa Tengah</p>
                </td>
                <td className="px-6 py-4">
                  <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 font-medium text-xs rounded-full px-3">Koperasi</Badge>
                </td>
                <td className="px-6 py-4">
                  <button className="flex items-center text-sm text-brand-teal hover:text-brand-teal-deep transition-colors">
                    <FileText className="w-4 h-4 mr-1.5" /> Lihat KTP & Izin Usaha
                  </button>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <Button variant="outline" size="sm" className="h-8 text-red-500 border-red-200 hover:bg-red-50">
                    <XCircle className="w-4 h-4 mr-1.5" /> Tolak
                  </Button>
                  <Button size="sm" className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold h-8">
                    <CheckCircle className="w-4 h-4 mr-1.5" /> Setujui
                  </Button>
                </td>
              </tr>
              <tr className="hover:bg-custom-surface-soft/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-foreground">PT Saprodi Inti</p>
                  <p className="text-muted-foreground text-xs mt-1">Jawa Timur</p>
                </td>
                <td className="px-6 py-4">
                  <Badge className="bg-purple-50 text-purple-700 hover:bg-purple-50 font-medium text-xs rounded-full px-3">Distributor</Badge>
                </td>
                <td className="px-6 py-4">
                  <button className="flex items-center text-sm text-brand-teal hover:text-brand-teal-deep transition-colors">
                    <FileText className="w-4 h-4 mr-1.5" /> Lihat KTP & SIUP
                  </button>
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <Button variant="outline" size="sm" className="h-8 text-red-500 border-red-200 hover:bg-red-50">
                    <XCircle className="w-4 h-4 mr-1.5" /> Tolak
                  </Button>
                  <Button size="sm" className="bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold h-8">
                    <CheckCircle className="w-4 h-4 mr-1.5" /> Setujui
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
