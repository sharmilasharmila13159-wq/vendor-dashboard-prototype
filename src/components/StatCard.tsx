import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  gradient: string;
  delay?: number;
}

export function StatCard({ title, value, icon: Icon, color, gradient, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`bg-gradient-to-br ${gradient} rounded-2xl p-6 shadow-lg text-white relative overflow-hidden`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <Icon className="w-8 h-8" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3, type: "spring" }}
            className="text-4xl"
          >
            {value}
          </motion.div>
        </div>
        <h3 className="text-lg opacity-90">{title}</h3>
      </div>
    </motion.div>
  );
}
