import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Clock, Package, CheckCircle, TruckIcon, LogOut, BarChart3, Users, Box } from 'lucide-react';
import { Order, OrderStatus, InventoryItem, DeliveryAgent } from '../types';
import { StatCard } from './StatCard';
import { PeakHourAlert } from './PeakHourAlert';
import { OrderCard } from './OrderCard';
import { AIChatbot } from './AIChatbot';

interface VendorDashboardProps {
  orders: Order[];
  inventory: InventoryItem[];
  deliveryAgents: DeliveryAgent[];
  onViewOrderDetail: (orderId: string) => void;
  onAcceptOrder: (orderId: string) => void;
  onRejectOrder: (orderId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onNavigateToInventory: () => void;
  onNavigateToDelivery: () => void;
  onLogout: () => void;
}

export function VendorDashboard({
  orders,
  inventory,
  deliveryAgents,
  onViewOrderDetail,
  onAcceptOrder,
  onRejectOrder,
  onUpdateOrderStatus,
  onNavigateToInventory,
  onNavigateToDelivery,
  onLogout
}: VendorDashboardProps) {
  const [activeTab, setActiveTab] = useState<'all' | OrderStatus>('all');

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    ready: orders.filter(o => o.status === 'ready').length,
    delivered: orders.filter(o => o.status === 'delivered').length
  };

  const lowStockCount = inventory.filter(item => item.quantity <= item.reorderLevel).length;

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(o => o.status === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-md border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-gray-800">Vendor Dashboard</h1>
              <p className="text-sm text-gray-600">Manage your orders and inventory</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNavigateToInventory}
              className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl hover:from-yellow-500 hover:to-orange-600 transition-colors flex items-center gap-2"
            >
              <Box className="w-4 h-4" />
              Inventory
              {lowStockCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {lowStockCount}
                </span>
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNavigateToDelivery}
              className="px-4 py-2 bg-gradient-to-r from-blue-400 to-indigo-500 text-white rounded-xl hover:from-blue-500 hover:to-indigo-600 transition-colors flex items-center gap-2"
            >
              <Users className="w-4 h-4" />
              Delivery
            </motion.button>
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
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Peak Hour Alert */}
        <PeakHourAlert />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <StatCard
            title="Total Orders"
            value={stats.total}
            icon={ShoppingBag}
            color="indigo"
            gradient="from-indigo-500 to-purple-600"
            delay={0}
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon={Clock}
            color="yellow"
            gradient="from-yellow-400 to-orange-500"
            delay={0.1}
          />
          <StatCard
            title="Preparing"
            value={stats.preparing}
            icon={Package}
            color="blue"
            gradient="from-blue-400 to-indigo-500"
            delay={0.2}
          />
          <StatCard
            title="Ready"
            value={stats.ready}
            icon={CheckCircle}
            color="green"
            gradient="from-green-400 to-emerald-600"
            delay={0.3}
          />
          <StatCard
            title="Delivered"
            value={stats.delivered}
            icon={TruckIcon}
            color="emerald"
            gradient="from-emerald-400 to-teal-600"
            delay={0.4}
          />
        </div>

        {/* Order Lifecycle Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg mb-8"
        >
          <h3 className="text-xl mb-4 text-gray-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Order Lifecycle Progress
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Pending', count: stats.pending, max: stats.total, color: 'bg-yellow-500' },
              { label: 'Preparing', count: stats.preparing, max: stats.total, color: 'bg-blue-500' },
              { label: 'Ready', count: stats.ready, max: stats.total, color: 'bg-green-500' },
              { label: 'Delivered', count: stats.delivered, max: stats.total, color: 'bg-emerald-500' }
            ].map((item, idx) => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="text-sm text-gray-800">{item.count} / {item.max}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / Math.max(item.max, 1)) * 100}%` }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-sm text-gray-500 bg-blue-50 rounded-xl p-3">
            💡 <strong>Tip:</strong> Animated progress bars show real-time order lifecycle status
          </div>
        </motion.div>

        {/* Order Filters */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {[
            { key: 'all' as const, label: 'All Orders' },
            { key: 'pending' as const, label: 'Pending' },
            { key: 'preparing' as const, label: 'Preparing' },
            { key: 'ready' as const, label: 'Ready' },
            { key: 'delivered' as const, label: 'Delivered' }
          ].map((tab) => (
            <motion.button
              key={tab.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-xl transition-all whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onViewDetails={onViewOrderDetail}
              onAccept={onAcceptOrder}
              onReject={onRejectOrder}
              onUpdateStatus={onUpdateOrderStatus}
            />
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-gray-500"
          >
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-xl">No orders found</p>
          </motion.div>
        )}
      </div>

      <AIChatbot />
    </div>
  );
}
