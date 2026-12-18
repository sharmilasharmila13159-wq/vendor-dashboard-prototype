import { motion } from 'motion/react';
import { AlertTriangle, TrendingUp } from 'lucide-react';
import { isPeakHour } from '../utils/helpers';

export function PeakHourAlert() {
  const currentHour = new Date().getHours();
  const isPeak = isPeakHour(currentHour);

  if (!isPeak) return null;

  const peakLabel = currentHour >= 18 ? 'Dinner Rush (6-9 PM)' : 'Lunch Rush (12-2 PM)';

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-2xl p-6 shadow-lg mb-6 relative overflow-hidden"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
      />
      <div className="flex items-center gap-4 relative z-10">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <AlertTriangle className="w-8 h-8" />
        </motion.div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl">Peak Hour Alert</h3>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-white/90">{peakLabel} - High order volume expected</p>
        </div>
      </div>
      <div className="mt-4 text-sm text-white/80 bg-white/10 rounded-xl p-3">
        💡 <strong>Tip:</strong> Peak-hour alert prevents order overload and helps prioritize urgent orders
      </div>
    </motion.div>
  );
}
