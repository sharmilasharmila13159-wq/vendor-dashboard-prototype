export const mockOrders = [
  {
    id: 'ORD-001',
    items: [
      { id: 'item-1', name: 'Fresh Vegetables', quantity: 2, price: 150, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc3MDAzNTE4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
      { id: 'item-2', name: 'Basmati Rice 5kg', quantity: 1, price: 450, image: 'https://images.unsplash.com/photo-1743674452796-ad8d0cf38005?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZ3JhaW5zJTIwZm9vZHxlbnwxfHx8fDE3NzAwMTEwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' }
    ],
    totalAmount: 750,
    status: 'pending',
    orderTime: new Date(Date.now() - 10 * 60000),
    customerId: 'CUST-001'
  },
  {
    id: 'ORD-002',
    items: [
      { id: 'item-3', name: 'Cooking Oil 1L', quantity: 2, price: 180, image: 'https://images.unsplash.com/photo-1757801333069-f7b3cabaec4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwb2lsJTIwYm90dGxlfGVufDF8fHx8MTc3MDAxMTA3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
      { id: 'item-4', name: 'Fresh Milk', quantity: 3, price: 60, image: 'https://images.unsplash.com/photo-1768850418251-17480117ac9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwZGFpcnklMjBwcm9kdWN0fGVufDF8fHx8MTc3MDA4MjU0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' }
    ],
    totalAmount: 540,
    status: 'preparing',
    orderTime: new Date(Date.now() - 25 * 60000),
    customerId: 'CUST-002',
    deliveryAgentId: 'DA-001',
    deliveryAgentName: 'Delivery Agent #1'
  },
  {
    id: 'ORD-003',
    items: [
      { id: 'item-5', name: 'Whole Wheat Bread', quantity: 2, price: 50, image: 'https://images.unsplash.com/photo-1555932450-31a8aec2adf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmVhZCUyMGJha2VyeSUyMGZyZXNofGVufDF8fHx8MTc3MDAwNzg0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' }
    ],
    totalAmount: 100,
    status: 'ready',
    orderTime: new Date(Date.now() - 45 * 60000),
    customerId: 'CUST-003',
    deliveryAgentId: 'DA-002',
    deliveryAgentName: 'Delivery Agent #2'
  },
  {
    id: 'ORD-004',
    items: [
      { id: 'item-6', name: 'Fresh Chicken', quantity: 1, price: 320, image: 'https://images.unsplash.com/photo-1642497394469-188b0f4bcae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwbWVhdCUyMGZyZXNofGVufDF8fHx8MTc2OTk3NDk2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' },
      { id: 'item-7', name: 'Farm Eggs (12pc)', quantity: 1, price: 90, image: 'https://images.unsplash.com/photo-1585355611444-06154f329e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZ2dzJTIwY2FydG9ufGVufDF8fHx8MTc3MDAxNDMzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' }
    ],
    totalAmount: 410,
    status: 'picked-up',
    orderTime: new Date(Date.now() - 60 * 60000),
    customerId: 'CUST-004',
    deliveryAgentId: 'DA-001',
    deliveryAgentName: 'Delivery Agent #1'
  },
  {
    id: 'ORD-005',
    items: [
      { id: 'item-8', name: 'Fresh Tomatoes', quantity: 3, price: 40, image: 'https://images.unsplash.com/photo-1700064165267-8fa68ef07167?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b21hdG9lcyUyMGZyZXNoJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzAwMjg4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral' }
    ],
    totalAmount: 120,
    status: 'delivered',
    orderTime: new Date(Date.now() - 120 * 60000),
    customerId: 'CUST-005',
    deliveryAgentId: 'DA-003',
    deliveryAgentName: 'Delivery Agent #3'
  }
];

export const mockInventory = [
  {
    id: 'inv-1',
    name: 'Fresh Vegetables',
    quantity: 25,
    category: 'Produce',
    price: 150,
    image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc3MDAzNTE4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 10
  },
  {
    id: 'inv-2',
    name: 'Basmati Rice 5kg',
    quantity: 8,
    category: 'Staples',
    price: 450,
    image: 'https://images.unsplash.com/photo-1743674452796-ad8d0cf38005?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZ3JhaW5zJTIwZm9vZHxlbnwxfHx8fDE3NzAwMTEwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 5
  },
  {
    id: 'inv-3',
    name: 'Cooking Oil 1L',
    quantity: 2,
    category: 'Staples',
    price: 180,
    image: 'https://images.unsplash.com/photo-1757801333069-f7b3cabaec4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwb2lsJTIwYm90dGxlfGVufDF8fHx8MTc3MDAxMTA3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 3
  },
  {
    id: 'inv-4',
    name: 'Fresh Milk',
    quantity: 15,
    category: 'Dairy',
    price: 60,
    image: 'https://images.unsplash.com/photo-1768850418251-17480117ac9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwZGFpcnklMjBwcm9kdWN0fGVufDF8fHx8MTc3MDA4MjU0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 8
  },
  {
    id: 'inv-5',
    name: 'Whole Wheat Bread',
    quantity: 12,
    category: 'Bakery',
    price: 50,
    image: 'https://images.unsplash.com/photo-1555932450-31a8aec2adf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmVhZCUyMGJha2VyeSUyMGZyZXNofGVufDF8fHx8MTc3MDAwNzg0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 10
  },
  {
    id: 'inv-6',
    name: 'Fresh Chicken',
    quantity: 6,
    category: 'Meat',
    price: 320,
    image: 'https://images.unsplash.com/photo-1642497394469-188b0f4bcae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwbWVhdCUyMGZyZXNofGVufDF8fHx8MTc2OTk3NDk2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 5
  },
  {
    id: 'inv-7',
    name: 'Farm Eggs (12pc)',
    quantity: 20,
    category: 'Dairy',
    price: 90,
    image: 'https://images.unsplash.com/photo-1585355611444-06154f329e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZ2dzJTIwY2FydG9ufGVufDF8fHx8MTc3MDAxNDMzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 10
  },
  {
    id: 'inv-8',
    name: 'Fresh Tomatoes',
    quantity: 30,
    category: 'Produce',
    price: 40,
    image: 'https://images.unsplash.com/photo-1700064165267-8fa68ef07167?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b21hdG9lcyUyMGZyZXNoJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzAwMjg4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 15
  },
  {
    id: 'inv-9',
    name: 'Fresh Onions',
    quantity: 18,
    category: 'Produce',
    price: 35,
    image: 'https://images.unsplash.com/photo-1612679300857-0b7600449e68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmlvbnMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc3MDA4MjU0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 12
  },
  {
    id: 'inv-10',
    name: 'Potatoes',
    quantity: 22,
    category: 'Produce',
    price: 30,
    image: 'https://images.unsplash.com/photo-1744659751904-3b2e5c095323?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3RhdG8lMjB2ZWdldGFibGVzfGVufDF8fHx8MTc3MDAyNjI2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 15
  },
  {
    id: 'inv-11',
    name: 'Snacks & Chips',
    quantity: 1,
    category: 'Snacks',
    price: 45,
    image: 'https://images.unsplash.com/photo-1741520149938-4f08654780ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFja3MlMjBjaGlwcyUyMHBhY2tldHxlbnwxfHx8fDE3NzAwODI1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 5
  },
  {
    id: 'inv-12',
    name: 'Coffee Beans',
    quantity: 14,
    category: 'Beverages',
    price: 250,
    image: 'https://images.unsplash.com/photo-1675306408031-a9aad9f23308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFuc3xlbnwxfHx8fDE3NzAwMjc2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    reorderLevel: 8
  }
];

export const mockDeliveryAgents = [
  {
    id: 'DA-001',
    name: 'Delivery Agent #1',
    status: 'busy',
    currentOrders: 2,
    totalDeliveries: 145
  },
  {
    id: 'DA-002',
    name: 'Delivery Agent #2',
    status: 'available',
    currentOrders: 0,
    totalDeliveries: 98
  },
  {
    id: 'DA-003',
    name: 'Delivery Agent #3',
    status: 'available',
    currentOrders: 0,
    totalDeliveries: 203
  },
  {
    id: 'DA-004',
    name: 'Delivery Agent #4',
    status: 'offline',
    currentOrders: 0,
    totalDeliveries: 67
  }
];

export const peakHours = [
  { start: 12, end: 14, label: 'Lunch Rush (12-2 PM)' },
  { start: 18, end: 21, label: 'Dinner Rush (6-9 PM)' }
];