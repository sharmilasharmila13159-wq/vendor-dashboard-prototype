import { motion } from 'motion/react';
import { ArrowLeft, Users, Package, CheckCircle, TrendingUp } from 'lucide-react';
import { getAgentStatusColor } from '../utils/helpers';

export function DeliveryCoordination({ deliveryAgents, orders, onBack, onAssignOrder }) {
  const readyOrders = orders.filter(o => o.status === 'ready' && !o.deliveryAgentId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-md border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <div>
            <h1 className="text-2xl text-gray-800">Delivery Coordination</h1>
            <p className="text-sm text-gray-600">Manage delivery agents and assignments</p>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Delivery Agents */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-xl mb-6 text-gray-800 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Delivery Agents
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {deliveryAgents.map((agent, idx) => (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white">
                        {agent.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-gray-800">{agent.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div className={`w-2 h-2 rounded-full ${getAgentStatusColor(agent.status)}`} />
                          <span className="text-sm text-gray-600 capitalize">{agent.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white rounded-lg p-3">
                        <p className="text-2xl text-indigo-600">{agent.currentOrders}</p>
                        <p className="text-xs text-gray-600">Current Orders</p>
                      </div>
                      <div className="bg-white rounded-lg p-3">
                        <p className="text-2xl text-green-600">{agent.totalDeliveries}</p>
                        <p className="text-xs text-gray-600">Total Delivered</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 text-sm text-gray-500 bg-blue-50 rounded-xl p-3">
                💡 <strong>Status Legend:</strong> 🟢 Available | 🟡 Busy | ⚪ Offline
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-xl mb-6 text-gray-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Performance Overview
              </h2>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-2xl text-gray-800">
                    {deliveryAgents.reduce((acc, agent) => acc + agent.totalDeliveries, 0)}
                  </p>
                  <p className="text-sm text-gray-600">Total Deliveries</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl text-white">
                    {deliveryAgents.filter(a => a.status === 'available').length}
                  </div>
                  <p className="text-2xl text-gray-800">{deliveryAgents.filter(a => a.status === 'available').length}</p>
                  <p className="text-sm text-gray-600">Available Now</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl text-white">
                    {deliveryAgents.reduce((acc, agent) => acc + agent.currentOrders, 0)}
                  </div>
                  <p className="text-2xl text-gray-800">
                    {deliveryAgents.reduce((acc, agent) => acc + agent.currentOrders, 0)}
                  </p>
                  <p className="text-sm text-gray-600">Active Orders</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Ready Orders */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-6"
            >
              <h2 className="text-xl mb-6 text-gray-800 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Ready for Pickup
              </h2>
              {readyOrders.length > 0 ? (
                <div className="space-y-4">
                  {readyOrders.map((order, idx) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-green-50 border border-green-200 rounded-xl p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-800">{order.id}</span>
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          Ready
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {order.items.length} item(s) • ₹{order.totalAmount}
                      </p>
                      <div className="space-y-2">
                        {deliveryAgents
                          .filter(agent => agent.status === 'available')
                          .map(agent => (
                            <motion.button
                              key={agent.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => onAssignOrder(order.id, agent.id)}
                              className="w-full px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                            >
                              Assign to {agent.name}
                            </motion.button>
                          ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">No orders ready for pickup</p>
                </div>
              )}
              <div className="mt-6 text-sm text-gray-500 bg-purple-50 rounded-xl p-3">
                🔔 <strong>Tip:</strong> Animated notifications when order is ready
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-6 border border-purple-200"
        >
          <h3 className="text-lg mb-3 text-gray-800 flex items-center gap-2">
            🚀 Privacy-First Delivery Coordination
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Delivery agents see only order ID and status - no customer personal data</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Instant notifications keep agents informed without compromising privacy</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Real-time status updates for seamless coordination</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
