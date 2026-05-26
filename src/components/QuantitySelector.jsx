import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ value, onChange, className = "h-9 w-[120px]" }) {
  return (
    <div className={`flex items-center border border-custom-hairline-strong rounded-md ${className}`}>
      <button 
        onClick={() => onChange(Math.max(1, value - 1))}
        className="w-11 h-full flex items-center justify-center text-muted-foreground hover:bg-custom-surface"
      >
        <Minus className="w-4 h-4" />
      </button>
      <input 
        type="text" 
        value={value} 
        onChange={(e) => onChange(parseInt(e.target.value) || 1)}
        className="flex-1 min-w-0 h-full text-center text-sm font-medium focus:outline-none bg-transparent"
      />
      <button 
        onClick={() => onChange(value + 1)}
        className="w-11 h-full flex items-center justify-center text-muted-foreground hover:bg-custom-surface"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
