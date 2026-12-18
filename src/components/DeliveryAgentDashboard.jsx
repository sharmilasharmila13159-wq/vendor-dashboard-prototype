import { motion } from 'motion/react';
import { Truck, Package, MapPin, CheckCircle, Clock, LogOut, TrendingUp } from 'lucide-react';
import { formatTime, getStatusColor } from '../utils/helpers';

export function DeliveryAgentDashboard({ orders, agentId, onUpdateOrderStatus, onLogout }) {
  const myOrders = orders.filter(o => o.deliveryAgentId === agentId);
  const activeOrders = myOrders.filter(o => ['ready', 'picked-up'].includes(o.status));
  const completedOrders = myOrders.filter(o => o.status === 'delivered');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-md border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-gray-800">Delivery Agent Portal</h1>
              <p className="text-sm text-gray-600">Manage your deliveries</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </motion.button>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Package className="w-8 h-8" />
              <span className="text-4xl">{activeOrders.length}</span>
            </div>
            <h3 className="text-lg opacity-90">Active Deliveries</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-green-400 to-emerald-600 text-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8" />
              <span className="text-4xl">{completedOrders.length}</span>
            </div>
            <h3 className="text-lg opacity-90">Completed Today</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-purple-500 to-pink-600 text-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8" />
              <span className="text-4xl">{myOrders.length}</span>
            </div>
            <h3 className="text-lg opacity-90">Total Assigned</h3>
          </motion.div>
        </div>

        {/* Active Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-2xl mb-6 text-gray-800">Active Deliveries</h2>
          {activeOrders.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {activeOrders.map((order, idx) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl text-gray-800">{order.id}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        {formatTime(order.orderTime)}
                      </p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm border ${getStatusColor(order.status)}`}>
                      {order.status === 'ready' ? 'Ready for Pickup' : 'Picked Up'}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">Delivery Location</p>
                      <p className="text-gray-800">Customer Location #{order.customerId.split('-')[1]}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xl text-gray-800">₹{order.totalAmount}</span>
                    {order.status === 'ready' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onUpdateOrderStatus(order.id, 'picked-up')}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-colors"
                      >
                        Mark as Picked Up
                      </motion.button>
                    )}
                    {order.status === 'picked-up' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onUpdateOrderStatus(order.id, 'delivered')}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-colors"
                      >
                        Mark as Delivered
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-12 shadow-lg text-center"
            >
              <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-xl text-gray-500">No active deliveries</p>
              <p className="text-sm text-gray-400 mt-2">New orders will appear here</p>
            </motion.div>
          )}
        </motion.div>

        {/* Completed Orders */}
        {completedOrders.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl mb-6 text-gray-800">Completed Deliveries</h2>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {completedOrders.map((order, idx) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center justify-between p-6 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-800">{order.id}</p>
                      <p className="text-sm text-gray-500">{order.items.length} items • ₹{order.totalAmount}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm border border-green-300">
                      Delivered
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{formatTime(order.orderTime)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Privacy Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-6 border border-purple-200"
        >
          <h3 className="text-lg mb-3 text-gray-800 flex items-center gap-2">
            🔒 Privacy-First Design
          </h3>
          <p className="text-sm text-gray-700">
            You only see order status and location references - no customer personal information is shared to protect privacy.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
