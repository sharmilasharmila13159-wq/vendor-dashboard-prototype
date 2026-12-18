import { motion } from 'motion/react';
import { Store, Truck } from 'lucide-react';
import { UserRole } from '../types';

interface RoleSelectionProps {
  onSelectRole: (role: UserRole) => void;
}

export function RoleSelection({ onSelectRole }: RoleSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-5xl mb-4 text-white"
        >
          ONDC Quick-Commerce
        </motion.h1>
        <p className="text-xl text-white/90 mb-12">Select Your Role to Continue</p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => onSelectRole('vendor')}
            className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-purple-500/50 transition-all group"
          >
            <motion.div
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-green-500 group-hover:to-emerald-700"
            >
              <Store className="w-12 h-12 text-white" />
            </motion.div>
            <h2 className="text-3xl mb-3 text-gray-800">Vendor</h2>
            <p className="text-gray-600">
              Manage orders, inventory, and delivery coordination
            </p>
            <div className="mt-6">
              <span className="inline-block px-6 py-2 bg-green-100 text-green-700 rounded-full text-sm">
                Login to Continue →
              </span>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => onSelectRole('delivery-agent')}
            className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-blue-500/50 transition-all group"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-blue-500 group-hover:to-indigo-700"
            >
              <Truck className="w-12 h-12 text-white" />
            </motion.div>
            <h2 className="text-3xl mb-3 text-gray-800">Delivery Agent</h2>
            <p className="text-gray-600">
              View assigned orders and update delivery status
            </p>
            <div className="mt-6">
              <span className="inline-block px-6 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
                Login to Continue →
              </span>
            </div>
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-white/80"
        >
          <p className="text-sm">✨ Free access for small vendors | Privacy-first design</p>
        </motion.div>
      </motion.div>
    </div>
  );
}