export const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'preparing':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'ready':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'picked-up':
      return 'bg-purple-100 text-purple-800 border-purple-300';
    case 'delivered':
      return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-300';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

export const getStockColor = (quantity) => {
  if (quantity <= 3) return 'bg-red-500';
  if (quantity <= 10) return 'bg-yellow-500';
  return 'bg-green-500';
};

export const getStockBadgeColor = (quantity) => {
  if (quantity <= 3) return 'bg-red-100 text-red-800 border-red-300';
  if (quantity <= 10) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
  return 'bg-green-100 text-green-800 border-green-300';
};

export const formatTime = (date) => {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 60000);
  
  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff} min ago`;
  const hours = Math.floor(diff / 60);
  return `${hours} hour${hours > 1 ? 's' : ''} ago`;
};

export const isPeakHour = (hour) => {
  return (hour >= 12 && hour < 14) || (hour >= 18 && hour < 21);
};

export const getAgentStatusColor = (status) => {
  switch (status) {
    case 'available':
      return 'bg-green-500';
    case 'busy':
      return 'bg-yellow-500';
    case 'offline':
      return 'bg-gray-400';
    default:
      return 'bg-gray-400';
  }
};