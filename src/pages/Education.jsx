import { Link } from "react-router-dom";
import { BookOpen, Video, FileText, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const COURSES = [
  {
    id: 1,
    title: "Teknik Irigasi Tetes untuk Lahan Kering",
    category: "Agroteknologi",
    color: "bg-accent-purple",
    duration: "45 Menit",
    type: "Video",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=500&q=80"
  },
  {
    id: 2,
    title: "Membuat Pupuk Kompos Berkualitas",
    category: "Organik",
    color: "bg-brand-green",
    duration: "30 Menit",
    type: "Artikel",
    image: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=500&q=80"
  },
  {
    id: 3,
    title: "Manajemen Keuangan Koperasi Tani",
    category: "Bisnis",
    color: "bg-accent-orange",
    duration: "1 Jam 15 Menit",
    type: "Kursus",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80"
  },
  {
    id: 4,
    title: "Strategi Menembus Pasar Supermarket",
    category: "Marketing",
    color: "bg-brand-teal",
    duration: "50 Menit",
    type: "Video",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80"
  }
];

export default function Education() {
  return (
    <div className="bg-custom-canvas min-h-screen pb-24">
      {/* Education Hero */}
      <div className="bg-brand-teal-deep text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-medium tracking-tight mb-6">AgriMarket Edukasi</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">Tingkatkan produktivitas dan keuntungan bisnis pertanian Anda melalui modul belajar dari pakar agrikultur.</p>
          
          <div className="max-w-2xl mx-auto relative">
            <input 
              type="text" 
              placeholder="Cari materi pembelajaran..." 
              className="w-full h-14 pl-6 pr-32 rounded-md text-foreground focus:outline-none"
            />
            <button className="absolute right-2 top-2 bottom-2 px-6 bg-brand-green text-brand-teal-deep font-semibold rounded-md hover:bg-brand-green-dark">
              Cari
            </button>
          </div>
        </div>
      </div>

      {/* Course Catalog Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-[28px] font-medium">Katalog Pembelajaran</h2>
          <Link to="#" className="text-brand-green-dark font-medium text-sm flex items-center hover:underline">
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map(course => (
            <div key={course.id} className="bg-white border border-custom-hairline rounded-xl overflow-hidden hover:shadow-md transition-all group flex flex-col h-full">
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                {/* Category Accent Badge like MongoDB University */}
                <span className={`${course.color} text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm self-start mb-4`}>
                  {course.category}
                </span>
                
                <h3 className="text-[18px] font-semibold leading-snug mb-3 flex-1">{course.title}</h3>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5 mt-auto">
                  <div className="flex items-center gap-1.5">
                    {course.type === 'Video' ? <Video className="w-3.5 h-3.5" /> : 
                     course.type === 'Artikel' ? <FileText className="w-3.5 h-3.5" /> : 
                     <BookOpen className="w-3.5 h-3.5" />}
                    {course.type}
                  </div>
                  <div className="flex items-center gap-1.5">
                    • {course.duration}
                  </div>
                </div>

                <Link to="#" className="text-sm font-medium text-brand-green-dark hover:underline flex items-center">
                  Mulai Belajar <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
