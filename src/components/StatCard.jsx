import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function StatCard({ title, value, trend, icon, isPositive = true, trendText = "dibanding bulan lalu" }) {
  return (
    <div className="bg-white border border-custom-hairline rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-muted-foreground font-medium mb-1">{title}</p>
          <h3 className="text-2xl lg:text-3xl font-bold text-brand-teal-deep">{value}</h3>
        </div>
        {icon && (
          <div className="p-2 bg-custom-surface-soft rounded-lg text-brand-teal-deep">
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div className={`flex items-center text-xs font-medium mt-2 ${isPositive ? 'text-brand-green-dark' : 'text-red-500'}`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
          {trend} {trendText}
        </div>
      )}
    </div>
  );
}
