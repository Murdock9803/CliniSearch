import { motion } from "framer-motion";
import type { LucideIcon } from 'lucide-react';

interface KPICardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  delay?: number;
}

export function KPICard({ icon: Icon, label, value, change, changeType = 'neutral', delay = 0 }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-strong rounded-xl p-4 md:p-6 border border-white border-opacity-10 hover:border-[#00E5C1] hover:border-opacity-30 transition-all duration-200 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-opacity-15 transition-all duration-200">
          <Icon className="w-6 h-6 text-[#00E5C1]" />
        </div>
        {change && (
          <span
            className={`text-sm px-2 py-1 rounded transition-all duration-200 ${
              changeType === 'positive'
                ? 'text-[#00E5C1]'
                : changeType === 'negative'
                ? 'text-[#FF6B5A]'
                : 'text-[#B8C5D3]'
            }`}
          >
            {change}
          </span>
        )}
      </div>
      <h2 className="text-white mb-1">{value}</h2>
      <p className="text-[#B8C5D3] text-sm">{label}</p>
    </motion.div>
  );
}