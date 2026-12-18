import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoleSelection } from './components/RoleSelection';
import { LoginPage } from './components/LoginPage';
import { VendorDashboard } from './components/VendorDashboard';
import { OrderDetail } from './components/OrderDetail';
import { InventoryManagement } from './components/InventoryManagement';
import { DeliveryCoordination } from './components/DeliveryCoordination';
import { DeliveryAgentDashboard } from './components/DeliveryAgentDashboard';
import { UserRole, Order, InventoryItem, DeliveryAgent, OrderStatus } from './types';
import { mockOrders, mockInventory, mockDeliveryAgents } from './data/mockData';

type View = 
  | 'role-selection' 
  | 'vendor-login'
  | 'delivery-agent-login'
  | 'vendor-dashboard' 
  | 'order-detail' 
  | 'inventory' 
  | 'delivery-coordination'
  | 'delivery-agent-dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('role-selection');
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [deliveryAgents, setDeliveryAgents] = useState<DeliveryAgent[]>(mockDeliveryAgents);

  const handleSelectRole = (role: UserRole) => {
    setUserRole(role);
    if (role === 'vendor') {
      setCurrentView('vendor-login');
    } else {
      setCurrentView('delivery-agent-login');
    }
  };

  const handleLogin = (email: string, password: string) => {
    // In a real app, you would validate credentials here
    if (userRole === 'vendor') {
      setCurrentView('vendor-dashboard');
    } else {
      setCurrentView('delivery-agent-dashboard');
    }
  };

  const handleBackToRoleSelection = () => {
    setUserRole(null);
    setCurrentView('role-selection');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView('role-selection');
    setSelectedOrderId(null);
  };

  const handleViewOrderDetail = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentView('order-detail');
  };

  const handleAcceptOrder = (orderId: string) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          // Deduct stock from inventory
          order.items.forEach(item => {
            setInventory(prevInventory =>
              prevInventory.map(invItem => {
                if (invItem.name === item.name) {
                  return { ...invItem, quantity: invItem.quantity - item.quantity };
                }
                return invItem;
              })
            );
          });
          return { ...order, status: 'preparing' as OrderStatus };
        }
        return order;
      })
    );
  };

  const handleRejectOrder = (orderId: string) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.id === orderId) {
          // Rollback stock if previously accepted
          if (order.status !== 'pending') {
            order.items.forEach(item => {
              setInventory(prevInventory =>
                prevInventory.map(invItem => {
                  if (invItem.name === item.name) {
                    return { ...invItem, quantity: invItem.quantity + item.quantity };
                  }
                  return invItem;
                })
              );
            });
          }
          return { ...order, status: 'cancelled' as OrderStatus };
        }
        return order;
      })
    );
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const handleUpdateStock = (itemId: string, newQuantity: number) => {
    setInventory(prevInventory =>
      prevInventory.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleAssignAgent = (orderId: string, agentId: string) => {
    const agent = deliveryAgents.find(a => a.id === agentId);
    if (!agent) return;

    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? { ...order, deliveryAgentId: agentId, deliveryAgentName: agent.name }
          : order
      )
    );

    setDeliveryAgents(prevAgents =>
      prevAgents.map(a =>
        a.id === agentId
          ? { ...a, status: 'busy' as const, currentOrders: a.currentOrders + 1 }
          : a
      )
    );
  };

  const selectedOrder = orders.find(o => o.id === selectedOrderId);

  return (
    <AnimatePresence mode="wait">
      {currentView === 'role-selection' && (
        <motion.div
          key="role-selection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <RoleSelection onSelectRole={handleSelectRole} />
        </motion.div>
      )}

      {currentView === 'vendor-login' && userRole === 'vendor' && (
        <motion.div
          key="vendor-login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LoginPage
            role="vendor"
            onLogin={handleLogin}
            onBack={handleBackToRoleSelection}
          />
        </motion.div>
      )}

      {currentView === 'delivery-agent-login' && userRole === 'delivery-agent' && (
        <motion.div
          key="delivery-agent-login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LoginPage
            role="delivery-agent"
            onLogin={handleLogin}
            onBack={handleBackToRoleSelection}
          />
        </motion.div>
      )}

      {currentView === 'vendor-dashboard' && userRole === 'vendor' && (
        <motion.div
          key="vendor-dashboard"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
        >
          <VendorDashboard
            orders={orders}
            inventory={inventory}
            deliveryAgents={deliveryAgents}
            onViewOrderDetail={handleViewOrderDetail}
            onAcceptOrder={handleAcceptOrder}
            onRejectOrder={handleRejectOrder}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onNavigateToInventory={() => setCurrentView('inventory')}
            onNavigateToDelivery={() => setCurrentView('delivery-coordination')}
            onLogout={handleLogout}
          />
        </motion.div>
      )}

      {currentView === 'order-detail' && selectedOrder && (
        <motion.div
          key="order-detail"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
        >
          <OrderDetail
            order={selectedOrder}
            deliveryAgents={deliveryAgents}
            onBack={() => setCurrentView('vendor-dashboard')}
            onAssignAgent={handleAssignAgent}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        </motion.div>
      )}

      {currentView === 'inventory' && (
        <motion.div
          key="inventory"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
        >
          <InventoryManagement
            inventory={inventory}
            onBack={() => setCurrentView('vendor-dashboard')}
            onUpdateStock={handleUpdateStock}
          />
        </motion.div>
      )}

      {currentView === 'delivery-coordination' && (
        <motion.div
          key="delivery-coordination"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
        >
          <DeliveryCoordination
            deliveryAgents={deliveryAgents}
            orders={orders}
            onBack={() => setCurrentView('vendor-dashboard')}
            onAssignOrder={handleAssignAgent}
          />
        </motion.div>
      )}

      {currentView === 'delivery-agent-dashboard' && userRole === 'delivery-agent' && (
        <motion.div
          key="delivery-agent-dashboard"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
        >
          <DeliveryAgentDashboard
            orders={orders}
            agentId="DA-001"
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onLogout={handleLogout}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}