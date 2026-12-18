import { motion } from 'motion/react';
import { ArrowLeft, Package, AlertTriangle, TrendingDown, Edit3, Save, X } from 'lucide-react';
import { InventoryItem } from '../types';
import { getStockColor, getStockBadgeColor } from '../utils/helpers';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState } from 'react';

interface InventoryManagementProps {
  inventory: InventoryItem[];
  onBack: () => void;
  onUpdateStock: (itemId: string, newQuantity: number) => void;
}

export function InventoryManagement({ inventory, onBack, onUpdateStock }: InventoryManagementProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);

  const lowStockItems = inventory.filter(item => item.quantity <= item.reorderLevel);
  const criticalItems = inventory.filter(item => item.quantity <= 3);

  const chartData = inventory.slice(0, 8).map(item => ({
    name: item.name.length > 15 ? item.name.substring(0, 12) + '...' : item.name,
    quantity: item.quantity,
    reorderLevel: item.reorderLevel
  }));

  const handleEdit = (item: InventoryItem) => {
    setEditingId(item.id);
    setEditValue(item.quantity);
  };

  const handleSave = (itemId: string) => {
    onUpdateStock(itemId, editValue);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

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
            <h1 className="text-2xl text-gray-800">Inventory Management</h1>
            <p className="text-sm text-gray-600">Track and manage your stock levels</p>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Alert Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {criticalItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-8 h-8" />
                <h3 className="text-xl">Critical Stock Alert</h3>
              </div>
              <p className="mb-2">{criticalItems.length} item(s) critically low (≤3 units)</p>
              <div className="flex flex-wrap gap-2">
                {criticalItems.map(item => (
                  <span key={item.id} className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                    {item.name}
                  </span>
                ))}
              </div>
              <div className="mt-4 text-sm bg-white/10 rounded-xl p-3">
                🔴 <strong>Action Required:</strong> Reorder immediately to prevent stockouts
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-2xl p-6 shadow-lg"
          >
            <div className="flex items-center gap-3 mb-3">
              <TrendingDown className="w-8 h-8" />
              <h3 className="text-xl">Low Stock Warning</h3>
            </div>
            <p className="mb-2">{lowStockItems.length} item(s) below reorder level</p>
            <div className="flex flex-wrap gap-2">
              {lowStockItems.slice(0, 4).map(item => (
                <span key={item.id} className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                  {item.name}
                </span>
              ))}
              {lowStockItems.length > 4 && (
                <span className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                  +{lowStockItems.length - 4} more
                </span>
              )}
            </div>
            <div className="mt-4 text-sm bg-white/10 rounded-xl p-3">
              🟡 <strong>Tip:</strong> Stock auto-update reduces manual errors
            </div>
          </motion.div>
        </div>

        {/* Stock Level Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg mb-8"
        >
          <h2 className="text-xl mb-6 text-gray-800">Stock Level Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => {
                  const item = inventory[index];
                  let fill = '#10b981'; // green
                  if (item.quantity <= 3) fill = '#ef4444'; // red
                  else if (item.quantity <= 10) fill = '#eab308'; // yellow
                  return <Cell key={`cell-${index}`} fill={fill} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-6 flex items-center gap-6 justify-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-gray-600">Healthy (&gt;10)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-gray-600">Low (≤10)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-gray-600">Critical (≤3)</span>
            </div>
          </div>
        </motion.div>

        {/* Inventory Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl text-gray-800 flex items-center gap-2">
              <Package className="w-5 h-5" />
              All Inventory Items
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Product</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Category</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Price</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Stock</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Status</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item, idx) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-gray-800">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{item.category}</td>
                    <td className="px-6 py-4 text-gray-800">₹{item.price}</td>
                    <td className="px-6 py-4">
                      {editingId === item.id ? (
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(parseInt(e.target.value) || 0)}
                          className="w-20 px-2 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          min="0"
                        />
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getStockColor(item.quantity)}`} />
                          <span className="text-gray-800">{item.quantity}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs border ${getStockBadgeColor(item.quantity)}`}>
                        {item.quantity <= 3 ? 'Critical' : item.quantity <= 10 ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {editingId === item.id ? (
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleSave(item.id)}
                            className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200"
                          >
                            <Save className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleCancel}
                            className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                          >
                            <X className="w-4 h-4" />
                          </motion.button>
                        </div>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleEdit(item)}
                          className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                        >
                          <Edit3 className="w-4 h-4" />
                        </motion.button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="text-sm text-gray-500 bg-green-50 rounded-xl p-3">
              💡 <strong>Color Rules:</strong> Quantity &gt;10 = GREEN (Healthy) | Quantity ≤10 = YELLOW (Low) | Quantity ≤3 = RED (Critical)
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
