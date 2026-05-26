import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product._id}`} className="bg-white border border-custom-hairline rounded-xl overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        <img src={product.images?.[0] || 'https://via.placeholder.com/500'} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-2 left-2 flex gap-1">
          {product.tags && product.tags.includes('Organik') && (
            <Badge className="bg-brand-green text-brand-teal-deep hover:bg-brand-green font-bold text-[10px] uppercase tracking-wider rounded-sm px-2">Organik</Badge>
          )}
          {product.tags && product.tags.includes('Saprodi') && (
            <Badge className="bg-accent-purple text-white hover:bg-accent-purple font-bold text-[10px] uppercase tracking-wider rounded-sm px-2">Saprodi</Badge>
          )}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium text-base mb-1 line-clamp-2 leading-snug">{product.name}</h3>
        <p className="text-[18px] font-bold text-brand-teal-deep mb-2">
          Rp {(product.pricing?.basePrice || 0).toLocaleString('id-ID')}
          <span className="text-sm font-normal text-muted-foreground">/{product.unit}</span>
        </p>
        
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3 mt-auto">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span>{product.rating?.average || 0}</span>
          <span className="mx-1">•</span>
          <span>Terjual {product.totalSold || 0}</span>
        </div>
        
        <div className="text-xs text-muted-foreground border-t border-custom-hairline pt-3 flex justify-between items-center">
          <span>{product.storeId?.name || 'Toko Tidak Diketahui'}</span>
          <span className="flex items-center gap-0.5">{product.storeId?.city || '-'}</span>
        </div>
      </div>
    </Link>
  );
}
