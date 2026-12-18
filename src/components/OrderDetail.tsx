import { motion } from 'motion/react';
import { ArrowLeft, Clock, Package, MapPin, User, CheckCircle } from 'lucide-react';
import { Order, OrderStatus, DeliveryAgent } from '../types';
import { getStatusColor, formatTime } from '../utils/helpers';

interface OrderDetailProps {
  order: Order;
  deliveryAgents: DeliveryAgent[];
  onBack: () => void;
  onAssignAgent: (orderId: string, agentId: string) => void;
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

export function OrderDetail({ order, deliveryAgents, onBack, onAssignAgent, onUpdateStatus }: OrderDetailProps) {
  const statusColor = getStatusColor(order.status);
  const availableAgents = deliveryAgents.filter(agent => agent.status === 'available');

  const statusSteps: OrderStatus[] = ['pending', 'preparing', 'ready', 'picked-up', 'delivered'];
  const currentStepIndex = statusSteps.indexOf(order.status);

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
            <h1 className="text-2xl text-gray-800">Order Details</h1>
            <p className="text-sm text-gray-600">{order.id}</p>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl text-gray-800">Order Status</h2>
                <span className={`px-4 py-2 rounded-full text-sm border ${statusColor}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('-', ' ')}
                </span>
              </div>

              {/* Status Timeline */}
              <div className="relative">
                {statusSteps.map((step, idx) => {
                  const isCompleted = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  
                  return (
                    <div key={step} className="flex items-center gap-4 mb-6 last:mb-0">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-4 ${
                          isCompleted
                            ? 'bg-green-500 border-green-200'
                            : 'bg-gray-200 border-gray-300'
                        }`}
                      >
                        {isCompleted && <CheckCircle className="w-6 h-6 text-white" />}
                      </motion.div>
                      <div className="flex-1">
                        <p className={`${isCompleted ? 'text-gray-800' : 'text-gray-400'}`}>
                          {step.charAt(0).toUpperCase() + step.slice(1).replace('-', ' ')}
                        </p>
                        {isCurrent && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-sm text-green-600"
                          >
                            Current status
                          </motion.p>
                        )}
                      </div>
                      {idx < statusSteps.length - 1 && (
                        <div className="absolute left-6 w-0.5 h-6 bg-gray-300" style={{ top: `${(idx + 1) * 72}px` }} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quick Actions */}
              {order.status === 'preparing' && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onUpdateStatus(order.id, 'ready')}
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-colors"
                >
                  Mark as Ready for Pickup
                </motion.button>
              )}
              
              <div className="mt-4 text-sm text-gray-500 bg-green-50 rounded-xl p-3">
                💡 <strong>Tip:</strong> Automatic stock deduction when order is accepted
              </div>
            </motion.div>

            {/* Order Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-xl mb-4 text-gray-800 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Order Items
              </h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-800">₹{item.price}</p>
                      <p className="text-sm text-gray-600">₹{item.price * item.quantity}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                <span className="text-xl text-gray-800">Total Amount</span>
                <span className="text-2xl text-gray-800">₹{order.totalAmount}</span>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-xl mb-4 text-gray-800">Order Information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Order Time</p>
                    <p className="text-gray-800">{formatTime(order.orderTime)}</p>
                    <p className="text-xs text-gray-500">{order.orderTime.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Customer ID</p>
                    <p className="text-gray-800">{order.customerId}</p>
                    <p className="text-xs text-gray-500">Status updates only</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500 bg-purple-50 rounded-xl p-3">
                🔒 <strong>Privacy-first:</strong> No personal customer data is shown
              </div>
            </motion.div>

            {/* Delivery Agent */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-xl mb-4 text-gray-800 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Delivery Agent
              </h2>
              {order.deliveryAgentId ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-sm text-gray-600 mb-1">Assigned to</p>
                  <p className="text-gray-800">{order.deliveryAgentName}</p>
                  <p className="text-xs text-green-600 mt-2">✓ Agent assigned</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-600 mb-4">No agent assigned yet</p>
                  {availableAgents.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-sm text-gray-700 mb-2">Available agents:</p>
                      {availableAgents.map((agent) => (
                        <motion.button
                          key={agent.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onAssignAgent(order.id, agent.id)}
                          className="w-full p-3 bg-blue-50 hover:bg-blue-100 rounded-xl text-left transition-colors border border-blue-200"
                        >
                          <p className="text-gray-800">{agent.name}</p>
                          <p className="text-xs text-gray-600">
                            {agent.totalDeliveries} total deliveries
                          </p>
                        </motion.button>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                      <p className="text-sm text-yellow-800">No agents available</p>
                    </div>
                  )}
                </div>
              )}
              <div className="mt-4 text-sm text-gray-500 bg-blue-50 rounded-xl p-3">
                🚚 <strong>Tip:</strong> Agents receive instant notifications when assigned
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
