import { motion } from 'motion/react';
import { Clock, Package, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { getStatusColor, formatTime } from '../utils/helpers';

interface OrderCardProps {
  order: Order;
  onViewDetails: (orderId: string) => void;
  onAccept?: (orderId: string) => void;
  onReject?: (orderId: string) => void;
  onUpdateStatus?: (orderId: string, status: OrderStatus) => void;
}

export function OrderCard({ order, onViewDetails, onAccept, onReject, onUpdateStatus }: OrderCardProps) {
  const statusColor = getStatusColor(order.status);

  const getStatusIcon = () => {
    switch (order.status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'preparing':
        return <Package className="w-4 h-4" />;
      case 'ready':
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl mb-1 text-gray-800">Order {order.id}</h3>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatTime(order.orderTime)}
          </p>
        </div>
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`px-4 py-2 rounded-full text-sm border flex items-center gap-2 ${statusColor}`}
        >
          {getStatusIcon()}
          {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('-', ' ')}
        </motion.span>
      </div>

      <div className="space-y-2 mb-4">
        {order.items.slice(0, 2).map((item, idx) => (
          <div key={item.id} className="flex items-center gap-3 text-sm text-gray-600">
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <span className="flex-1">{item.name}</span>
            <span className="text-gray-800">×{item.quantity}</span>
          </div>
        ))}
        {order.items.length > 2 && (
          <p className="text-sm text-gray-500 ml-15">+{order.items.length - 2} more items</p>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-xl text-gray-800">₹{order.totalAmount}</span>
        <div className="flex gap-2">
          {order.status === 'pending' && onAccept && onReject && (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onReject(order.id)}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
              >
                Reject
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAccept(order.id)}
                className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
              >
                Accept
              </motion.button>
            </>
          )}
          {order.status === 'preparing' && onUpdateStatus && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onUpdateStatus(order.id, 'ready')}
              className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
            >
              Mark Ready
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onViewDetails(order.id)}
            className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-colors flex items-center gap-2"
          >
            View <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
