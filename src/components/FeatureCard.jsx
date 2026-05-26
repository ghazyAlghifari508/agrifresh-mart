import { CheckCircle2 } from "lucide-react";

export default function FeatureCard({ title, description }) {
  return (
    <div className="bg-custom-surface rounded-xl p-8 border border-custom-hairline hover:shadow-lg transition-all duration-300 flex flex-col">
      <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center border border-custom-hairline mb-6 shadow-sm">
        <CheckCircle2 className="w-6 h-6 text-brand-green" />
      </div>
      <h3 className="text-[22px] font-medium mb-3">{title}</h3>
      <p className="text-muted-foreground text-[16px] leading-[1.55]">{description}</p>
    </div>
  );
}
