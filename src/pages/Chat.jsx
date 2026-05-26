import { Search, Send, CheckCheck, MoreVertical, Store, User } from "lucide-react";

export default function Chat() {
  return (
    <div className="bg-custom-canvas min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="bg-white border border-custom-hairline rounded-xl shadow-sm h-[700px] flex overflow-hidden">
          
          {/* Chat List */}
          <div className="w-1/3 border-r border-custom-hairline flex flex-col bg-gray-50/50">
            <div className="p-4 border-b border-custom-hairline bg-white">
              <h2 className="font-semibold text-lg mb-4">Pesan</h2>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="text" placeholder="Cari chat..." className="pl-9 pr-4 py-2 w-full rounded-md border border-custom-hairline text-sm focus:outline-none" />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {/* Chat Item 1 */}
              <div className="p-4 border-b border-custom-hairline cursor-pointer bg-brand-green-soft/20 border-l-4 border-l-brand-green">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-medium text-sm flex items-center gap-2">
                    <Store className="w-4 h-4 text-brand-teal" /> Koperasi Lembang
                  </h4>
                  <span className="text-xs text-muted-foreground">10:42</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600 truncate pr-4">Halo Kak, pesanan tomat 5kg sudah...</p>
                  <span className="w-5 h-5 bg-brand-green rounded-full flex items-center justify-center text-brand-teal-deep text-[10px] font-bold">1</span>
                </div>
              </div>

              {/* Chat Item 2 */}
              <div className="p-4 border-b border-custom-hairline cursor-pointer hover:bg-gray-50">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-medium text-sm flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" /> CS AgriMarket
                  </h4>
                  <span className="text-xs text-muted-foreground">Kemarin</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500 truncate pr-4">Terkait laporan komplain Anda...</p>
                  <CheckCheck className="w-4 h-4 text-blue-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Chat Room */}
          <div className="flex-1 flex flex-col bg-white">
            {/* Chat Header */}
            <div className="h-16 px-6 border-b border-custom-hairline flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green-soft rounded-full flex items-center justify-center text-brand-teal-deep font-bold">
                  KL
                </div>
                <div>
                  <h3 className="font-medium">Koperasi Lembang Makmur</h3>
                  <p className="text-xs text-brand-green-dark flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-brand-green"></span> Online
                  </p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30 space-y-4">
              <div className="flex justify-center">
                <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full">Hari ini</span>
              </div>
              
              <div className="flex flex-col items-end">
                <div className="bg-brand-green text-brand-teal-deep p-3 rounded-2xl rounded-tr-sm max-w-md shadow-sm">
                  <p className="text-sm">Halo Min, apakah tomat cherry-nya ready 5kg untuk dikirim besok pagi?</p>
                </div>
                <span className="text-xs text-gray-400 mt-1 flex items-center gap-1">10:40 <CheckCheck className="w-3 h-3 text-blue-500" /></span>
              </div>

              <div className="flex flex-col items-start">
                <div className="bg-white border border-custom-hairline p-3 rounded-2xl rounded-tl-sm max-w-md shadow-sm">
                  <p className="text-sm text-gray-700">Halo Kak, pesanan tomat 5kg sudah kami siapkan. Akan dikirim besok jam 08:00 via cold chain express ya!</p>
                </div>
                <span className="text-xs text-gray-400 mt-1">10:42</span>
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-custom-hairline bg-white flex gap-3 items-center">
              <input 
                type="text" 
                placeholder="Tulis pesan..." 
                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-brand-green" 
              />
              <button className="w-10 h-10 bg-brand-teal-deep rounded-full flex items-center justify-center text-brand-green hover:bg-brand-teal transition-colors">
                <Send className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
